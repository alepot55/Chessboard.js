import { Chessboard, INPUT_EVENT_TYPE } from 'cm-chessboard/src/Chessboard.js';
import { Accessibility } from 'cm-chessboard/src/extensions/accessibility/Accessibility.js';

/** With the extension its own examples use for screen readers */
export function mount(element, fen) {
    element.style.width = '400px';
    const board = new Chessboard(element, {
        position: fen,
        assetsUrl: '/bench/node_modules/cm-chessboard/assets/',
        style: { animationDuration: 0 },
        extensions: [{ class: Accessibility, props: { visuallyHidden: true } }]
    });
    board.enableMoveInput((event) => event.type !== INPUT_EVENT_TYPE.movingOverSquare || undefined);
    return { placed: () => board.getPosition() };
}
