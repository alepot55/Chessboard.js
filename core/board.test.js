// Tests of the rules in board.js: `node --test`. No package is needed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { chess, name } from './board.js';

// How many ways to play n moves. The totals are the published ones: https://www.chessprogramming.org/Perft_Results
const count = (position, n) => n === 0 ? 1 : chess.moves(position).reduce((sum, m) => sum + count(chess.after(position, m), n - 1), 0);
const TOTALS = [
  [chess.start, 3, 8902],
  ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 3, 97862],
  ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', 4, 43238],
  ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', 3, 9467],
  ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', 3, 62379]
];
for (const [fen, n, total] of TOTALS) {
  test(`${total} ways to play ${n} moves from ${fen}`, () => assert.equal(count(chess.read(fen), n), total));
}

const play = (fen, ...sans) => sans.reduce((past, san) => {
  const at = past.at(-1), move = chess.moves(at).find(m => chess.san(at, m) === san);
  assert.ok(move, `${san} is not among ${chess.moves(at).map(m => chess.san(at, m))}`);
  return [...past, chess.after(at, move)];
}, [chess.read(fen)]);
const end = (fen, ...sans) => { const past = play(fen, ...sans); return chess.outcome(past.at(-1), past) };

test('a FEN comes back as it was, and one that is wrong says why', () => {
  for (const [fen] of TOTALS) assert.equal(chess.write(chess.read(fen)), fen);
  assert.throws(() => chess.read('8/8/8'), /3 rows in place of 8/);
  assert.throws(() => chess.read('8/8/8/8/8/8/8/K7'), /Black must have one king/);
});

test('how a game ends', () => {
  assert.deepEqual(end(chess.start, 'f3', 'e5', 'g4', 'Qh4#'), { winner: 'b', reason: 'checkmate' });
  assert.equal(end('7k/8/5KQ1/8/8/8/8/8 w - - 0 1', 'Qf7').reason, 'stalemate');
  assert.equal(end(chess.start, 'Nf3', 'Nf6', 'Ng1', 'Ng8', 'Nf3', 'Nf6', 'Ng1', 'Ng8').reason, 'repetition');
  assert.equal(end('7k/8/8/8/8/8/8/KQ6 w - - 99 80', 'Qb2+').reason, 'the fifty-move rule');
  assert.equal(end('7k/8/8/8/8/8/8/KN6 w - - 0 1').reason, 'insufficient material');
  assert.equal(end(chess.start), null);
});

test('names of the moves', () => {
  play('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', 'O-O', 'O-O-O');
  play('4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1', 'd5', 'exd6');
  play('7k/P7/8/8/8/8/8/K7 w - - 0 1', 'a8=N');
  play('7k/8/8/R6R/8/8/8/K7 b - - 0 1', 'Kg7', 'Rad5');
  play('6k1/8/8/8/Q6Q/8/8/K6Q w - - 0 1', 'Qh4e4');
});

test('a variant is a copy with something changed', () => {
  const hill = { ...chess, outcome(p, past) {
    const king = ['K', 'k'].find(k => ['d4', 'e4', 'd5', 'e5'].includes(name(p.board.indexOf(k))));
    return king ? { winner: king === 'K' ? 'w' : 'b', reason: 'king of the hill' } : chess.outcome.call(this, p, past);
  } };
  assert.equal(hill.outcome(hill.read('7k/8/8/8/4K3/8/8/8 b - - 0 1')).winner, 'w');
  assert.equal(hill.outcome(hill.read(hill.start)), null);
});
