/**
 * A page with boards on it, in a real browser
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import playwright from 'playwright';

const ROOT = path.join(import.meta.dirname, '..', '..');
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const PAGE = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Board</title>
<link rel="icon" href="data:,"><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="/dist/chessboard.css"><style>body{margin:20px}main{width:400px}</style></head>
<body><main><h1>Board</h1><div id="board"></div></main></body></html>`;

export async function open({ browser: name = process.env.BROWSER || 'chromium', ...context } = {}) {
    const browser = await playwright[name].launch({ executablePath: process.env.BROWSER_PATH });
    const server = http.createServer((request, response) => {
        const file = path.join(ROOT, decodeURIComponent(new URL(request.url, 'http://x').pathname));
        if (request.url === '/') return response.setHeader('content-type', 'text/html').end(PAGE);
        if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file)) return response.writeHead(404).end();
        response.setHeader('content-type', TYPES[path.extname(file)] || 'text/plain');
        fs.createReadStream(file).pipe(response);
    });
    await new Promise((done) => server.listen(0, '127.0.0.1', done));
    const base = `http://127.0.0.1:${server.address().port}/`;

    /** A new page, with a board made with these options. What it calls is in `window.calls` */
    async function board(options = {}, more = {}) {
        const page = await (await browser.newContext({ viewport: { width: 700, height: 700 }, ...context, ...more })).newPage();
        page.setDefaultTimeout(5000);
        page.errors = [];
        page.on('pageerror', (error) => page.errors.push(String(error)));
        page.on('console', (line) => line.type() === 'error' && page.errors.push(line.text()));
        await page.goto(base);
        await page.evaluate(async (given) => {
            const { default: Chessboard, ...all } = await import('/dist/chessboard.esm.js');
            const { default: pieces } = await import('/dist/pieces.js');
            window.lib = { Chessboard, pieces, ...all };
            window.calls = [];
            const heard = (name) => (...values) => { window.calls.push([name, ...values.map((v) => v?.san || v?.id || v)]); };
            window.board = new Chessboard({
                id: 'board', position: 'start', size: 400, piecesPath: pieces,
                onMoveEnd: heard('end'), onChange: heard('change'), onPremove: heard('premove'), ...given
            });
        }, options);
        page.at = async (square) => {
            const box = await page.locator(`#board .square[id$="${square}"], #board [data-square="${square}"]`).first().boundingBox();
            return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
        };
        page.drag = async (from, to, options = {}) => {
            const [a, b] = [await page.at(from), await page.at(to)];
            await page.mouse.move(a.x, a.y);
            await page.mouse.down(options);
            await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 4 });
            await page.mouse.move(b.x, b.y, { steps: 4 });
            await page.mouse.up(options);
        };
        page.press = async (square) => { const { x, y } = await page.at(square); await page.mouse.click(x, y); };
        page.fen = () => page.evaluate(() => window.board.fen());
        page.ends = () => page.evaluate(() => window.calls.filter(([name]) => name === 'end').map(([, san]) => san));
        /** What is seen, square by square, from the pictures and not from the state */
        page.seen = () => page.evaluate(() => {
            const squares = [...document.querySelectorAll('#board .square')].map((e) => [e, e.getBoundingClientRect()]);
            const seen = {};
            document.querySelectorAll('#board img.piece').forEach((img) => {
                const r = img.getBoundingClientRect();
                const [x, y] = [r.x + r.width / 2, r.y + r.height / 2];
                const under = squares.find(([, s]) => x >= s.left && x < s.right && y >= s.top && y < s.bottom);
                const name = under ? under[0].id.slice(-2) : `outside ${Math.round(x)},${Math.round(y)}`;
                (seen[name] ||= []).push(img.alt || img.src.slice(-6));
            });
            return seen;
        });
        /** Waits for every movement, and for those that start when it ends */
        page.still = () => page.evaluate(async () => {
            const running = () => window.board._pending || window.board.pieceService.isRunning()
                || document.getElementById('board').getAnimations({ subtree: true }).length;
            while (running()) await new Promise((done) => { requestAnimationFrame(done); });
        });
        return page;
    }
    return { board, base, browser, close: async () => { await browser.close(); server.close(); } };
}
