// The other games on the board, moved by a hand
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { open } from './server.js';

let on;
before(async () => { on = await open(); });
after(() => on.close());

async function play(name, position = 'start') {
    const page = await on.board();
    await page.evaluate(async ([game, start]) => {
        const { VARIANTS } = await import('/dist/variants.js');
        window.board.destroy();
        window.board = new window.lib.Chessboard({
            id: 'board', size: 400, piecesPath: window.lib.pieces, position: start, rules: VARIANTS[game]
        });
    }, [name, position]);
    page.outcome = () => page.evaluate(() => window.board.game().outcome());
    return page;
}

describe('other games in a browser', { concurrency: 4, timeout: 60000 }, () => {
    test('atomic: a capture takes away what is around it', async () => {
        const page = await play('atomic');
        for (const [from, to] of [['g1', 'f3'], ['a7', 'a6'], ['f3', 'e5'], ['a6', 'a5'], ['e5', 'f7']]) await page.drag(from, to);
        await page.still();
        const seen = Object.keys(await page.seen());
        for (const square of ['f7', 'e8', 'f8', 'g8', 'e5']) assert.ok(!seen.includes(square), `${square} is empty`);
        assert.ok(seen.includes('e7') && seen.includes('g7'), 'the pawns are still there');
        assert.equal((await page.outcome()).winner, 'w');
        assert.deepEqual(page.errors, []);
    });

    test('antichess: a capture is a duty, and a pawn can become a king', async () => {
        const page = await play('antichess', '8/P7/8/8/8/8/8/7k w - - 0 1');
        await page.drag('a7', 'a8');
        await page.press('a4');
        assert.match(await page.fen(), /^K7\//);
        const forced = await play('antichess', '8/8/8/3p4/4P3/8/7P/8 w - - 0 1');
        await forced.drag('h2', 'h3');
        assert.match(await forced.fen(), /\/7P\//, 'the other pawn has to take');
    });

    test('three-check, horde and racing kings start where they should', async () => {
        for (const [name, fen] of [['threecheck', / 3\+3 0 1$/], ['horde', /\/1PP2PP1\//], ['racingkings', /^8\/8\/8\/8\/8\/8\/krbnNBRK/]]) {
            const page = await play(name);
            assert.match(await page.fen(), fen);
            assert.deepEqual(page.errors, []);
        }
    });

    test('Chess960: the king castles on its own rook', async () => {
        const page = await play('chess960', '4k3/8/8/8/8/8/8/R4K1R w KQ - 0 1');
        await page.drag('f1', 'h1');
        await page.still();
        assert.match(await page.fen(), /\/R4RK1 b/);
        const seen = await page.seen();
        assert.ok(seen.g1 && seen.f1 && !seen.h1);
        const clicks = await play('chess960', '4k3/8/8/8/8/8/8/R4K1R w KQ - 0 1');
        await clicks.press('f1');
        await clicks.press('a1');
        assert.match(await clicks.fen(), /\/2KR3R b/);
    });

    test('Crazyhouse: a drop from code', async () => {
        const page = await play('crazyhouse');
        await page.evaluate(() => { for (const san of ['e4', 'd5', 'exd5', 'Qxd5', 'P@e6']) window.board.movePiece(san); });
        await page.still();
        assert.ok((await page.seen()).e6);
        await page.evaluate(() => { window.board.undoMove(); });
        await page.still();
        assert.ok(!(await page.seen()).e6);
        await page.evaluate(() => { window.board.redoMove(); });
        await page.still();
        assert.ok((await page.seen()).e6);
        assert.deepEqual(page.errors, []);
    });
});
