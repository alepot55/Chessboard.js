/**
 * The same questions to five boards, in the same browser. `npm install && npm start`, after `npm run build` above
 *
 * - size: what a page downloads for a board, made small by esbuild and gzipped, with the pieces and styles left out
 * - mount: milliseconds for a board with 32 pieces, layout included. Median of 40
 * - finger, keys: e2 to e4, done by the browser as a person does it, and then looked for in the position
 * - illegal: e2 to e5 with the mouse. Is it refused with no code of the page?
 * - told: of the 32 squares with a piece, how many are named anywhere in the accessibility tree of the browser
 * - axe: what axe-core finds wrong
 */
import { build } from 'esbuild';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { gzipSync } from 'node:zlib';
import { createRequire } from 'node:module';

const ROOT = path.join(import.meta.dirname, '..');
const { chromium } = createRequire(path.join(ROOT, 'package.json'))('playwright');
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';
const DONE = /\/4P3\/8\/PPPP1PPP\/|"e4":\{"pieceType":"wP"\}/;

const version = (name) => JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'node_modules', name, 'package.json'), 'utf8'));
const own = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

/** `frame`: the element as large as the 64 squares. `keys`: how its own documentation says to move with the keyboard */
const BOARDS = [
    {
        id: 'chessboardjs', frame: '#board', name: 'Chessboard.js', info: own, rules: true, entry: `import B from '../dist/chessboard.esm.js'; console.log(B)`,
        keys: async (page) => { for (const key of ['Tab', 'Enter', 'ArrowUp', 'ArrowUp', 'Enter']) await page.keyboard.press(key); }
    },
    {
        id: 'chessground', frame: 'cg-board', name: 'chessground', info: version('@lichess-org/chessground'), entry: `import { Chessground as B } from '@lichess-org/chessground'; console.log(B)`,
        css: ['base', 'brown', 'cburnett'].map((name) => `/bench/node_modules/@lichess-org/chessground/assets/chessground.${name}.css`)
    },
    {
        id: 'cm-chessboard', frame: '#board svg', name: 'cm-chessboard', info: version('cm-chessboard'), entry: `import { Chessboard as B } from 'cm-chessboard/src/Chessboard.js'; console.log(B)`,
        css: ['/bench/node_modules/cm-chessboard/assets/chessboard.css'],
        keys: async (page) => {
            const fields = page.locator('#board form input');
            await fields.nth(0).fill('e2');
            await fields.nth(1).fill('e4');
            await fields.nth(1).press('Enter');
        }
    },
    {
        id: 'gchessboard', frame: 'g-chess-board', name: 'gchessboard', info: version('gchessboard'), entry: `import 'gchessboard'`,
        keys: async (page) => {
            await page.keyboard.press('Tab');
            // Tab goes to the first square with something to move. The way from there to e2 depends on which it is
            const at = () => page.evaluate(() => document.activeElement.shadowRoot?.activeElement?.closest('[data-square]')?.dataset.square);
            for (let i = 0; i < 16 && (await at())?.[0] !== 'e'; i++) await page.keyboard.press((await at())?.[0] > 'e' ? 'ArrowLeft' : 'ArrowRight');
            for (let i = 0; i < 16 && (await at())?.[1] !== '2'; i++) await page.keyboard.press((await at())?.[1] > '2' ? 'ArrowDown' : 'ArrowUp');
            for (const key of ['Enter', 'ArrowUp', 'ArrowUp', 'Enter']) await page.keyboard.press(key);
        }
    },
    {
        id: 'react-chessboard', frame: '[id$="-board"]', name: 'react-chessboard', info: version('react-chessboard'), entry: `import { Chessboard as B } from 'react-chessboard'; console.log(B)`,
        external: ['react', 'react-dom', 'react/jsx-runtime'],
        keys: async (page) => {
            const on = () => page.evaluate(() => Boolean(document.activeElement.closest('[data-square="e2"]')));
            for (let i = 0; i < 40 && !(await on()); i++) await page.keyboard.press('Tab');
            await page.keyboard.press('Space');
            // It moves by 25 pixels, and a square here is 50
            for (let i = 0; i < 4; i++) { await page.waitForTimeout(60); await page.keyboard.press('ArrowUp'); }
            await page.waitForTimeout(60);
            await page.keyboard.press('Space');
        }
    }
];

async function bytes(contents, external = []) {
    const { outputFiles: [file] } = await build({
        stdin: { contents, resolveDir: import.meta.dirname }, bundle: true, minify: true, format: 'esm', write: false, external,
        define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'none'
    });
    return gzipSync(file.contents, { level: 9 }).length;
}

const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.html': 'text/html' };
const bundles = {};
const server = http.createServer((request, response) => {
    const [, kind, id] = request.url.split('/');
    if (kind === 'page') {
        const { css = ['/dist/chessboard.css'] } = BOARDS.find((one) => one.id === id);
        return response.setHeader('content-type', 'text/html').end(`<!doctype html><html lang="en"><title>${id}</title>
<meta name="viewport" content="width=device-width"><link rel="icon" href="data:,">
${css.map((href) => `<link rel="stylesheet" href="${href}">`).join('')}<main><h1>Board</h1><div id="board"></div></main><script type="module" src="/bundle/${id}"></script></html>`);
    }
    if (kind === 'bundle') return response.setHeader('content-type', 'text/javascript').end(bundles[id]);
    const file = path.join(ROOT, decodeURIComponent(request.url));
    if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file)) return response.writeHead(404).end();
    response.setHeader('content-type', TYPES[path.extname(file)] || 'text/plain');
    fs.createReadStream(file).pipe(response);
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH });

async function open(board, options = {}) {
    const page = await (await browser.newContext({ viewport: { width: 500, height: 700 }, ...options })).newPage();
    page.on('pageerror', (error) => console.error(board.id, String(error)));
    await page.goto(`${base}/page/${board.id}`);
    await page.evaluate((fen) => { window.board = window.mount(document.getElementById('board'), fen); }, START);
    await page.waitForTimeout(400);
    page.at = async (square) => {
        const box = await page.locator(board.frame).first().evaluate((element) => {
            const r = element.getBoundingClientRect();
            return { x: r.x, y: r.y, side: r.width / 8 };
        });
        return { x: box.x + box.side * ('abcdefgh'.indexOf(square[0]) + 0.5), y: box.y + box.side * (8 - square[1] + 0.5) };
    };
    page.placed = () => page.evaluate(() => String(window.board.placed()));
    return page;
}

const between = (a, b, i, n) => ({ x: a.x + (b.x - a.x) * i / n, y: a.y + (b.y - a.y) * i / n });
const median = (values) => values.sort((a, b) => a - b)[Math.floor(values.length / 2)];
const only = process.argv.slice(2);
const chess = await bytes(`import { Chess } from 'chess.js'; console.log(Chess)`);
const rows = [];

for (const board of BOARDS.filter(({ id }) => !only.length || only.includes(id))) {
    const { outputFiles: [file] } = await build({
        stdin: { contents: `import { mount } from './boards/${board.id}.js'; window.mount = mount;`, resolveDir: import.meta.dirname },
        bundle: true, minify: true, format: 'esm', write: false, define: { 'process.env.NODE_ENV': '"production"' }
    });
    bundles[board.id] = Buffer.from(file.contents);
    const row = { board: board.name, version: board.info.version, licence: board.info.license, size: await bytes(board.entry, board.external) };
    row.playable = row.size + (board.rules ? 0 : chess);

    let page = await open(board);
    row.mount = median(await page.evaluate(async (start) => {
        const mount = [];
        for (let i = 0; i < 45; i++) {
            const element = document.createElement('div');
            element.id = `b${i}`;
            document.querySelector('main').append(element);
            const from = performance.now();
            window.mount(element, start);
            await null;
            void element.offsetHeight;
            mount.push(performance.now() - from);
            element.style.display = 'none';
            await new Promise((done) => { setTimeout(done, 20); });
        }
        return mount.slice(5);
    }, START));

    page = await open(board, { hasTouch: true });
    const cdp = await page.context().newCDPSession(page);
    let [a, b] = [await page.at('e2'), await page.at('e4')];
    const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
    await touch('touchStart', [a]);
    await page.waitForTimeout(100);
    for (let i = 1; i <= 10; i++) { await touch('touchMove', [between(a, b, i, 10)]); await page.waitForTimeout(16); }
    await page.waitForTimeout(100);
    await touch('touchEnd', []);
    await page.waitForTimeout(400);
    row.finger = DONE.test(await page.placed());

    page = await open(board);
    await board.keys?.(page).catch((error) => console.error(board.id, 'keys', error.message.split('\n')[0]));
    await page.waitForTimeout(400);
    row.keys = DONE.test(await page.placed());

    /** With the mouse, from e2. The first is here to know that the second means something */
    const drag = async (to) => {
        page = await open(board);
        [a, b] = [await page.at('e2'), await page.at(to)];
        const before = await page.placed();
        await page.mouse.move(a.x, a.y);
        await page.mouse.down();
        for (let i = 1; i <= 10; i++) { const { x, y } = between(a, b, i, 10); await page.mouse.move(x, y); await page.waitForTimeout(10); }
        await page.mouse.up();
        await page.waitForTimeout(400);
        const now = await page.placed();
        return to === 'e4' ? DONE.test(now) : now !== before;
    };
    if (!(await drag('e4'))) throw new Error(`${board.id}: the mouse does not move a piece, so the rest says nothing`);
    row.illegal = !(await drag('e5'));

    page = await open(board);
    const { nodes } = await (await page.context().newCDPSession(page)).send('Accessibility.getFullAXTree');
    const said = nodes.filter((node) => !node.ignored).map((node) => node.name?.value || '').join(' ');
    row.told = new Set([...said.matchAll(/\b([a-h][1278])\b/gi)].map(([, square]) => square.toLowerCase())).size;
    await page.addScriptTag({ path: path.join(ROOT, 'node_modules/axe-core/axe.min.js') });
    row.axe = await page.evaluate(async () => (await window.axe.run('#board')).violations.map(({ id }) => id).join(', '));
    rows.push(row);
    if (process.env.SHOW) await page.screenshot({ path: `${process.env.SHOW}/${board.id}.png` });
}
const chromiumVersion = browser.version();
await browser.close();
server.close();

const kb = (n) => (n / 1000).toFixed(1);
const yes = (value) => (value ? 'yes' : 'no');
console.log(`Chromium ${chromiumVersion}, Node ${process.version}, ${os.cpus()[0].model}, ${new Date().toISOString().slice(0, 10)}\n`);
console.log('| | version | licence | KB | KB with rules | mount, ms | finger | keys | refuses e2 to e5 | pieces told, of 32 | axe |');
console.log('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
rows.forEach((r) => console.log(`| ${[r.board, r.version, r.licence, kb(r.size), kb(r.playable), r.mount.toFixed(1), yes(r.finger), yes(r.keys), yes(r.illegal), r.told, r.axe || 'nothing'].join(' | ')} |`));
