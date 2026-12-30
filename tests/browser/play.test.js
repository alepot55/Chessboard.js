import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { open } from './server.js';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
let on;
before(async () => { on = await open(); });
after(() => on.close());

/** Each piece is seen on the square where the state says it is, once */
async function agrees(page) {
    await page.still();
    const seen = await page.seen();
    const said = await page.evaluate(() => Object.keys(window.board.position()).sort());
    assert.deepEqual(Object.keys(seen).sort(), said);
    for (const [square, pieces] of Object.entries(seen)) assert.equal(pieces.length, 1, square);
    assert.deepEqual(page.errors, []);
}

describe('in a browser', { concurrency: 4, timeout: 60000 }, () => {
    test('mouse: drag, press, and an illegal move goes back', async () => {
        const page = await on.board();
        await page.drag('e2', 'e4');
        await page.press('e7');
        await page.press('e5');
        await page.drag('g1', 'g4');
        await agrees(page);
        assert.deepEqual(await page.ends(), ['e4', 'e5']);
        await page.drag('g1', 'f3', { button: 'right' });
        assert.deepEqual(await page.ends(), ['e4', 'e5'], 'the right button moves nothing');
    });

    test('mouse: a piece let go outside comes back', async () => {
        const page = await on.board();
        const { x, y } = await page.at('e2');
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.mouse.move(600, 600, { steps: 5 });
        await page.mouse.up();
        await agrees(page);
        assert.equal(await page.fen(), START);
    });

    test('two moves in a hurry', async () => {
        const page = await on.board({ moveTime: 600 });
        await page.evaluate(() => { window.board.movePiece('e2e4'); window.board.movePiece('e7e5'); window.board.movePiece('e1e2'); });
        await agrees(page);
        assert.equal(await page.evaluate(() => window.board.pgn().includes('1. e4 e5 2. Ke2')), true);
        await page.evaluate(() => window.board.reset({ animate: false }));
        await page.drag('e2', 'e4');
        await page.drag('e7', 'e5');
        await agrees(page);
        assert.deepEqual(await page.ends(), ['e4', 'e5'], 'the second did not wait for the first, and both were told');
    });

    test('castling, en passant and undo', async () => {
        const page = await on.board({ position: 'r3k2r/3p4/8/4P3/8/8/8/R3K2R b KQkq - 0 1' });
        await page.drag('d7', 'd5');
        await page.drag('e5', 'd6');
        await page.drag('e8', 'g8');
        await page.drag('e1', 'c1');
        await agrees(page);
        assert.deepEqual(await page.ends(), ['d5', 'exd6', 'O-O', 'O-O-O']);
        await page.evaluate(() => { for (let i = 0; i < 4; i++) window.board.undoMove(); });
        await agrees(page);
        assert.equal(await page.fen(), 'r3k2r/3p4/8/4P3/8/8/8/R3K2R b KQkq - 0 1');
    });

    test('promotion: with the mouse, and given up', async () => {
        const page = await on.board({ position: '7k/P7/8/8/8/8/8/K7 w - - 0 1' });
        await page.drag('a7', 'a8');
        await page.press('h4');
        assert.match(await page.fen(), /^7k\/P7/);
        await page.drag('a7', 'a8');
        await page.press('a7');
        await agrees(page);
        assert.equal((await page.ends()).length, 1);
        assert.match((await page.ends())[0], /^a8=[QRBN]/);
    });

    test('finger: drags a piece, and the page does not scroll', async (t) => {
        if (on.browser.browserType().name() !== 'chromium') return t.skip('needs the protocol of Chromium');
        const page = await on.board({}, { hasTouch: true, isMobile: true, viewport: { width: 412, height: 500 } });
        const cdp = await page.context().newCDPSession(page);
        const [a, b] = [await page.at('e2'), await page.at('e4')];
        const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
        await touch('touchStart', [a]);
        for (let i = 1; i <= 8; i++) await touch('touchMove', [{ x: a.x, y: a.y + (b.y - a.y) * i / 8 }]);
        await touch('touchEnd', []);
        await agrees(page);
        assert.deepEqual(await page.ends(), ['e4']);
        assert.equal(await page.evaluate(() => window.scrollY), 0);
        // Chromium takes a tap this close to a drag as part of it
        await page.waitForTimeout(400);
        for (const square of ['e7', 'e5']) { const { x, y } = await page.at(square); await page.touchscreen.tap(x, y); }
        await agrees(page);
        assert.deepEqual(await page.ends(), ['e4', 'e5']);
    });

    test('keyboard: a game with no mouse', async () => {
        const page = await on.board();
        const said = () => page.locator('.board-voice').textContent();
        await page.keyboard.press('Tab');
        assert.equal(await page.evaluate(() => document.activeElement.dataset.square), 'e2');
        for (const key of ['Enter', 'ArrowUp', 'ArrowUp', 'Enter']) await page.keyboard.press(key);
        await page.still();
        assert.deepEqual(await page.ends(), ['e4']);
        assert.match(await said(), /White pawn e2 to e4/);
        // By name: the file, then the rank
        for (const key of ['f', '7', 'Space', 'f', '6', 'Space', 'd', '1', 'Space', 'h', '5', 'Space']) await page.keyboard.press(key);
        await page.still();
        assert.deepEqual(await page.ends(), ['e4', 'f6', 'Qh5+']);
        assert.match(await said(), /check/);
        await page.keyboard.press('Tab');
        assert.notEqual(await page.evaluate(() => document.activeElement.className.includes('square')), true, 'Tab leaves the board');
        await agrees(page);
    });

    test('keyboard: promotion', async () => {
        const page = await on.board({ position: '7k/P7/8/8/8/8/8/K7 w - - 0 1' });
        for (const key of ['Tab', 'a', '7', 'Enter', 'a', '8', 'Enter']) await page.keyboard.press(key);
        await page.still();
        assert.match(await page.locator(':focus').getAttribute('aria-label'), /promote to/);
        await page.keyboard.press('Enter');
        await page.still();
        assert.deepEqual(await page.ends(), ['a8=Q+']);
        await agrees(page);
    });

    test('premove: played as soon as it is its turn', async () => {
        const page = await on.board({ premove: true, movableColors: 'w' });
        await page.drag('e2', 'e4');
        await page.drag('g1', 'f3');
        assert.deepEqual(await page.evaluate(() => window.board.getPremove()), { from: 'g1', to: 'f3' });
        await page.evaluate(() => window.board.movePiece('e7e5'));
        await agrees(page);
        assert.deepEqual(await page.ends(), ['e4', 'Nf3'], 'e5 was not of a hand');
    });

    test('drawing with the right button', async () => {
        const page = await on.board({ drawable: true });
        await page.drag('g1', 'f3', { button: 'right' });
        assert.deepEqual(await page.evaluate(() => window.board.shapes().map(({ from, to }) => [from, to])), [['g1', 'f3']]);
        assert.equal(await page.fen(), START);
        await page.drag('g1', 'f3', { button: 'right' });
        assert.equal(await page.evaluate(() => window.board.shapes().length), 0, 'the same again takes it away');
    });

    test('turning the board', async () => {
        const page = await on.board({ flipMode: 'visual' });
        const white = await page.at('a1');
        await page.evaluate(() => window.board.flipBoard());
        await agrees(page);
        const black = await page.at('h8');
        assert.ok(Math.abs(white.x - black.x) < 1 && Math.abs(white.y - black.y) < 1);
        await page.drag('e2', 'e4');
        await agrees(page);
        assert.deepEqual(await page.ends(), ['e4']);
        await page.evaluate(() => { window.board.setFlipMode('animate'); window.board.flipBoard(); });
        await agrees(page);
    });

    test('size "auto" follows the page', async () => {
        const page = await on.board({ size: 'auto' });
        const width = () => page.locator('#board').evaluate((e) => Math.round(e.getBoundingClientRect().width));
        assert.equal(await width(), 400);
        await page.locator('main').evaluate((e) => { e.style.width = '240px'; });
        await page.waitForFunction(() => document.getElementById('board').getBoundingClientRect().width < 241);
        await page.locator('main').evaluate((e) => { e.style.width = '500px'; });
        await page.waitForFunction(() => document.getElementById('board').getBoundingClientRect().width > 499);
        await agrees(page);
    });

    test('two boards keep their own size and colours', async () => {
        const page = await on.board();
        const got = await page.evaluate(() => {
            const other = document.createElement('div');
            document.querySelector('main').append(other);
            const second = new window.lib.Chessboard({ id: other, size: 160, whiteSquare: 'rgb(1, 2, 3)', piecesPath: window.lib.pieces });
            const look = (e) => [e.getBoundingClientRect().width, getComputedStyle(e.querySelector('[data-square="a8"]')).backgroundColor];
            const both = [look(document.getElementById('board')), look(other)];
            second.destroy();
            return [...both, other.innerHTML, document.querySelectorAll('.board-voice').length];
        });
        assert.deepEqual(got[0], [400, 'rgb(240, 217, 181)']);
        assert.deepEqual(got[1], [160, 'rgb(1, 2, 3)']);
        assert.equal(got[2], '');
        assert.equal(got[3], 1);
    });

    test('who asks for less motion gets none', async () => {
        const page = await on.board({ moveTime: 1000 }, { reducedMotion: 'reduce' });
        const running = await page.evaluate(() => {
            window.board.movePiece('e2e4');
            return document.getElementById('board').getAnimations({ subtree: true }).length;
        });
        assert.equal(running, 0);
        await agrees(page);
    });

    test('axe finds nothing', async () => {
        for (const options of [{}, { coordinates: true, draggable: false, clickable: false }, { position: '7k/P7/8/8/8/8/8/K7 w - - 0 1' }]) {
            const page = await on.board(options);
            if (options.position) await page.drag('a7', 'a8');
            await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
            const { violations } = await page.evaluate(() => window.axe.run('#board'));
            assert.deepEqual(violations.map((v) => [v.id, v.nodes[0].html.slice(0, 120)]), []);
        }
    });
});
