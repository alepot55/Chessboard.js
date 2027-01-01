/**
 * The element of the board: its squares, its size and its colours
 * @module services/BoardService
 * @since 2.0.0
 */

import { BOARD_SIZE } from '../constants/positions.js';
import { DOMError, ValidationError } from '../errors/ChessboardError.js';
import { ERROR_MESSAGES } from '../errors/messages.js';
import Square from '../components/Square.js';

const DEFAULT_SIZE = 400;

export class BoardService {
    /**
     * @param {ChessboardConfig} config - Board configuration
     */
    constructor(config) {
        this.config = config;
        this.element = null;
        this.squares = {};
        this._list = [];
        this._ownClass = null;
        this._observer = null;
    }

    /**
     * Takes the element of the page and makes it a board
     * @throws {DOMError} When it is not there
     */
    buildBoard() {
        const { container, id_div } = this.config;
        this.element = container || document.getElementById(id_div);
        if (!this.element) {
            throw new DOMError(ERROR_MESSAGES.invalid_id_div + id_div, id_div);
        }
        this._ownClass ??= this.element.className;
        this.element.innerHTML = '';
        this.resize(this.config.size);
        this.element.className = 'board';
        this.paint();
    }

    /** Puts the colours of the options on this board, and on no other */
    paint() {
        this.element.classList.toggle('coordinates', this.config.coordinates);
        const { element } = this;
        const { colors } = this.config;
        const above = element.parentElement;
        const root = document.documentElement;
        // A page that gives --name to an element around the board still has the last word, as it does when it gives
        // it to the board itself: the option goes under a second name, --cb-name, which the stylesheet falls back to
        const kept = new Set();
        if (above && above !== root) {
            const [near, far] = [getComputedStyle(above), getComputedStyle(root)];
            Object.keys(colors).forEach((name) => {
                if (near.getPropertyValue(`--${name}`).trim() !== far.getPropertyValue(`--${name}`).trim()) kept.add(name);
            });
        }
        Object.entries(colors).forEach(([name, value]) => {
            if (kept.has(name)) element.style.removeProperty(`--cb-${name}`);
            else element.style.setProperty(`--cb-${name}`, value);
        });
        // On the page too, as before 2.5: it may use these names around the board. The last board wins there
        this.config.setRootProperties();
    }

    /**
     * Creates the 64 squares, in eight rows that take no room of their own
     * @param {Function} coordConverter - From row and column of the drawing to rank and file
     */
    buildSquares(coordConverter) {
        for (let row = 0; row < BOARD_SIZE.ROWS; row++) {
            const line = document.createElement('div');
            line.className = 'board-row';
            for (let col = 0; col < BOARD_SIZE.COLS; col++) {
                const square = new Square(...coordConverter(row, col));
                this.squares[square.id] = square;
                line.appendChild(square.element);
            }
            this.element.appendChild(line);
        }
        this._list = Object.values(this.squares);
    }

    removeSquares() {
        this._list.forEach((square) => square.destroy());
        this.squares = {};
        this._list = [];
    }

    removeBoard() {
        this._stopFollowing();
        if (this.element) {
            this.element.innerHTML = '';
            this.element = null;
        }
    }

    /**
     * @param {number|string} value - Pixels, or 'auto' to follow the room the page gives
     * @throws {ValidationError} When it is neither
     */
    resize(value) {
        this._stopFollowing();
        if (value === 'auto') {
            this._setSize(this._calculateAutoSize() || DEFAULT_SIZE);
            this._follow();
        } else if (typeof value === 'number') {
            this._setSize(value);
        } else {
            throw new ValidationError(ERROR_MESSAGES.invalid_value + value, 'size', value);
        }
    }

    _setSize(pixels) {
        this.element.style.setProperty('--cb-dimBoard', `${pixels}px`);
        document.documentElement.style.setProperty('--dimBoard', `${pixels}px`);
    }

    /**
     * The room the page would give to the element if it were empty, or 0 when that is none
     * @private
     */
    _calculateAutoSize() {
        const { element } = this;
        if (!element.parentNode) return 0;
        // An empty copy takes its place for as long as it takes to measure it
        const probe = element.cloneNode(false);
        probe.className = this._ownClass;
        const { position } = element.style;
        element.style.position = 'absolute';
        element.parentNode.insertBefore(probe, element);
        const { offsetWidth: width, offsetHeight: height } = probe;
        probe.remove();
        element.style.position = position;
        return width && height ? Math.min(width, height) : width || height;
    }

    _follow() {
        const { parentElement } = this.element;
        if (typeof ResizeObserver === 'undefined' || !parentElement) return;
        let last = null;
        this._observer = new ResizeObserver(([{ contentRect }]) => {
            const room = `${contentRect.width} ${contentRect.height}`;
            // The first call only says that the watching has begun
            if (last !== null && room !== last) {
                // Not from in here: the parent may change with the board, and Safari tells the page of a loop
                cancelAnimationFrame(this._frame);
                this._frame = requestAnimationFrame(() => {
                    const size = this.element && this._calculateAutoSize();
                    if (size) this._setSize(size);
                });
            }
            last = room;
        });
        this._observer.observe(parentElement);
    }

    _stopFollowing() {
        this._observer?.disconnect();
        if (this._frame) cancelAnimationFrame(this._frame);
        this._frame = null;
        this._observer = null;
    }

    /** @returns {Square|null} */
    getSquare(squareId) { return this.squares[squareId] || null; }

    /** @returns {Object.<string, Square>} */
    getAllSquares() { return { ...this.squares }; }

    /** @returns {Square[]} The squares from a8 to h1 */
    list() { return this._list; }

    /**
     * Calls a method on each square
     * @param {string} methodName
     */
    applyToAllSquares(methodName, ...args) {
        for (const square of this._list) square[methodName]?.(...args);
    }

    /** Gives the element back as it was found */
    destroy() {
        const { element } = this;
        this.removeSquares();
        this.removeBoard();
        if (!element) return;
        element.className = this._ownClass;
        Array.from(element.style).filter((name) => name.startsWith('--cb-')).forEach((name) => element.style.removeProperty(name));
        if (!element.getAttribute('style')) element.removeAttribute('style');
    }
}
