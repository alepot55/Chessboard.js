import { Chessground } from '@lichess-org/chessground';

export function mount(element, fen) {
    element.style.cssText = 'width:400px;height:400px';
    const board = Chessground(element, { fen, movable: { free: true, color: 'both' }, animation: { enabled: false } });
    return { placed: () => board.getFen() };
}
