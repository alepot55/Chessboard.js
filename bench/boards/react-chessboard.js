import { createElement, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Chessboard, fenStringToPositionObject } from 'react-chessboard';

/** It keeps no position: the page does, as its documentation shows */
export function mount(element, fen) {
    element.style.width = '400px';
    let now = fen;
    function Page() {
        const [position, setPosition] = useState(fen);
        now = position;
        return createElement(Chessboard, {
            options: {
                position,
                id: element.id,
                showAnimations: false,
                onPieceDrop: ({ sourceSquare, targetSquare }) => {
                    const pieces = typeof position === 'string' ? fenStringToPositionObject(position, 8, 8) : { ...position };
                    pieces[targetSquare] = pieces[sourceSquare];
                    delete pieces[sourceSquare];
                    setPosition(pieces);
                    return true;
                }
            }
        });
    }
    flushSync(() => createRoot(element).render(createElement(Page)));
    return { placed: () => (typeof now === 'string' ? now : JSON.stringify(now)) };
}
