// The board of core/board.js, the file to copy, as a hand uses it
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { open } from './server.js';

let on;
before(async () => { on = await open(); });
after(() => on.close());

async function core(options = {}, more = {}) {
    const page = await (await on.browser.newContext({ viewport: { width: 700, height: 700 }, ...more })).newPage();
    page.setDefaultTimeout(5000);
    page.errors = [];
    page.on('pageerror', (error) => page.errors.push(String(error)));
    await page.goto(on.base);
    await page.evaluate(async (given) => {
        const { Board } = await import('/core/board.js');
        window.board = new Board(document.getElementById('board'), given);
    }, options);
    page.at = async (square) => {
        const box = await page.locator(`[data-square="${square}"]`).boundingBox();
        return [box.x + box.width / 2, box.y + box.height / 2];
    };
    page.press = async (square) => page.mouse.click(...await page.at(square));
    page.drag = async (from, to) => {
        await page.mouse.move(...await page.at(from));
        await page.mouse.down();
        await page.mouse.move(...await page.at(to), { steps: 6 });
        await page.mouse.up();
    };
    page.said = () => page.evaluate(() => window.board.history());
    page.focused = () => page.evaluate(() => document.activeElement.getAttribute('aria-label'));
    return page;
}

describe('the file to copy', { concurrency: 4, timeout: 60000 }, () => {
    test('mouse, a refused move, undo and the other side', async () => {
        const page = await core();
        await page.drag('e2', 'e5');
        await page.press('e2');
        await page.press('e4');
        await page.evaluate(() => window.board.flip());
        await page.drag('e7', 'e5');
        assert.deepEqual(await page.said(), ['e4', 'e5']);
        assert.equal(await page.evaluate(() => window.board.undo(2)), 2);
        assert.equal(await page.locator('[data-square="e2"]').getAttribute('data-piece'), 'P');
        assert.deepEqual(page.errors, []);
    });

    test('keys, with the focus brought by something else', async () => {
        const page = await core();
        await page.locator('[data-square="g1"]').focus();
        await page.keyboard.press('Enter');
        for (const key of ['ArrowUp', 'ArrowUp', 'ArrowLeft']) await page.keyboard.press(key);
        assert.equal(await page.focused(), 'f3, empty, can move here');
        await page.keyboard.press('Enter');
        assert.deepEqual(await page.said(), ['Nf3']);
        assert.equal(await page.focused(), 'f3, white knight');
    });

    test('a promotion waits, with a finger too, and Escape leaves it', async () => {
        const fen = '7k/P7/8/8/8/8/8/K7 w - - 0 1';
        const page = await core({ fen }, { hasTouch: true });
        await page.touchscreen.tap(...await page.at('a7'));
        await page.touchscreen.tap(...await page.at('a8'));
        await page.waitForTimeout(400);
        assert.deepEqual(await page.said(), [], 'the tap that brought the pawn chooses nothing');
        await page.keyboard.press('Escape');
        assert.equal(await page.getByRole('dialog').count(), 0);
        await page.drag('a7', 'a8');
        await page.getByRole('button', { name: 'knight' }).tap();
        assert.deepEqual(await page.said(), ['a8=N']);
    });

    test('errors say what to do', async () => {
        const page = await core();
        const why = (code) => page.evaluate((c) => { try { return String(window.board.play(c)); } catch (error) { return error.message; } }, code);
        assert.match(await why('e2e5'), /From e2: e3, e4/);
        assert.match(await why('Qh5'), /White to move\. Legal moves: /);
        assert.match(await page.evaluate(() => String(window.board)), /^8 {2}r n b q k b n r\n/);
    });
});
