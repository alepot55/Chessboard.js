/**
 * What a hand does on the board: clicks, drags with a mouse or a finger, keys
 * @module services/EventService
 * @since 2.0.0
 */

import Move from '../components/Move.js';

/** Pixels a piece has to be moved by before it leaves its square. A finger is less steady than a mouse */
const SLIP = { mouse: 3, touch: 8 };

/** The colour of what is drawn with the right button, as on Lichess */
const penColor = ({ shiftKey, ctrlKey, altKey, metaKey }) => {
    const first = shiftKey || ctrlKey;
    const second = altKey || metaKey;
    return first && second ? 'yellow' : second ? 'blue' : first ? 'red' : 'green';
};

export class EventService {
    /**
     * @param {ChessboardConfig} config
     * @param {BoardService} boardService
     * @param {MoveService} moveService
     * @param {CoordinateService} coordinateService
     * @param {Chessboard} chessboard
     */
    constructor(config, boardService, moveService, coordinateService, chessboard) {
        this.config = config;
        this.boardService = boardService;
        this.moveService = moveService;
        this.coordinateService = coordinateService;
        this.chessboard = chessboard;

        this.clicked = null;
        this.promotion = null;
        this._drag = null;
        this._pen = null;
        this._deaf = false;
        this._listeners = [];
    }

    /** @returns {boolean} A piece is in someone's hand */
    get isDragging() { return Boolean(this._drag?.on); }

    /** Listens to the board. Once for all the squares, whatever comes and goes on them */
    addListeners() {
        this.removeListeners();
        const { element } = this.boardService;
        this._listenToHand('click', (event) => this._onClick(event));
        this._listen(element, 'mouseover', (event) => this._onHover(event, true));
        this._listen(element, 'mouseout', (event) => this._onHover(event, false));
        this._listenToHand('mousedown', (event) => this._onMouseDown(event));
        this._listenToHand('pointerdown', (event) => this._onPointerDown(event));
        this._listenToHand('keydown', (event) => this._onKeyDown(event));
        this._listen(element, 'focusin', (event) => this._onFocus(event));
        this._listen(element, 'dragstart', (event) => event.preventDefault());
        this._listen(element, 'contextmenu', (event) => this.config.drawable && event.preventDefault());
    }

    /** A hand acts on the position as it is, also when the page has not been brought to it yet */
    _listenToHand(type, handler) {
        this._listen(this.boardService.element, type, (event) => {
            this.chessboard._catchUp();
            handler(event);
        });
    }

    _listen(target, type, handler, options) {
        target.addEventListener(type, handler, options);
        this._listeners.push(() => target.removeEventListener(type, handler, options));
    }

    /** @returns {Square|null} */
    _squareOf(event) {
        const element = event.target.closest?.('.square[data-square]');
        return element ? this.boardService.getSquare(element.dataset.square) : null;
    }

    // --- Clicks ---

    _onClick(event) {
        const square = this._squareOf(event);
        if (!square) return;
        event.stopPropagation();
        // The click a browser sends at the end of a drag
        if (this._deaf) {
            this._deaf = false;
            return;
        }
        this.chessboard.accessibilityService.follow(square);
        if (this.config.clickable) this.press(square);
    }

    /**
     * A square was pressed: picks its piece up, or puts down the one picked before
     * @param {Square} square
     * @returns {boolean} A move was played
     */
    press(square) {
        const board = this.chessboard;
        if (this.promotion) {
            this.promotion.cancel();
            return false;
        }
        const from = this.clicked;
        if (from === square) {
            board._clearVisualState();
            return false;
        }
        if (from) {
            if (board._isPremove(from)) {
                if (board._setPremove(from, square)) return false;
            } else if (this._askPromotion(from, square)) {
                return false;
            } else if (board._onMove(from, square)) {
                return true;
            }
            board._clearVisualState();
        }
        if (this.moveService.canMove(square) || board._isPremove(square)) {
            board.cancelPremove();
            this.clicked = square;
            board._select(square);
        }
        return false;
    }

    _onHover(event, over) {
        if (!this.config.hints || this.clicked || this._drag) return;
        // From the piece to its own square is not a way out
        if (event.relatedTarget?.nodeType === 1 && this._squareOf({ target: event.relatedTarget }) === this._squareOf(event)) return;
        const square = this._squareOf(event);
        if (!square) return;
        if (over) this.chessboard._hintMoves(square);
        else this.chessboard._clearHints();
    }

    // --- Drags ---

    _onMouseDown(event) {
        if (event.button === 2 && this.config.drawable) {
            this._startPen(event);
            return;
        }
        if (event.button) return;
        if (this.config.drawable) this.chessboard._clearDrawing();
        const square = this._squareOf(event);
        if (!event.target.classList?.contains('piece') || !square) return;
        // No selection of the page while the mouse moves
        event.preventDefault();
        if (!this._grab(square, event, SLIP.mouse)) return;
        const { _drag: drag } = this;
        this._track(document, 'mousemove', (e) => this._carry(drag, e));
        this._track(window, 'mouseup', (e) => this._letGo(drag, e));
    }

    /** A finger or a pen. The mouse has its own events, which pages also send by themselves */
    _onPointerDown(event) {
        this._deaf = false;
        if (event.pointerType === 'mouse' || !event.isPrimary) return;
        const square = this._squareOf(event);
        if (!square || !event.target.classList?.contains('piece') || !this._grab(square, event, SLIP.touch)) return;
        const { _drag: drag } = this;
        const mine = (handler) => (e) => e.pointerId === event.pointerId && handler(e);
        this._track(document, 'pointermove', mine((e) => this._carry(drag, e)));
        this._track(window, 'pointerup', mine((e) => this._letGo(drag, e)));
        this._track(window, 'pointercancel', mine(() => this._giveUp(drag)));
    }

    /** Listens for as long as this drag lasts */
    _track(target, type, handler) {
        target.addEventListener(type, handler);
        this._drag.stop.push(() => target.removeEventListener(type, handler));
    }

    _grab(square, { clientX, clientY }, slip) {
        if (!this.config.draggable || this._drag || this.promotion || !square.piece) return false;
        if (!this.moveService.canMove(square) && !this.chessboard._isPremove(square)) return false;
        this._drag = { square, piece: square.piece, x: clientX, y: clientY, slip, on: false, over: null, stop: [] };
        return true;
    }

    _carry(drag, { clientX, clientY }) {
        if (this._drag !== drag) return;
        const { square, piece } = drag;
        // The position changed under the hand
        if (!piece.element || square.piece !== piece) {
            this._giveUp(drag);
            return;
        }
        if (!drag.on) {
            if (Math.abs(clientX - drag.x) <= drag.slip && Math.abs(clientY - drag.y) <= drag.slip) return;
            if (!this._lift(drag)) return;
        }

        // From where the square is now: the page may have scrolled
        const home = square.element.getBoundingClientRect();
        drag.offset = { x: clientX - home.left - home.width / 2, y: clientY - home.top - home.height / 2 };
        piece.element.style.transform = `translate(${drag.offset.x}px, ${drag.offset.y}px)`;

        const board = this.boardService.element;
        const frame = board.getBoundingClientRect();
        const id = this.coordinateService.pixelToSquareID(clientX - frame.left, clientY - frame.top, board);
        const over = id ? this.boardService.getSquare(id) : null;
        this.config.onDragMove(square, over, piece);
        if (over !== drag.over) {
            drag.over?.dehighlight();
            over?.highlight();
            drag.over = over;
        }
    }

    /** The piece leaves its square, if the page agrees */
    _lift(drag) {
        const { square, piece } = drag;
        const board = this.chessboard;
        if (this.config.onDragStart(square, piece) === false) {
            this._stop(drag);
            board._clearVisualState();
            return false;
        }
        drag.on = true;
        board._clearVisualState();
        board.cancelPremove();
        board._select(square);
        piece.element.getAnimations?.().forEach((animation) => animation.cancel());
        piece.element.classList.add('dragging');
        return true;
    }

    _letGo(drag) {
        if (this._drag !== drag) return;
        const { square: from, over: to, piece } = drag;
        this._stop(drag);
        if (!drag.on) return;
        this._deafen();

        const board = this.chessboard;
        const settle = () => {
            if (!piece.element) return;
            piece.element.classList.remove('dragging');
            piece.element.style.transform = '';
        };
        const back = () => {
            settle();
            board._clearVisualState();
            board._onSnapback(from, piece, drag.offset);
        };

        const answer = this.config.onDrop(from, to, piece);
        if (from.piece !== piece) {
            // The page has already made something else of it
            settle();
            board._clearVisualState();
        } else if (!to && (this.config.dropOffBoard === 'trash' || answer === 'trash')) {
            settle();
            board._clearVisualState();
            board._onRemove(from);
        } else if (!to || to === from) {
            back();
        } else if (board._isPremove(from)) {
            settle();
            board._clearVisualState();
            if (!board._setPremove(from, to)) board._onSnapback(from, piece, drag.offset);
        } else if (this.moveService.requiresPromotion(new Move(from, to))) {
            settle();
            this._askPromotion(from, to, () => board._onSnapback(from, piece, { x: 0, y: 0 }));
        } else {
            settle();
            if (!board._onMove(from, to, null, true, true)) back();
        }
    }

    /** The drag ends with nothing done */
    _giveUp(drag) {
        if (this._drag !== drag) return;
        const { square, piece } = drag;
        this._stop(drag);
        if (!drag.on) return;
        this._deafen();
        if (piece.element) {
            piece.element.classList.remove('dragging');
            piece.element.style.transform = '';
        }
        this.chessboard._clearVisualState();
        if (square.piece === piece) this.chessboard._onSnapback(square, piece, drag.offset);
    }

    _stop(drag) {
        drag.stop.forEach((stop) => stop());
        drag.over?.dehighlight();
        this._drag = null;
    }

    /** The click that may follow a drag is not one. It comes at once, or not at all */
    _deafen() {
        this._deaf = true;
        setTimeout(() => { this._deaf = false; }, 0);
    }

    // --- Arrows, with the right button ---

    _startPen(event) {
        const from = this._squareOf(event);
        if (!from || this._pen) return;
        event.preventDefault();
        const { shapeService, boardService } = this.chessboard;
        const color = penColor(event);
        let to = from;
        const board = boardService.element;
        const follow = ({ clientX, clientY }) => {
            const frame = board.getBoundingClientRect();
            const id = this.coordinateService.pixelToSquareID(clientX - frame.left, clientY - frame.top, board);
            const over = id ? boardService.getSquare(id) : null;
            if (over === to) return;
            to = over;
            shapeService.draw(to ? { from: from.id, to: to.id, color } : undefined);
        };
        const stop = () => {
            document.removeEventListener('mousemove', follow);
            window.removeEventListener('mouseup', end);
            this._pen = null;
        };
        const end = () => {
            stop();
            shapeService.draw();
            if (!to) return;
            shapeService.toggle(to === from ? { from: from.id, color } : { from: from.id, to: to.id, color });
            this.config.onShapes(shapeService.get());
        };
        this._pen = { stop };
        document.addEventListener('mousemove', follow);
        window.addEventListener('mouseup', end);
        shapeService.draw({ from: from.id, color });
    }

    // --- Keys ---

    _onFocus(event) {
        const square = this._squareOf(event);
        if (square) this.chessboard.accessibilityService.moveTo(square);
    }

    _onKeyDown(event) {
        const { accessibilityService: access } = this.chessboard;
        const square = this._squareOf(event);
        if (!square || !access.at || event.defaultPrevented) return;

        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (event.repeat) return;
            this._pressByKey(square);
        } else if (event.key === 'Escape') {
            if (this.promotion) this.promotion.cancel();
            else if (this.clicked) this.chessboard._clearVisualState();
            else if (!this.chessboard.cancelPremove()) return;
            event.preventDefault();
        } else {
            const to = access.destination(event);
            if (!to) return;
            event.preventDefault();
            access.moveTo(to, true);
        }
    }

    _pressByKey(square) {
        const { accessibilityService: access } = this.chessboard;
        if (this.promotion) {
            const kind = this.promotion.choices[square.id];
            if (kind) this.promotion.choose(kind);
            else this.promotion.cancel();
            return;
        }
        const from = this.clicked;
        const played = this.press(square);
        if (from && from !== square && !played && !this.clicked && !this.promotion && !this.chessboard.getPremove()) {
            access.say(access.labels.illegal);
        } else if (this.clicked === square) {
            const targets = this.boardService.list().filter((one) => one.hasHint()).map(({ id }) => id);
            access.say(`${square.element.getAttribute('aria-label')}. ${access.labels.targets(targets)}`);
        } else if (this.promotion) {
            access.say(access.labels.promotion);
        }
    }

    // --- Promotion ---

    /**
     * Asks which piece a pawn becomes, if that is what this move does
     * @param {Square} from
     * @param {Square} to
     * @param {Function} [onCancel]
     * @returns {boolean} It was asked
     */
    _askPromotion(from, to, onCancel) {
        const move = new Move(from, to);
        if (!this.moveService.requiresPromotion(move)) return false;
        const board = this.chessboard;
        const close = () => {
            this.promotion = null;
            this.boardService.applyToAllSquares('removePromotion');
            this.boardService.applyToAllSquares('removeCover');
        };
        const cancel = () => {
            close();
            board._clearVisualState();
            onCancel?.();
        };
        const choose = (kind) => {
            close();
            if (!board._onMove(from, to, kind)) {
                board._clearVisualState();
                onCancel?.();
            }
        };
        const choices = this.moveService.setupPromotion(move, this.boardService.squares, choose, cancel);
        this.promotion = { from, to, choices, choose, cancel, close };
        board._clearHints();
        board.accessibilityService.refresh();
        return true;
    }

    /** The question makes no sense any more: the position is another */
    closePromotion() { this.promotion?.close(); }

    // --- The rest ---

    setClicked(square) { this.clicked = square; }

    getClicked() { return this.clicked; }

    removeListeners() {
        this._listeners.forEach((stop) => stop());
        this._listeners = [];
    }

    removeAllListeners() { this.removeListeners(); }

    destroy() {
        this.removeListeners();
        if (this._drag) this._stop(this._drag);
        this._pen?.stop();
        this.clicked = null;
        this.promotion = null;
    }
}
