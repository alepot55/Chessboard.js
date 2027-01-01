import { Atomic, Chess960, ThreeCheck, variantOf } from '@alepot55/chessboardjs/variants';
import Chessboard, { type ChessboardOptions, type PlayedMove, createChessboard, Chess } from '@alepot55/chessboardjs';
import pieces from '@alepot55/chessboardjs/pieces';

const options: ChessboardOptions = {
    id: document.createElement('div'),
    piecesPath: pieces,
    position: { e1: 'wk', e8: 'kb' },
    onMove: (move) => move.to.id !== 'e4',
    onMoveEnd: (move: PlayedMove) => console.log(move.san),
    labels: { pieces: { p: 'pedone' }, move({ move }) { return this.pieces[move.piece] + move.to; } }
};
const board = new Chessboard(options);
const other = Chessboard('board', { size: 'auto', piecesPath: (piece) => `/pieces/${piece}.svg` });
const move = board.movePiece('e2e4');
if (move) console.log(move.captured);
const names: string[] = other.moves();
const moves: PlayedMove[] = other.moves({ verbose: true });
createChessboard('board', { drawable: true }).shapes([{ from: 'e2', to: 'e4', color: 'red' }]);
console.log(names, moves, new Chess().fen(), board.lastMove()?.from);
class Mine extends Chessboard.Class { shout() { return this.fen().toUpperCase(); } }
new Mine(options).shout();

// @ts-expect-error A square that is not there
board.getPiece('i9');
// @ts-expect-error A style that is not there
board.setMoveStyle('jump');
// @ts-expect-error An option that is not there
new Chessboard({ id: 'board', colour: 'w' });

const checks: number = new ThreeCheck().checks().w;
createChessboard('board', { rules: Atomic, position: Chess960.position(518) });
console.log(checks, new Atomic().outcome()?.reason, variantOf('Antichess')?.title);
// @ts-expect-error The name of the game in place of its class
createChessboard('board', { rules: 'atomic' });
