import 'gchessboard';

export function mount(element, fen) {
    element.style.width = '400px';
    const board = document.createElement('g-chess-board');
    board.setAttribute('fen', fen);
    board.setAttribute('interactive', '');
    board.setAttribute('turn', 'white');
    board.setAttribute('animation-duration', '0');
    element.append(board);
    return { placed: () => board.fen };
}
