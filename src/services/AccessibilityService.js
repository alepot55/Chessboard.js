/**
 * The board for who does not see it, and for who plays from the keyboard
 * @module services/AccessibilityService
 * @since 2.5.0
 */

const FILES = 'abcdefgh';

/** Every word the board says. The option `labels` replaces some or all of them */
export const LABELS = {
    board: 'Chess board',
    colors: { w: 'white', b: 'black' },
    pieces: { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' },
    empty: 'empty',
    selected: 'selected',
    target: 'can move here',
    promote: 'promote to',
    cancel: 'cancel the promotion',
    noTargets: 'No legal moves',
    promotion: 'Choose what the pawn becomes with the up and down arrows',
    illegal: 'Not a legal move',
    undone: 'Move taken back',
    check: 'check',
    checkmate: 'checkmate',
    draw: 'draw',
    /** What a square says: "e4, white pawn" */
    square({ square, piece, selected, target }) {
        const holds = piece ? `${this.colors[piece[0]]} ${this.pieces[piece[1]]}` : this.empty;
        return [square, holds, selected && this.selected, target && this.target].filter(Boolean).join(', ');
    },
    /** What is said when a piece is selected with a key */
    targets(squares) { return squares.length ? squares.join(', ') : this.noTargets; },
    /** What is said when a move is played. `move` is the one of chess.js */
    move({ move, checkmate, check, draw }) {
        const who = `${this.colors[move.color]} ${this.pieces[move.piece]}`;
        let what = `${who} ${move.from} to ${move.to}`;
        if (/^O-O-O/.test(move.san)) what = `${this.colors[move.color]} castles queenside`;
        else if (/^O-O/.test(move.san)) what = `${this.colors[move.color]} castles kingside`;
        else if (move.captured) what = `${who} ${move.from} takes ${this.pieces[move.captured]} on ${move.to}`;
        if (move.promotion) what += `, becomes a ${this.pieces[move.promotion]}`;
        const end = checkmate ? this.checkmate : draw ? this.draw : check ? this.check : null;
        return end ? `${what}, ${end}` : what;
    }
};

export class AccessibilityService {
    /**
     * @param {ChessboardConfig} config
     * @param {BoardService} boardService
     */
    constructor(config, boardService) {
        this.config = config;
        this.boardService = boardService;
        this.at = null;
        this._mode = null;
        this._said = null;
        this._typed = null;
        this._given = {};
    }

    get labels() {
        const { labels } = this.config;
        return {
            ...LABELS,
            ...labels,
            colors: { ...LABELS.colors, ...labels.colors },
            pieces: { ...LABELS.pieces, ...labels.pieces }
        };
    }

    /**
     * - "grid": squares to move over and to press
     * - "table": a position to read
     * - "off": the page has given the element a role of its own, or hidden it, and speaks for it
     * @private
     */
    _chooseMode() {
        const { element } = this.boardService;
        const { keyboard, clickable, draggable } = this.config;
        const own = this._mode === null && element.hasAttribute('role');
        if (this._mode === 'off' || own || element.closest('[aria-hidden="true"], [inert]')) {
            return keyboard === true ? 'grid' : 'off';
        }
        return keyboard === 'auto' ? (clickable || draggable ? 'grid' : 'table') : keyboard ? 'grid' : 'table';
    }

    /** Names the elements. To be called when the board is built, and when its options change */
    build() {
        const { element } = this.boardService;
        const mode = this._chooseMode();
        const changed = mode !== this._mode;
        this._mode = mode;
        if (mode === 'off') return;

        if (changed) {
            const cell = mode === 'grid' ? 'gridcell' : 'cell';
            this._give('role', mode);
            element.querySelectorAll('.board-row').forEach((row) => row.setAttribute('role', 'row'));
            this.boardService.list().forEach((square) => {
                square.element.setAttribute('role', cell);
                if (mode === 'grid') square.element.tabIndex = -1;
                else square.element.removeAttribute('tabindex');
            });
        }
        if (!element.hasAttribute('aria-labelledby') && (this._given['aria-label'] || !element.hasAttribute('aria-label'))) {
            this._give('aria-label', this.labels.board);
        }
        if (mode === 'grid') {
            this.moveTo(this.at || this.boardService.getSquare(this.config.orientation === 'b' ? 'e7' : 'e2'));
            this._openVoice();
        }
        this.refresh();
    }

    _give(name, value) {
        this._given[name] = true;
        this.boardService.element.setAttribute(name, value);
    }

    /** A place for what has to be said aloud. It must be on the page before the words are */
    _openVoice() {
        if (this._said) return;
        const { element } = this.boardService;
        const root = element.getRootNode();
        // Behind an open dialog the rest of the page is silent
        const host = element.closest('dialog, [aria-modal="true"]') || (root === document ? document.body : root);
        this._said = document.createElement('div');
        this._said.className = 'board-voice';
        this._said.setAttribute('role', 'status');
        // It must be out of sight with no stylesheet too
        this._said.style.cssText = 'position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap';
        host.appendChild(this._said);
    }

    /** Writes on each square what is on it now */
    refresh() {
        if (!this._mode || this._mode === 'off') return;
        const { labels } = this;
        const picked = this.picked?.();
        const promoting = this.promoting?.();
        for (const square of this.boardService.list()) {
            const { piece, element } = square;
            const selected = square === picked;
            let label;
            if (promoting) {
                const kind = promoting.choices[square.id];
                label = kind ? `${labels.promote} ${labels.pieces[kind]}` : labels.cancel;
            } else {
                label = labels.square({
                    square: square.id,
                    piece: piece ? piece.color + piece.type : null,
                    selected,
                    target: Boolean(picked) && square.hasHint()
                });
            }
            if (element.getAttribute('aria-label') !== label) element.setAttribute('aria-label', label);
            if (this._mode === 'grid') {
                const state = String(selected);
                if (element.getAttribute('aria-selected') !== state) element.setAttribute('aria-selected', state);
            }
        }
    }

    say(text) {
        if (!this._said || !text) return;
        const line = text[0].toUpperCase() + text.slice(1);
        // The same words twice are heard once, unless something is different
        this._said.textContent = this._said.textContent === line ? `${line}\u00a0` : line;
    }

    /**
     * Makes a square the one that Tab reaches
     * @param {Square} square
     * @param {boolean} [focus]
     */
    moveTo(square, focus = false) {
        if (!square || this._mode !== 'grid') return;
        if (this.at) this.at.element.tabIndex = -1;
        this.at = square;
        square.element.tabIndex = 0;
        if (focus) square.element.focus({ preventScroll: false });
    }

    /** The focus follows a click only if it was already on the board */
    follow(square) {
        const { activeElement } = this.boardService.element.getRootNode();
        this.moveTo(square, this.boardService.element.contains(activeElement));
    }

    /**
     * The square a key goes to, or null when it is not a key that moves
     * @param {KeyboardEvent} event
     * @returns {Square|null}
     */
    destination(event) {
        const { row, col } = this.at;
        // Up is up on the screen, whoever is at the bottom
        const up = this.boardService.element.classList.contains('flipped') ? -1 : 1;
        const corner = event.ctrlKey || event.metaKey;
        const clamp = (value) => Math.max(1, Math.min(8, value));
        const first = up === 1 ? 1 : 8;
        const last = 9 - first;
        let to;
        switch (event.key) {
            case 'ArrowUp': to = [row + up, col]; break;
            case 'ArrowDown': to = [row - up, col]; break;
            case 'ArrowRight': to = [row, col + up]; break;
            case 'ArrowLeft': to = [row, col - up]; break;
            case 'Home': to = [corner ? last : row, first]; break;
            case 'End': to = [corner ? first : row, last]; break;
            default: return this._typedSquare(event);
        }
        return this.boardService.getSquare(FILES[clamp(to[1]) - 1] + clamp(to[0]));
    }

    /** "e" and then "4" is a way to say e4 */
    _typedSquare({ key, ctrlKey, metaKey, altKey }) {
        const file = this._typed;
        this._typed = null;
        if (ctrlKey || metaKey || altKey || key.length !== 1) return null;
        if (file && /[1-8]/.test(key)) return this.boardService.getSquare(file + key);
        if (/[a-h]/i.test(key)) this._typed = key.toLowerCase();
        return null;
    }

    destroy() {
        const { element } = this.boardService;
        if (element) Object.keys(this._given).forEach((name) => element.removeAttribute(name));
        this._given = {};
        this._said?.remove();
        this._said = null;
        this._mode = null;
        this.at = null;
    }
}
