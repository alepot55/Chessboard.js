/**
 * The rules are a copy of chess.js: they say what the published one says
 */
import { Chess as Published } from 'chess.js';
import { Chess, validateFen } from '../../src/utils/chess.js';

// Positions and counts of https://www.chessprogramming.org/Perft_Results
test.each([
    ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', 3, 8902],
    ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 2, 2039],
    ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', 4, 43238],
    ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', 3, 9467],
    ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', 3, 62379]
])('%s: %i moves deep', (fen, depth, nodes) => {
    expect(new Chess(fen).perft(depth)).toBe(nodes);
});

test('games played at random are the same', () => {
    let seed = 7;
    const random = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; };
    for (let game = 0; game < 12; game++) {
        const ours = new Chess();
        const theirs = new Published();
        for (let ply = 0; ply < 120 && !theirs.isGameOver(); ply++) {
            const moves = theirs.moves();
            expect(ours.moves().sort()).toEqual([...moves].sort());
            const move = moves[random(moves.length)];
            ours.move(move);
            theirs.move(move);
            expect(ours.fen()).toBe(theirs.fen());
        }
        expect(ours.isGameOver()).toBe(theirs.isGameOver());
        const again = new Chess();
        again.loadPgn(theirs.pgn());
        expect(again.fen()).toBe(theirs.fen());
    }
});

test('a FEN that is not one is refused', () => {
    expect(validateFen('8/8/8/8/8/8/8/8 w - - 0 1').ok).toBe(false);
    expect(validateFen('hello').ok).toBe(false);
});
