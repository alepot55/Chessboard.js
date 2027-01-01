/**
 * The rules of the other games, against counts made with another implementation: how many ways to play n moves
 */
import { VARIANTS, variantOf, Chess960, ThreeCheck, Atomic, Antichess, Crazyhouse } from '../../src/variants/index.js';
import { ChessboardConfig } from '../../src/core/ChessboardConfig.js';
import counts from './variants.json';

const cases = Object.entries(counts).flatMap(([name, positions]) => positions.map((position) => [name, ...position]));
test.each(cases)('%s: %s, %i moves deep', (name, fen, depth, nodes) => {
    const game = new VARIANTS[name](fen);
    expect(game.perft(depth)).toBe(nodes);
    expect(new VARIANTS[name](game.fen()).perft(1)).toBe(game.perft(1));
});

test('a move and its undo give back the same position', () => {
    for (const [name, [, [fen]]] of Object.entries(counts)) {
        const game = new VARIANTS[name](fen);
        const before = game.fen();
        game.moves().forEach((san) => { game.move(san); game.undo(); });
        expect([name, game.fen()]).toEqual([name, before]);
    }
});

test('Chess960: the 960 positions are all different, and 518 is the one of chess', () => {
    const all = new Set(Array.from({ length: 960 }, (_, n) => Chess960.position(n)));
    expect(all.size).toBe(960);
    expect(Chess960.position(518)).toBe(new Chess960().fen());
    expect(() => Chess960.position(960)).toThrow(/0 to 959/);
});

test('each game ends in its own way', () => {
    const atomic = new Atomic();
    ['Nf3', 'a6', 'Ne5', 'a5', 'Nxf7'].forEach((san) => atomic.move(san));
    expect(atomic.outcome()).toMatchObject({ winner: 'w' });
    expect(atomic.isCheckmate()).toBe(false);

    const checks = new ThreeCheck();
    ['e4', 'e5', 'Bc4', 'a6', 'Bxf7+', 'Kxf7', 'Qh5+', 'g6'].forEach((san) => checks.move(san));
    expect(checks.checks()).toEqual({ w: 1, b: 3 });
    checks.move('Qxe5');
    checks.move('a5');
    checks.move('Qe8');
    expect(checks.isGameOver()).toBe(true);
    expect(checks.outcome()).toMatchObject({ winner: 'w' });

    const anti = new Antichess('8/P7/8/8/8/8/8/7k w - - 0 1');
    expect(anti.moves()).toContain('a8=K');
});

test('Crazyhouse: a taken piece comes back from the hand', () => {
    const game = new Crazyhouse();
    ['e4', 'd5', 'exd5', 'Qxd5'].forEach((san) => game.move(san));
    expect(game.pocket('w').p).toBe(1);
    game.move('P@e6');
    expect(game.fen()).toMatch(/^rnb1kbnr\/ppp1pppp\/4P3\/3q4/);
});

test('a name, however it is written', () => {
    expect(variantOf('Three-check')).toBe(ThreeCheck);
    expect(variantOf('Fischerandom')).toBe(Chess960);
    expect(variantOf('Go')).toBe(null);
});

test('the option rules says what it wants', () => {
    expect(new ChessboardConfig({ id: 'b', rules: Atomic }).rules).toBe(Atomic);
    expect(() => new ChessboardConfig({ id: 'b', rules: 'atomic' })).toThrow(/a class such as Atomic/);
});
