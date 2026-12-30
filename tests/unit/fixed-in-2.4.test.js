import { readFileSync } from 'node:fs';
import { Chessboard, createChessboard, version } from '../../src/index.js';

const EMPTY_BUT_KINGS = '4k3/8/8/8/8/8/8/R3K3 w - - 0 1';

/** Boards made by a test, taken down after it */
let boards = [];

function make(options = {}) {
    const board = new Chessboard({ id: 'board', size: 400, piecesPath: '/pieces', moveTime: 0, ...options });
    boards.push(board);
    return board;
}

const square = (id) => document.getElementById(id);
const piecesOnPage = () => document.querySelectorAll('#board img.piece').length;
const mouse = (target, type, x = 0, y = 0) =>
    target.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y }));
const tapOrClick = (id) => mouse(square(id), 'click');

/** jsdom has no layout: give the board one, so that a drop knows its square */
function layOut() {
    const element = document.getElementById('board');
    Object.defineProperty(element, 'offsetWidth', { value: 400, configurable: true });
    element.getBoundingClientRect = () => ({ left: 0, top: 0, width: 400, height: 400, right: 400, bottom: 400 });
}
const centre = (id) => [(id.charCodeAt(0) - 97) * 50 + 25, (8 - Number(id[1])) * 50 + 25];

function drag(from, to) {
    const image = square(from).querySelector('img.piece');
    const [x, y] = centre(from);
    const [toX, toY] = to ? centre(to) : [900, 900];
    mouse(image, 'mousedown', x, y);
    mouse(document, 'mousemove', toX, toY);
    mouse(window, 'mouseup', toX, toY);
}

beforeEach(() => {
    jest.useFakeTimers({ doNotFake: ['performance'] });
    document.body.innerHTML = '<div id="board"></div>';
    boards = [];
});

afterEach(() => {
    boards.forEach((board) => !board._destroyed && board.destroy());
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
});

test('the version in the code is the one of the package', () => {
    expect(version).toBe(JSON.parse(readFileSync('package.json', 'utf8')).version);
});

describe('by hand', () => {
    test('a tap, which is a touchstart and then a click, picks the piece up once', () => {
        const board = make();
        jest.advanceTimersByTime(500);
        square('e2').dispatchEvent(new Event('touchstart', { bubbles: true }));
        tapOrClick('e2');
        tapOrClick('e4');
        expect(board.getHistory()).toEqual(['e4']);
    });

    test('with clickable: false a plain click does not end dragging', () => {
        const board = make({ clickable: false });
        jest.advanceTimersByTime(500);
        layOut();
        const image = square('e2').querySelector('img.piece');
        mouse(image, 'mousedown');
        mouse(window, 'mouseup');
        tapOrClick('e2');
        drag('e2', 'e4');
        expect(board.getHistory()).toEqual(['e4']);
    });

    test('a press on a piece that cannot move does not end dragging', () => {
        const board = make({ clickable: false });
        jest.advanceTimersByTime(500);
        layOut();
        drag('e7', 'e5');
        drag('e2', 'e4');
        expect(board.getHistory()).toEqual(['e4']);
    });

    test('onDragStart can refuse, and the next drag still works', () => {
        let allowed = false;
        const board = make({ onDragStart: () => allowed });
        jest.advanceTimersByTime(500);
        layOut();
        drag('e2', 'e4');
        expect(board.getHistory()).toEqual([]);
        expect(document.querySelector('.dragging')).toBeNull();
        allowed = true;
        drag('e2', 'e4');
        expect(board.getHistory()).toEqual(['e4']);
    });

    test('mode "creative" carries a piece anywhere and leaves the turn alone', () => {
        const ended = [];
        const board = make({ mode: 'creative', onMoveEnd: (move) => ended.push(move) });
        jest.advanceTimersByTime(500);
        tapOrClick('e2');
        tapOrClick('e6');
        tapOrClick('d7');
        tapOrClick('e6');
        jest.advanceTimersByTime(500);
        expect(board.getPiece('e2')).toBeNull();
        expect(board.getPiece('e6')).toBe('bp');
        expect(board.turn()).toBe('w');
        expect(ended).toEqual([
            { from: 'e2', to: 'e6', color: 'w', piece: 'p' },
            { from: 'd7', to: 'e6', color: 'b', piece: 'p', captured: 'p' },
        ]);
        expect(piecesOnPage()).toBe(31);
    });

    test('dropOffBoard "trash" takes the piece away', () => {
        const board = make({ dropOffBoard: 'trash' });
        jest.advanceTimersByTime(500);
        layOut();
        drag('e2', null);
        jest.advanceTimersByTime(500);
        expect(board.getPiece('e2')).toBeNull();
        expect(piecesOnPage()).toBe(31);
    });
});

describe('the drawing', () => {
    test('a1 is dark and h1 is light', () => {
        const board = make();
        expect(square('a1').classList.contains('blackSquare')).toBe(true);
        expect(square('h1').classList.contains('whiteSquare')).toBe(true);
        expect(board.squareColor('a1')).toBe('dark');
    });

    test('after a move played at once, the pieces still come in together', () => {
        const board = make();
        board.movePiece('e2e4');
        jest.advanceTimersByTime(20);
        expect(piecesOnPage()).toBe(32);
        expect(square('e4').querySelector('img.piece')).not.toBeNull();
    });

    test('loadPgn draws the last position', () => {
        const board = make();
        jest.advanceTimersByTime(500);
        expect(board.loadPgn('1. e4 e5 2. Nf3', { animate: false })).toBe(true);
        expect(board.getHistory()).toEqual(['e4', 'e5', 'Nf3']);
        expect(square('f3').querySelector('img.piece')).not.toBeNull();
        expect(square('g1').querySelector('img.piece')).toBeNull();
        expect(() => board.loadPgn('1. e9')).toThrow();
    });

    test('highlight and dehighlight', () => {
        const board = make();
        board.highlight('e4');
        expect(square('e4').classList.contains('highlighted')).toBe(true);
        board.dehighlight('e4');
        expect(square('e4').classList.contains('highlighted')).toBe(false);
        expect(() => board.highlight('z9')).not.toThrow();
    });

    test('a piece put on the board can be dragged', () => {
        const board = make({ position: EMPTY_BUT_KINGS });
        jest.advanceTimersByTime(500);
        layOut();
        board.putPiece('wn', 'g1', { animate: false });
        drag('g1', 'f3');
        expect(board.getHistory()).toEqual(['Nf3']);
    });

    test('the pieces offered on promotion come from piecesPath, function or object too', () => {
        make({ position: '4k3/P7/8/8/8/8/8/4K3 w - - 0 1', piecesPath: (id) => `/mine/${id}.png` });
        jest.advanceTimersByTime(500);
        tapOrClick('a7');
        tapOrClick('a8');
        const sources = [...document.querySelectorAll('.choice img')].map((image) => image.getAttribute('src'));
        expect(sources.sort()).toEqual(['/mine/bw.png', '/mine/nw.png', '/mine/qw.png', '/mine/rw.png']);
    });

    test('a position given as an object is the same with black at the bottom', () => {
        const board = make({ orientation: 'b', position: { e1: 'kw', a1: 'rw', e8: 'kb' } });
        expect(board.getPiece('a1')).toBe('wr');
        expect(board.getPiece('e1')).toBe('wk');
    });
});

describe('black at the bottom', () => {
    // The class turns the squares by half a turn, so they must stand in the same order as for white
    test('from the start, and after rebuild()', () => {
        const board = make({ orientation: 'b' });
        for (const again of [false, true]) {
            if (again) board.rebuild();
            const element = document.getElementById('board');
            expect(element.classList.contains('flipped')).toBe(true);
            const squares = element.querySelectorAll('.square');
            expect(squares[0].id).toBe('a8');
            expect(squares[63].id).toBe('h1');
        }
    });

    test('a dragged piece lands on the square under it', () => {
        const board = make({ orientation: 'b' });
        jest.advanceTimersByTime(500);
        layOut();
        // Seen from black, e4 is the fourth square from the left and from the top
        mouse(square('e2').querySelector('img.piece'), 'mousedown', 175, 75);
        mouse(document, 'mousemove', 175, 175);
        mouse(window, 'mouseup', 175, 175);
        expect(board.getHistory()).toEqual(['e4']);
    });
});

describe('onChange', () => {
    test('hears moves by hand and from code, once each, and not the first position', () => {
        const heard = [];
        const board = make({ onChange: (fen) => heard.push(fen.split(' ')[0]) });
        jest.advanceTimersByTime(500);
        expect(heard).toEqual([]);
        tapOrClick('e2');
        tapOrClick('e4');
        jest.advanceTimersByTime(500);
        board.movePiece('e7e5', { animate: false });
        board.undoMove({ animate: false });
        board.forceSync();
        jest.advanceTimersByTime(500);
        expect(heard).toEqual([
            'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR',
            'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR',
            'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR',
        ]);
    });
});

describe('options and life of a board', () => {
    test('getConfig gives the options, setConfig changes them and keeps the rest', () => {
        const onMove = jest.fn(() => true);
        const board = make({ onMove, whiteSquare: '#ffffff' });
        jest.advanceTimersByTime(500);
        board.setMoveStyle('arc');
        board.setConfig({ hints: false, orientation: 'b' });
        expect(board.getConfig()).toMatchObject({ id: 'board', hints: false, orientation: 'b', moveStyle: 'arc' });
        expect(document.getElementById('board').classList.contains('flipped')).toBe(true);
        expect(document.documentElement.style.getPropertyValue('--whiteSquare')).toBe('#ffffff');
        tapOrClick('e2');
        tapOrClick('e4');
        expect(onMove).toHaveBeenCalledTimes(1);
    });

    test('setConfig with a wrong value changes nothing', () => {
        const board = make();
        expect(() => board.setConfig({ hints: false, moveTime: 'later' })).toThrow();
        expect(board.getConfig().hints).toBe(true);
    });

    test('orientation("b") turns the board', () => {
        const board = make();
        expect(board.orientation('b')).toBe('b');
        expect(board.orientation('b')).toBe('b');
        expect(document.getElementById('board').classList.contains('flipped')).toBe(true);
    });

    test('destroyInstance and destroyAll', () => {
        document.body.innerHTML = '<div id="one"></div><div id="two"></div>';
        createChessboard('one', { piecesPath: '/pieces' });
        createChessboard('two', { piecesPath: '/pieces' });
        expect(Chessboard.destroyInstance('one')).toBe(true);
        expect(document.getElementById('one').children).toHaveLength(0);
        expect(Chessboard.listInstances().map((one) => one.containerId)).toEqual(['two']);
        Chessboard.destroyAll();
        expect(Chessboard.listInstances()).toEqual([]);
        expect(() => jest.advanceTimersByTime(500)).not.toThrow();
    });

    test('a new move forgets the moves taken back', () => {
        const board = make();
        board.movePiece('e2e4');
        board.undoMove();
        board.movePiece('d2d4');
        expect(board.redoMove()).toBe(false);
        expect(board.getHistory()).toEqual(['d4']);
    });
});
