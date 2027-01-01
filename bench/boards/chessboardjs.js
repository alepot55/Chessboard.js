import Chessboard from '../../dist/chessboard.esm.js';
import pieces from '../../dist/pieces.js';

export function mount(element, fen) {
    const board = new Chessboard({ id: element, size: 400, position: fen, piecesPath: pieces, appearanceStyle: 'instant' });
    return { placed: () => board.fen() };
}
