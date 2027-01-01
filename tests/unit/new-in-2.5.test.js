/**
 * What 2.5.0 adds, and what it repairs. What needs a real browser is in tests/browser
 */
import { Chessboard } from '../../src/index.js';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
let boards = [];
function make(options = {}, html = '<div id="board"></div>') {
    document.body.innerHTML = html;
    const board = new Chessboard({ id: 'board', position: 'start', size: 400, piecesPath: 'p', ...options });
    boards.push(board);
    // The pieces come when the script that asked for them has ended
    jest.runAllTimers();
    return board;
}
const on = (square) => document.querySelector(`[data-square="${square}"]`);
const press = (square) => on(square).dispatchEvent(new MouseEvent('click', { bubbles: true }));
const key = (name) => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }));
beforeEach(() => jest.useFakeTimers());
afterEach(() => { boards.forEach((board) => board.destroy()); boards = []; jest.useRealTimers(); });

describe('repaired', () => {
    test('lastMove and validateFen answer', () => {
        const board = make();
        expect(board.lastMove()).toBe(null);
        board.movePiece('e2e4');
        expect(board.lastMove()).toMatchObject({ from: 'e2', to: 'e4' });
        expect(board.validateFen(START).ok).toBe(true);
        expect(board.validateFen('x').ok).toBe(false);
    });

    test('a position given as an object has only the castlings it can have', () => {
        const board = make({ position: { e1: 'wk', h1: 'wr', e8: 'bk' } });
        expect(board.fen().split(' ')[2]).toBe('K');
        expect(board.isLegal('e1g1')).toBe(true);
        expect(board.isLegal('e1c1')).toBe(false);
    });

    test('the first part of a FEN is enough', () => {
        const board = make({ position: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR' });
        expect(board.fen()).toBe(START);
        expect(() => board.setPosition('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBN')).toThrow();
        expect(board.fen()).toBe(START);
    });

    test('"white" and "black" are colours', () => {
        const board = make({ orientation: 'black', movableColors: 'white' });
        expect(board.getOrientation()).toBe('b');
        press('e2');
        press('e4');
        expect(board.fen()).toMatch(/4P3/);
    });

    test('a template can be registered', () => {
        document.body.innerHTML = '<div id="board"></div>';
        Chessboard.registerTemplate('still', { draggable: false, clickable: false });
        const board = Chessboard.fromTemplate('board', 'still', { piecesPath: 'p' });
        expect(board.getConfig().draggable).toBe(false);
        Chessboard.removeTemplate('still');
        Chessboard.destroyInstance('board');
    });

    test.each(['var(--light)', 'oklch(70% 0.1 200)'])('%s is a colour', (whiteSquare) => {
        window.CSS = { supports: () => true };
        expect(() => make({ whiteSquare })).not.toThrow();
        delete window.CSS;
    });

    test('the marks of the last move follow undo, and can be turned off', () => {
        const marked = () => [...document.querySelectorAll('.movedSquareWhite, .movedSquareBlack')].map((e) => e.dataset.square).sort();
        const board = make();
        board.movePiece('e2e4');
        board.movePiece('e7e5');
        expect(marked()).toEqual(['e5', 'e7']);
        board.undoMove();
        expect(marked()).toEqual(['e2', 'e4']);
        board.undoMove();
        expect(marked()).toEqual([]);
        board.setConfig({ moveHighlight: false });
        board.movePiece('d2d4');
        expect(marked()).toEqual([]);
    });
});

describe('the element', () => {
    test('can be given itself', () => {
        document.body.innerHTML = '<div class="mine"></div>';
        const element = document.querySelector('.mine');
        const board = new Chessboard(element, { piecesPath: 'p' });
        expect(element.querySelectorAll('.square')).toHaveLength(64);
        board.destroy();
        expect(element.innerHTML).toBe('');
        expect(element.className).toBe('mine');
        expect(element.getAttributeNames()).toEqual(['class']);
    });

    test('made, destroyed and made again, as React does in development', () => {
        make().destroy();
        const board = new Chessboard({ id: 'board', piecesPath: 'p', position: 'start' });
        boards = [board];
        jest.runAllTimers();
        expect(document.querySelectorAll('.square')).toHaveLength(64);
        expect(document.querySelectorAll('img.piece')).toHaveLength(32);
        expect(document.querySelectorAll('.board-voice')).toHaveLength(1);
    });
});

describe('who does not see the board', () => {
    test('each square says what is on it', () => {
        make();
        expect(document.getElementById('board').getAttribute('role')).toBe('grid');
        expect(on('e2').getAttribute('aria-label')).toBe('e2, white pawn');
        press('e2');
        expect(on('e2').getAttribute('aria-label')).toBe('e2, white pawn, selected');
        expect(on('e4').getAttribute('aria-label')).toBe('e4, empty, can move here');
    });

    test('a move is said, in the words of the page', () => {
        make({ labels: { colors: { w: 'bianco' }, pieces: { p: 'pedone' }, move: ({ move }) => `mosso ${move.to}` } });
        expect(on('e2').getAttribute('aria-label')).toBe('e2, bianco pedone');
        expect(on('e7').getAttribute('aria-label')).toBe('e7, black pedone');
        press('e2');
        press('e4');
        expect(document.querySelector('.board-voice').textContent).toBe('Mosso e4');
    });

    test('a board only to look at is a table, with no key', () => {
        make({ draggable: false, clickable: false });
        expect(document.getElementById('board').getAttribute('role')).toBe('table');
        expect(document.querySelectorAll('[tabindex]')).toHaveLength(0);
    });

    test.each(['role="img" aria-label="Mine"', 'aria-hidden="true"'])('a page that has written %s speaks for itself', (attributes) => {
        make({}, `<div id="board" ${attributes}></div>`);
        expect(document.querySelectorAll('[tabindex], .board-voice, [role="gridcell"]')).toHaveLength(0);
    });

    test('one square at a time is reached with Tab', () => {
        const board = make({ orientation: 'b' });
        const reached = () => [...document.querySelectorAll('[tabindex="0"]')].map((e) => e.dataset.square);
        expect(reached()).toEqual(['e7']);
        on('e7').focus();
        key('ArrowUp');
        expect(reached()).toEqual(['e6']);
        key('Home');
        expect(reached()).toEqual(['h6']);
        key('c');
        key('3');
        expect(document.activeElement.dataset.square).toBe('c3');
        expect(board.fen()).toBe(START);
    });
});

describe('premoves', () => {
    test('wait for their turn, and are dropped when they are no longer legal', () => {
        const heard = jest.fn();
        const board = make({ premove: true, movableColors: 'b', onPremove: heard });
        press('e7');
        press('e5');
        expect(board.fen()).toBe(START);
        expect(heard).toHaveBeenCalledWith({ from: 'e7', to: 'e5' });
        board.movePiece('e2e4');
        jest.runAllTimers();
        expect(board.getHistory()).toEqual(['e4', 'e5']);
        press('d7');
        press('d5');
        board.cancelPremove();
        expect(board.getPremove()).toBe(null);
    });

    test('are off when nobody asks for them', () => {
        const board = make({ movableColors: 'b' });
        press('e7');
        press('e5');
        expect(board.getPremove()).toBe(null);
    });
});

test('a hand quicker than the first drawing finds the pieces', () => {
    document.body.innerHTML = '<div id="board"></div>';
    const board = new Chessboard({ id: 'board', piecesPath: 'p' });
    boards.push(board);
    press('e2');
    press('e4');
    expect(board.getHistory()).toEqual(['e4']);
});

test('shapes are drawn, read and taken away', () => {
    const board = make();
    board.shapes([{ from: 'e2', to: 'e4' }, { from: 'd4', color: 'red' }]);
    expect(board.shapes()).toHaveLength(2);
    expect(document.querySelectorAll('#board svg')).toHaveLength(1);
    board.shapes([]);
    expect(board.shapes()).toEqual([]);
});

test('check is marked on the king, and only while it lasts', () => {
    const board = make({ checkHighlight: true });
    ['e2e4', 'f7f6', 'd1h5'].forEach((move) => board.movePiece(move, { animate: false }));
    expect([...document.querySelectorAll('.checkedSquare')].map((e) => e.dataset.square)).toEqual(['e8']);
    board.movePiece('g7g6', { animate: false });
    expect(document.querySelectorAll('.checkedSquare')).toHaveLength(0);
});
