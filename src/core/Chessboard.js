/**
 * The board: puts the services together and offers the methods
 * @module core/Chessboard
 * @since 2.0.0
 */

import ChessboardConfig from './ChessboardConfig.js';
import Move from '../components/Move.js';
import { AccessibilityService } from '../services/AccessibilityService.js';
import { BoardService } from '../services/BoardService.js';
import { CoordinateService } from '../services/CoordinateService.js';
import { EventService } from '../services/EventService.js';
import { MoveService } from '../services/MoveService.js';
import { PieceService } from '../services/PieceService.js';
import { PositionService } from '../services/PositionService.js';
import { ShapeService } from '../services/ShapeService.js';
import { ValidationService } from '../services/ValidationService.js';
import { ChessboardError, ConfigurationError } from '../errors/ChessboardError.js';
import { play, prefersStillness, travel } from '../utils/motion.js';

/**
 * A chess board on a page. The game of chess.js under it is the truth: every method changes that, and the page
 * is then brought to it
 * @class
 */
class Chessboard {
    /**
     * @param {Object} config - The options. `id` is the id of an element, or the element
     * @throws {ConfigurationError} If they are not valid
     */
    constructor(config) {
        this._undoneMoves = [];
        this._destroyed = false;
        this._pending = null;
        this._premove = null;
        try {
            if (!config || typeof config !== 'object') {
                throw new ConfigurationError('Configuration must be an object', 'config', config);
            }
            this.config = new ChessboardConfig(config);
            if (!this.config.id_div && !this.config.container) {
                throw new ConfigurationError('Configuration must include id_div', 'id_div', this.config.id_div);
            }
            this._initializeServices();
            this._initialize();
        } catch (error) {
            this._handleConstructorError(error);
        }
    }

    /**
     * Cleans up, and says what went wrong
     * @private
     */
    _handleConstructorError(error) {
        console.error('Chessboard initialization failed:', error);
        this._destroyed = true;
        try { this.boardService?.destroy(); } catch { /* it never got that far */ }
        this.accessibilityService?.destroy();
        this._cleanup();
        if (error instanceof ChessboardError) throw error;
        throw new ChessboardError('Failed to initialize chessboard', 'INITIALIZATION_ERROR', {
            originalError: error.message,
            stack: error.stack
        });
    }

    /** @private */
    _cleanup() {
        this.eventService?.removeListeners();
        clearTimeout(this._pending?.timer);
        this._pending = null;
        this.validationService = null;
        this.coordinateService = null;
        this.positionService = null;
        this.boardService = null;
        this.pieceService = null;
        this.moveService = null;
        this.eventService = null;
        this.shapeService = null;
        this.accessibilityService = null;
    }

    /** @private */
    _initializeServices() {
        this.validationService = new ValidationService();
        this.coordinateService = new CoordinateService(this.config);
        this.positionService = new PositionService(this.config);
        this.boardService = new BoardService(this.config);
        this.pieceService = new PieceService(this.config);
        this.moveService = new MoveService(this.config, this.positionService);
        this.shapeService = new ShapeService(this.boardService);
        this.accessibilityService = new AccessibilityService(this.config, this.boardService);
        this.eventService = new EventService(
            this.config,
            this.boardService,
            this.moveService,
            this.coordinateService,
            this
        );
        this.accessibilityService.picked = () => this.eventService?.getClicked();
        this.accessibilityService.promoting = () => this.eventService?.promotion;
    }

    /**
     * Builds the board from its options
     * @private
     */
    _initialize() {
        this.pieceService.destroy();
        this.eventService.destroy();
        this.accessibilityService.destroy();
        this.boardService.removeSquares();
        this._undoneMoves = [];
        this._premove = null;

        this.positionService.setGame(this.config.position);
        this.boardService.buildBoard();
        // Always from a8 to h1: with black at the bottom the "flipped" class turns them round
        this.boardService.buildSquares((row, col) => [8 - row, col + 1]);
        this._flipVisual(this.boardService.element, this.coordinateService.getOrientation() === 'b');
        this.accessibilityService.build();
        this.eventService.addListeners();
        this.shapeService.draw();

        const { appearanceStyle, appearanceTime } = this.config;
        this._updateBoardPieces(appearanceStyle !== 'instant' && appearanceTime > 0, true);
        this._notifiedFen ??= this.fen();
    }

    // -------------------
    // What a hand does
    // -------------------

    /**
     * Plays the move of a hand, if it can be played
     * @private
     * @param {Square} from
     * @param {Square} to
     * @param {string} [promotion]
     * @param {boolean} [animate=true]
     * @param {boolean} [dropped=false] - The piece is already on the square
     * @returns {boolean} It was played
     */
    _onMove(from, to, promotion = null, animate = true, dropped = false) {
        const move = new Move(from, to, promotion);
        const legal = move.check() && (!this.config.onlyLegalMoves || move.isLegal(this.positionService.getGame()));
        if (!legal || (!promotion && this.moveService.requiresPromotion(move))) return false;
        // The page has a say, and may have changed something while saying it
        if (!this.config.onMove(move) || this._destroyed) return false;

        this._clearVisualState();
        const gameMove = this.moveService.executeMove(move);
        this._undoneMoves = [];
        this._markMove(gameMove);
        this._draw({ animate, lead: gameMove, dropped, done: () => this.config.onMoveEnd(gameMove) });
        this._sayMove(gameMove);
        return true;
    }

    /**
     * A piece was picked up
     * @private
     */
    _select(square) {
        this.eventService.setClicked(square);
        square.select();
        this._hintMoves(square);
        this.accessibilityService.refresh();
    }

    /**
     * Shows where a piece can go
     * @private
     */
    _hintMoves(square) {
        this._clearHints();
        if (!this.config.onlyLegalMoves || !square.piece) return;
        const { color } = square.piece;
        const targets = this._isPremove(square)
            ? this.moveService.premoves(square)
            : this.moveService.canMove(square)
                ? this.moveService.getCachedLegalMoves(square).map(({ to }) => to)
                : [];
        targets.forEach((id) => {
            const target = this.boardService.getSquare(id);
            target.putHint(Boolean(target.piece) && target.piece.color !== color);
        });
    }

    /** @private */
    _clearHints() { this.boardService.applyToAllSquares('removeHint'); }

    /**
     * Takes away the selection, the hints and the highlights
     * @private
     */
    _clearVisualState() {
        this.eventService.setClicked(null);
        this.boardService.list().forEach((square) => {
            square.deselect();
            square.removeHint();
            square.dehighlight();
        });
        this.accessibilityService.refresh();
    }

    /**
     * A refused piece goes back
     * @private
     */
    _onSnapback(square, piece, offset = { x: 0, y: 0 }) {
        this.pieceService.snapback(piece, offset);
        this.config.onSnapbackEnd(square, piece);
    }

    /**
     * A piece was thrown off the board
     * @private
     */
    _onRemove(square) {
        this.positionService.getGame().remove(square.id);
        this._undoneMoves = [];
        this._updateBoardPieces(true);
    }

    /** Takes away what was drawn with the right button @private */
    _clearDrawing() {
        if (!this.shapeService.get().length) return;
        this.shapeService.set([]);
        this.config.onShapes([]);
    }

    // -------------------
    // A move in advance
    // -------------------

    /** A piece whose turn has not come, on a board that lets it be moved in advance @private */
    _isPremove(square) {
        const { premove, onlyLegalMoves, movableColors } = this.config;
        return Boolean(premove && onlyLegalMoves && square?.piece?.color === movableColors && this.turn() !== movableColors && !this.isGameOver());
    }

    /** @private */
    _setPremove(from, to) {
        if (!this.moveService.premoves(from).includes(to.id)) return false;
        this._clearVisualState();
        this._premove = { from: from.id, to: to.id };
        [from, to].forEach((square) => square.premoved());
        this.config.onPremove({ ...this._premove });
        return true;
    }

    /**
     * Its turn has come: it is played if it is legal, and forgotten if it is not. A pawn becomes a queen
     * @private
     */
    _playPremove() {
        const { _premove: move } = this;
        if (!move || this.turn() !== this.config.movableColors) return;
        this.cancelPremove();
        const [from, to] = [move.from, move.to].map((id) => this.boardService.getSquare(id));
        if (!from.piece || from.piece.color !== this.turn()) return;
        this._onMove(from, to, this.moveService.requiresPromotion(new Move(from, to)) ? 'q' : null);
    }

    /**
     * The move waiting for its turn
     * @returns {{ from: string, to: string }|null}
     */
    getPremove() { return this._premove && { ...this._premove }; }

    /**
     * Forgets the move waiting for its turn
     * @returns {boolean} There was one
     */
    cancelPremove() {
        if (!this._premove) return false;
        this._premove = null;
        this.boardService.applyToAllSquares('unpremoved');
        return true;
    }

    // -------------------
    // From the game to the page
    // -------------------

    /**
     * Marks the two squares of the last move
     * @private
     */
    _markMove(move = this.positionService.lastMove()) {
        this.boardService.applyToAllSquares('unmoved');
        if (!move || !this.config.moveHighlight) return;
        [move.from, move.to].forEach((id) => this.boardService.getSquare(id)?.moved());
    }

    /** @private */
    _markCheck() {
        this.boardService.applyToAllSquares('unchecked');
        if (!this.config.checkHighlight || !this.inCheck()) return;
        const turn = this.turn();
        this.boardService.list().find(({ piece }) => piece?.type === 'k' && piece.color === turn)?.checked();
    }

    /** @private */
    _sayMove(move) {
        if (!move?.san) return;
        const { accessibilityService: access } = this;
        const checkmate = move.san.endsWith('#');
        access.say(access.labels.move({
            move,
            checkmate,
            check: move.san.endsWith('+'),
            draw: !checkmate && this.isDraw()
        }));
    }

    /**
     * Calls onChange if the position is not the one it last heard of
     * @private
     */
    _notifyChange(fen) {
        if (fen === this._notifiedFen) return;
        this._notifiedFen = fen;
        this.config.onChange(fen);
    }

    /**
     * Brings the page to the position. An animated change waits for the end of the script that asked for it, so that
     * many in a row are seen as one
     * @private
     * @param {boolean} [animate=false]
     * @param {boolean} [together=false] - All the pieces at once, as for a new position
     * @param {{ from: string, to: string }} [lead] - The move that was played, when it was one
     */
    _updateBoardPieces(animate = false, together = false, lead = null) {
        if (this._destroyed) return;
        this.moveService.clearCache();
        if (!animate) {
            this._draw({ animate: false });
            return;
        }
        const { _pending: before } = this;
        clearTimeout(before?.timer);
        this._pending = {
            together: together || Boolean(before?.together),
            lead: before ? null : lead,
            timer: setTimeout(() => this._draw({ animate: true }), 0)
        };
    }

    /** Makes now the animated change that was waiting for the end of a script. @private */
    _catchUp() {
        if (this._pending) this._draw({ animate: true });
    }

    /** @private */
    _draw({ animate, lead = null, dropped = false, done = null }) {
        if (this._destroyed) return;
        const { _pending: pending } = this;
        clearTimeout(pending?.timer);
        this._pending = null;

        const game = this.positionService.getGame();
        const fen = game.fen();
        this.pieceService.draw({
            squares: this.boardService.list(),
            wanted: (id) => this.positionService.getGamePieceId(id),
            board: this.boardService.element,
            animate,
            together: Boolean(pending?.together),
            lead: lead || pending?.lead,
            dropped,
            done: () => {
                if (this._destroyed) return;
                done?.();
                if (!this._destroyed) this._notifyChange(fen);
                if (!this._destroyed) this._playPremove();
            }
        });
        if (this._destroyed) return;
        this._settle();
    }

    /**
     * After the pieces have changed: what was selected may have gone, and the rest is said again
     * @private
     */
    _settle() {
        this._markCheck();
        const { eventService: hand } = this;
        const { promotion } = hand;
        if (promotion && !this.moveService.requiresPromotion(new Move(promotion.from, promotion.to))) {
            hand.closePromotion();
            this._clearVisualState();
        }
        const picked = hand.getClicked();
        if (!hand.promotion) {
            if (!picked) this._clearHints();
            else if (this.moveService.canMove(picked) || this._isPremove(picked)) this._hintMoves(picked);
            else if (!hand.isDragging) this._clearVisualState();
        }
        this.boardService.list().forEach((square) => {
            const movable = this.config.draggable && (this.moveService.canMove(square) || this._isPremove(square));
            square.element.classList.toggle('movable', movable);
        });
        this.accessibilityService.refresh();
    }

    // -------------------
    // Methods
    // -------------------

    // --- POSITION & STATE ---
    /**
     * Get the current position as FEN
     * @returns {string}
     */
    getPosition() { return this.fen(); }
    /**
     * Set the board position (FEN or object)
     * @param {string|Object} position
     * @param {Object} [opts]
     * @param {boolean} [opts.animate=true]
     * @returns {boolean}
     */
    setPosition(position, opts = {}) {
        this.positionService.setGame(position);
        this._undoneMoves = [];
        this.cancelPremove();
        this._clearVisualState();
        this._markMove();
        this._updateBoardPieces(opts.animate !== false, true);
        return true;
    }
    /**
     * Reset the board to the starting position
     * @param {Object} [opts]
     * @param {boolean} [opts.animate=true]
     * @returns {boolean}
     */
    reset(opts = {}) {
        const animate = opts.animate !== undefined ? opts.animate : true;
        // Use the default starting position from config or fallback
        const startPosition = this.config && this.config.position ? this.config.position : 'start';
        // setPosition already calls _updateBoardPieces, don't call it twice
        return this.setPosition(startPosition, { animate });
    }
    /**
     * Clear the board
     * @param {Object} [opts]
     * @param {boolean} [opts.animate=true]
     * @returns {boolean}
     */
    clear(opts = {}) {
        this.positionService.getGame().clear();
        this._undoneMoves = [];
        this.cancelPremove();
        this._clearVisualState();
        this._markMove();
        this._updateBoardPieces(opts.animate !== false, true);
        return true;
    }

    // --- MOVE MANAGEMENT ---
    /**
     * Undo last move
     * @param {Object} [opts]
     * @param {boolean} [opts.animate=true]
     * @returns {boolean}
     */
    undoMove(opts = {}) {
        const undone = this.positionService.getGame().undo();
        if (!undone) return null;
        this._undoneMoves.push(undone);
        this.cancelPremove();
        this._markMove();
        this._updateBoardPieces(opts.animate !== false, false, { from: undone.to, to: undone.from });
        this.accessibilityService.say(this.accessibilityService.labels.undone);
        return undone;
    }
    /**
     * Redo last undone move
     * @param {Object} [opts]
     * @param {boolean} [opts.animate=true]
     * @returns {boolean}
     */
    redoMove(opts = {}) {
        const { from, to, promotion, san } = this._undoneMoves.pop() || {};
        if (!to) return false;
        // A piece put down from the hand comes from no square
        return this._play(from ? { from, to, ...(promotion && { promotion }) } : san, opts.animate !== false);
    }
    /**
     * Move a piece from one square to another
     * @param {string} moveStr - The squares, 'e2e4' or 'e7e8q', or the name of the move, 'Nf3' or 'N@f3'
     * @param {Object} [opts]
     * @param {boolean} [opts.animate=true]
     * @returns {Object|boolean} Move result or false if invalid
     */
    movePiece(moveStr, opts = {}) {
        const animate = opts.animate !== false;
        if (typeof moveStr !== 'string') return false;
        let wanted = moveStr;
        if (/^[a-h][1-8][a-h][1-8]/i.test(moveStr)) {
            const promotion = moveStr.length > 4 ? moveStr[4].toLowerCase() : undefined;
            wanted = { from: moveStr.slice(0, 2), to: moveStr.slice(2, 4), ...(promotion && { promotion }) };
        } else if (moveStr.length < 4 && !this.moves().some((san) => san.replace(/[+#]/g, '') === moveStr)) {
            return false;
        }

        const undone = this._undoneMoves;
        this._undoneMoves = [];
        try {
            return this._play(wanted, animate);
        } catch (error) {
            // Nothing was played, so what was taken back can still be played again
            this._undoneMoves = undone;
            throw error;
        }
    }

    /**
     * Plays a move from code
     * @private
     * @returns {Object} The move of chess.js. An illegal one throws
     */
    _play(moveObj, animate) {
        const move = this.positionService.getGame().move(moveObj);
        this._markMove(move);
        this._updateBoardPieces(animate, false, move);
        this._sayMove(move);
        return move;
    }

    /**
     * Get legal moves for a square
     * @param {string} square
     * @returns {Array}
     */
    getLegalMoves(square) { return this.legalMoves(square); }

    // --- PIECE MANAGEMENT ---
    /**
     * Get the piece at a square
     * @param {string} square
     * @returns {string|null}
     */
    getPiece(square) {
        // Use game state as source of truth
        // Returns piece in format 'wq' (color + type)
        if (!this.positionService || !this.positionService.getGame()) return null;
        const piece = this.positionService.getGame().get(square);
        if (!piece) return null;
        return (piece.color + piece.type).toLowerCase();
    }
    /**
     * Put a piece on a square
     * @param {string} piece
     * @param {string} square
     * @param {Object} [opts]
     * @param {boolean} [opts.animate=true]
     * @returns {boolean}
     */
    putPiece(piece, square, opts = {}) {
        const name = String(piece && typeof piece === 'object' ? `${piece.color}${piece.type}` : piece).toLowerCase();
        if (!this.validationService.isValidSquare(square)) throw new Error(`[putPiece] Invalid square: ${square}`);
        if (!this.validationService.isValidPiece(name)) throw new Error(`[putPiece] Invalid piece: ${name}`);
        const { type, color } = this.pieceService.convertPiece(name);
        if (!this.positionService.getGame().put({ type, color }, square)) {
            throw new Error(`[putPiece] The board cannot take a ${name} on ${square}`);
        }
        this._undoneMoves = [];
        this._updateBoardPieces(opts.animate !== false, true);
        return true;
    }
    /**
     * Remove a piece from a square
     * @param {string} square
     * @param {Object} [opts]
     * @param {boolean} [opts.animate=true]
     * @returns {boolean} True if there was a piece
     */
    removePiece(square, opts = {}) {
        const animate = opts.animate !== undefined ? opts.animate : true;
        if (!this.validationService.isValidSquare(square)) {
            throw new Error(`[removePiece] Invalid square: ${square}`);
        }
        if (!this.positionService || !this.positionService.getGame()) {
            return false;
        }
        const game = this.positionService.getGame();
        // Remove from game state first (source of truth)
        const removed = game.remove(square);
        this._undoneMoves = [];
        this._updateBoardPieces(animate, true);
        return Boolean(removed);
    }

    // --- BOARD CONTROL ---
    /**
     * Flip the board orientation
     * @param {Object} [opts]
     * @param {boolean} [opts.animate=true] - Enable animation (for 'animate' mode)
     * @param {string} [opts.mode] - Override flip mode ('visual', 'animate', 'none')
     */
    flipBoard(opts = {}) {
        const flipMode = opts.mode || this.config.flipMode || 'visual';

        this.coordinateService.flipOrientation();
        this._turn(flipMode, opts.animate !== false);
    }

    /**
     * Turns the drawing to the side of the orientation
     * @private
     */
    _turn(mode, animate) {
        if (mode === 'none') return;
        if (mode === 'animate') this._flipAnimate(animate);
        else this._flipVisual(this.boardService.element, this.coordinateService.getOrientation() === 'b');
        this.shapeService.draw();
    }

    /**
     * Visual flip using CSS flexbox (instant)
     * @private
     * @param {HTMLElement} boardElement - Board DOM element
     * @param {boolean} isFlipped - Whether board should be flipped
     */
    _flipVisual(boardElement, isFlipped) {
        boardElement?.classList.toggle('flipped', isFlipped);
    }

    /**
     * Animate flip using FLIP technique (First-Last-Invert-Play)
     * Same end state as visual mode (CSS flip), but pieces animate smoothly.
     * @private
     * @param {boolean} animate - Whether to animate the movement
     */
    _flipAnimate(animate) {
        const { element } = this.boardService;
        const turned = this.coordinateService.getOrientation() === 'b';
        if (element.classList.contains('flipped') === turned) return;
        this.pieceService.finish();
        this._flipVisual(element, turned);
        if (!animate || prefersStillness()) return;

        // Each piece starts from where it was: the same square, seen from the other side
        const side = element.offsetWidth / 8;
        const towards = turned ? 1 : -1;
        this.boardService.list().forEach(({ piece, row, col }) => {
            if (!piece) return;
            const [dx, dy] = [(2 * col - 9) * side * towards, (9 - 2 * row) * side * towards];
            play(piece.element, travel('slide', dx, dy), this.config.moveTime);
        });
    }

    /**
     * Set the flip mode at runtime
     * @param {'visual'|'animate'|'none'} mode - The flip mode to use
     */
    setFlipMode(mode) {
        const validModes = ['visual', 'animate', 'none'];
        if (!validModes.includes(mode)) {
            console.warn(`Invalid flip mode: ${mode}. Valid options: ${validModes.join(', ')}`);
            return;
        }
        this.config.flipMode = mode;
    }

    /**
     * Get the current flip mode
     * @returns {string} Current flip mode
     */
    getFlipMode() {
        return this.config.flipMode || 'visual';
    }

    // --- MOVEMENT CONFIGURATION ---

    /**
     * Set the movement style
     * @param {'slide'|'arc'|'hop'|'teleport'|'fade'} style - Movement style
     */
    setMoveStyle(style) {
        const validStyles = ['slide', 'arc', 'hop', 'teleport', 'fade'];
        if (!validStyles.includes(style)) {
            console.warn(`Invalid move style: ${style}. Valid: ${validStyles.join(', ')}`);
            return;
        }
        this.config.moveStyle = style;
    }

    /**
     * Get the current movement style
     * @returns {string} Current movement style
     */
    getMoveStyle() {
        return this.config.moveStyle || 'slide';
    }

    /**
     * Set the capture animation style
     * @param {'fade'|'shrink'|'instant'|'explode'} style - Capture style
     */
    setCaptureStyle(style) {
        const validStyles = ['fade', 'shrink', 'instant', 'explode'];
        if (!validStyles.includes(style)) {
            console.warn(`Invalid capture style: ${style}. Valid: ${validStyles.join(', ')}`);
            return;
        }
        this.config.captureStyle = style;
    }

    /**
     * Get the current capture style
     * @returns {string} Current capture style
     */
    getCaptureStyle() {
        return this.config.captureStyle || 'fade';
    }

    /**
     * Set the appearance animation style
     * @param {'fade'|'pulse'|'pop'|'drop'|'instant'} style - Appearance style
     */
    setAppearanceStyle(style) {
        const validStyles = ['fade', 'pulse', 'pop', 'drop', 'instant'];
        if (!validStyles.includes(style)) {
            console.warn(`Invalid appearance style: ${style}. Valid: ${validStyles.join(', ')}`);
            return;
        }
        this.config.appearanceStyle = style;
    }

    /**
     * Get the current appearance style
     * @returns {string} Current appearance style
     */
    getAppearanceStyle() {
        return this.config.appearanceStyle || 'fade';
    }

    /**
     * Set the landing effect
     * @param {'none'|'bounce'|'pulse'|'settle'} effect - Landing effect
     */
    setLandingEffect(effect) {
        const validEffects = ['none', 'bounce', 'pulse', 'settle'];
        if (!validEffects.includes(effect)) {
            console.warn(`Invalid landing effect: ${effect}. Valid: ${validEffects.join(', ')}`);
            return;
        }
        this.config.landingEffect = effect;
    }

    /**
     * Get the current landing effect
     * @returns {string} Current landing effect
     */
    getLandingEffect() {
        return this.config.landingEffect || 'none';
    }

    /**
     * Set the movement duration
     * @param {number|string} duration - Duration in ms or preset name ('instant', 'veryFast', 'fast', 'normal', 'slow', 'verySlow')
     */
    setMoveTime(duration) {
        const presets = { instant: 0, veryFast: 100, fast: 200, normal: 400, slow: 600, verySlow: 1000 };
        if (typeof duration === 'string' && presets[duration] !== undefined) {
            this.config.moveTime = presets[duration];
        } else if (typeof duration === 'number' && duration >= 0) {
            this.config.moveTime = duration;
        } else {
            console.warn(`Invalid move time: ${duration}`);
        }
    }

    /**
     * Get the current movement duration
     * @returns {number} Duration in ms
     */
    getMoveTime() {
        return this.config.moveTime;
    }

    /**
     * Set the easing function for movements
     * @param {string} easing - CSS easing function
     */
    setMoveEasing(easing) {
        const validEasings = ['ease', 'linear', 'ease-in', 'ease-out', 'ease-in-out'];
        if (!validEasings.includes(easing)) {
            console.warn(`Invalid easing: ${easing}. Valid: ${validEasings.join(', ')}`);
            return;
        }
        this.config.moveEasing = easing;
    }

    /**
     * Configure multiple movement settings at once
     * @param {Object} options - Movement configuration
     * @param {string} [options.style] - Movement style
     * @param {string} [options.captureStyle] - Capture animation style
     * @param {string} [options.landingEffect] - Landing effect
     * @param {number|string} [options.duration] - Movement duration
     * @param {string} [options.easing] - Easing function
     * @param {number} [options.arcHeight] - Arc height for arc/hop styles (0-1)
     */
    configureMovement(options) {
        if (options.style) this.setMoveStyle(options.style);
        if (options.captureStyle) this.setCaptureStyle(options.captureStyle);
        if (options.appearanceStyle) this.setAppearanceStyle(options.appearanceStyle);
        if (options.landingEffect) this.setLandingEffect(options.landingEffect);
        if (options.duration !== undefined) this.setMoveTime(options.duration);
        if (options.easing) this.setMoveEasing(options.easing);
        if (options.arcHeight !== undefined) {
            this.config.moveArcHeight = Math.max(0, Math.min(1, options.arcHeight));
        }
    }

    /**
     * Get all movement configuration
     * @returns {Object} Current movement configuration
     */
    getMovementConfig() {
        return {
            style: this.config.moveStyle || 'slide',
            captureStyle: this.config.captureStyle || 'fade',
            appearanceStyle: this.config.appearanceStyle || 'fade',
            landingEffect: this.config.landingEffect || 'none',
            duration: this.config.moveTime,
            easing: this.config.moveEasing || 'ease',
            arcHeight: this.config.moveArcHeight || 0.3
        };
    }

    /**
     * Set the board orientation
     * @param {'w'|'b'} color
     * @param {Object} [opts]
     * @param {boolean} [opts.animate=true] - Enable animation (for 'animate' mode)
     * @param {string} [opts.mode] - Override flip mode ('visual', 'animate', 'none')
     */
    setOrientation(color, opts = {}) {
        color = { white: 'w', black: 'b' }[color] || color;
        if (this.validationService.isValidOrientation(color)) {
            const currentOrientation = this.coordinateService.getOrientation();
            if (currentOrientation !== color) {
                this.coordinateService.setOrientation(color);

                this._turn(opts.mode || this.config.flipMode || 'visual', opts.animate !== false);
            }
        }
        return this.coordinateService.getOrientation();
    }
    /**
     * Get the current orientation
     * @returns {'w'|'b'}
     */
    getOrientation() { return this.orientation(); }
    /**
     * Resize the board
     * @param {number|string} size
     */
    resizeBoard(size) {
        if (size !== 'auto' && (typeof size !== 'number' || size < 50 || size > 3000)) {
            throw new Error(`[resizeBoard] Invalid size: ${size}`);
        }
        this.config.size = size;
        this.boardService.resize(size);
        return true;
    }

    // --- HIGHLIGHTING & UI ---
    /**
     * Highlight a square, until the next move or selection
     * @param {string} square
     */
    highlight(square) {
        this.boardService.getSquare(square)?.highlight();
    }
    /**
     * Remove highlight from a square
     * @param {string} square
     */
    dehighlight(square) {
        this.boardService.getSquare(square)?.dehighlight();
    }

    /**
     * The arrows and circles over the board
     * @param {{ from: string, to?: string, color?: string }[]} [shapes] - Takes the place of the ones there are. A circle has no `to`
     * @returns {{ from: string, to?: string, color: string }[]} The ones there are
     */
    shapes(shapes) {
        if (shapes !== undefined) this.shapeService.set(shapes);
        return this.shapeService.get();
    }

    // --- GAME INFO ---
    /**
     * Get FEN string
     * @returns {string}
     */
    fen() {
        // Avoid recursion: call the underlying game object's fen()
        const game = this.positionService.getGame();
        if (!game || typeof game.fen !== 'function') return '';
        return game.fen();
    }
    /**
     * Get current turn
     * @returns {'w'|'b'}
     */
    turn() { return this.positionService.getGame().turn(); }
    /**
     * Is it checkmate?
     * @returns {boolean}
     */
    isCheckmate() {
        const game = this.positionService.getGame();
        if (!game) return false;
        return game.isCheckmate ? game.isCheckmate() : false;
    }
    /**
     * Is it draw?
     * @returns {boolean}
     */
    isDraw() {
        const game = this.positionService.getGame();
        if (!game) return false;
        return game.isDraw ? game.isDraw() : false;
    }
    /**
     * Get move history
     * @returns {Array}
     */
    getHistory() {
        const game = this.positionService.getGame();
        if (!game) return [];
        return game.history ? game.history() : [];
    }

    // --- LIFECYCLE ---
    /**
     * Destroy the board and cleanup
     */
    destroy() {
        if (this._destroyed) return;
        this._destroyed = true;
        this.eventService.destroy();
        this.pieceService.destroy();
        this.moveService.destroy();
        this.shapeService.destroy();
        this.accessibilityService.destroy();
        this.boardService.destroy();
        this.positionService.destroy();
        this.validationService.destroy();
        this.config.destroy();
        this._cleanup();
    }
    /**
     * Rebuild the board
     */
    rebuild() { this._initialize(); }

    // --- ALIASES/DEPRECATED ---
    /**
     * Alias for move (deprecated)
     */
    move(move, animate = true) {
        return this.movePiece(move, { animate });
    }
    /**
     * Alias for clear (deprecated)
     */
    clearBoard(animate = true) {
        return this.clear({ animate });
    }
    /**
     * Alias for reset (deprecated)
     */
    start(animate = true) {
        return this.reset({ animate });
    }

    /**
     * Alias for flipBoard (for backward compatibility)
     */
    flip(opts = {}) {
        return this.flipBoard(opts);
    }

    /**
     * Gets or sets the current position
     * @param {string|Object} [position] - Position to set (FEN or object). If omitted, returns current position.
     * @param {boolean} [animate=true] - Whether to animate when setting
     * @returns {Object} Current position object (when getting)
     */
    position(position, animate = true) {
        if (position === undefined) {
            return this.positionService.getPosition();
        }
        this.load(position, {}, animate); // load() already handles isPositionLoad=true
    }

    /**
     * Undoes the last move
     * @param {boolean} [animate=true] - Whether to animate
     * @returns {boolean} True if undo was successful
     */
    undo(animate = true) { return this.undoMove({ animate }); }

    /**
     * Redoes the last undone move
     * @param {boolean} [animate=true] - Whether to animate
     * @returns {Object|boolean} The move, or false when there is none
     */
    redo(animate = true) { return this.redoMove({ animate }); }

    /**
     * Gets the game history
     * @returns {Array} Array of moves
     */
    history() {
        return this.positionService.getGame().history();
    }

    /**
     * Gets the current game state
     * @returns {Object} Game state object
     */
    game() {
        return this.positionService.getGame();
    }

    /**
     * Gets or sets the orientation
     * @param {string} [orientation] - New orientation
     * @returns {string} Current orientation
     */
    orientation(orientation) {
        if (orientation === undefined) {
            return this.coordinateService.getOrientation();
        }

        if (this.validationService.isValidOrientation(orientation)) {
            this.setOrientation(orientation);
        }

        return this.coordinateService.getOrientation();
    }

    /**
     * Gets or sets the size
     * @param {number|string} [size] - New size
     * @returns {number|string} Current size
     */
    size(size) {
        if (size === undefined) {
            return this.config.size;
        }

        if (this.validationService.isValidSize(size)) {
            this.config.size = size;
            this.resize(size);
        }

        return this.config.size;
    }

    /**
     * Gets legal moves for a square
     * @param {string} square - Square to get moves for
     * @returns {Array} Array of legal moves
     */
    legalMoves(square) {
        const squareObj = this.boardService.getSquare(square);
        if (!squareObj) return [];

        return this.moveService.getCachedLegalMoves(squareObj);
    }

    /**
     * Checks if a move is legal
     * @param {string|Object} move - Move to check
     * @returns {boolean} True if move is legal
     */
    isLegal(move) {
        const moveObj = typeof move === 'string' ? this.moveService.parseMove(move) : move;
        if (!moveObj) return false;

        const fromSquare = this.boardService.getSquare(moveObj.from);
        const toSquare = this.boardService.getSquare(moveObj.to);

        if (!fromSquare || !toSquare) return false;

        const moveInstance = new Move(fromSquare, toSquare, moveObj.promotion);
        return moveInstance.isLegal(this.positionService.getGame());
    }

    /**
     * Checks if the game is over
     * @returns {boolean} True if game is over
     */
    isGameOver() {
        return this.positionService.getGame().isGameOver();
    }

    /**
     * Checks if the current player is in check
     * @returns {boolean} True if in check
     */
    inCheck() {
        return this.positionService.getGame().inCheck();
    }

    /**
     * Checks if the current player is in checkmate
     * @returns {boolean} True if in checkmate
     */
    inCheckmate() {
        return this.positionService.getGame().isCheckmate();
    }

    /**
     * Checks if the game is in stalemate
     * @returns {boolean} True if in stalemate
     */
    inStalemate() {
        return this.positionService.getGame().isStalemate();
    }

    /**
     * Checks if the game is drawn
     * @returns {boolean} True if drawn
     */
    inDraw() {
        return this.positionService.getGame().isDraw();
    }

    /**
     * Checks if position is threefold repetition
     * @returns {boolean} True if threefold repetition
     */
    inThreefoldRepetition() {
        return this.positionService.getGame().isThreefoldRepetition();
    }

    /**
     * Gets the PGN representation of the game
     * @returns {string} PGN string
     */
    pgn() {
        return this.positionService.getGame().pgn();
    }

    /**
     * Loads a PGN string
     * @param {string} pgn - PGN string to load
     * @param {Object|boolean} [options] - chess.js options, and animate. A boolean stands for animate
     * @returns {boolean} True. A PGN that cannot be read throws
     */
    loadPgn(pgn, options = {}) {
        const { animate = true, ...pgnOptions } = typeof options === 'boolean' ? { animate: options } : options;
        this.positionService.getGame().loadPgn(pgn, pgnOptions);
        this._undoneMoves = [];
        this.cancelPremove();
        this._clearVisualState();
        this._markMove();
        this._updateBoardPieces(animate, true);
        return true;
    }

    /**
     * Gets configuration options
     * @returns {Object} Configuration object
     */
    getConfig() {
        return this.config.toObject();
    }

    /**
     * Updates configuration options
     * @param {Object} newConfig - New configuration options
     */
    setConfig(newConfig) {
        const { orientation, ...rest } = newConfig;
        this.config.update(rest);

        if (rest.size !== undefined) {
            this.resizeBoard(rest.size);
        }
        if (orientation !== undefined) {
            this.setOrientation(orientation);
        }
        this.boardService.paint();
        if (rest.position !== undefined) {
            this.setPosition(rest.position);
        }
        if (rest.piecesPath !== undefined) {
            // The pieces on the board still show the old drawings
            this.pieceService.finish();
            this.boardService.applyToAllSquares('forceRemoveAllPieces');
            this._updateBoardPieces(false, true);
        }
        if (!this.config.premove || rest.movableColors !== undefined) {
            this.cancelPremove();
        }
        // What was selected may no longer be there to move
        this._markMove();
        this.accessibilityService.build();
        this._settle();
    }

    /**
     * Gets or sets the animation style
     * @param {string} [style] - New animation style ('sequential' or 'simultaneous')
     * @returns {string} Current animation style
     */
    animationStyle(style) {
        if (style === undefined) {
            return this.config.animationStyle;
        }

        if (this.validationService.isValidAnimationStyle(style)) {
            this.config.animationStyle = style;
        }

        return this.config.animationStyle;
    }

    /**
     * Gets or sets the simultaneous animation delay
     * @param {number} [delay] - New delay in milliseconds
     * @returns {number} Current delay
     */
    simultaneousAnimationDelay(delay) {
        if (delay === undefined) {
            return this.config.simultaneousAnimationDelay;
        }

        if (typeof delay === 'number' && delay >= 0) {
            this.config.simultaneousAnimationDelay = delay;
        }

        return this.config.simultaneousAnimationDelay;
    }

    // --- Shorter and older names ---

    insert(square, piece) { return this.putPiece(piece, square); }
    get(square) { return this.getPiece(square); }
    // Note: position() is defined above at line ~1684 with getter/setter functionality
    build() { return this._initialize(); }
    resize(value) { return this.resizeBoard(value); }
    piece(square) { return this.getPiece(square); }
    ascii() { return this.positionService.getGame().ascii(); }
    board() { return this.positionService.getGame().board(); }
    getCastlingRights(color) { return this.positionService.getGame().getCastlingRights(color); }
    getComment() { return this.positionService.getGame().getComment(); }
    getComments() { return this.positionService.getGame().getComments(); }
    lastMove() { return this.positionService.lastMove(); }
    moveNumber() { return this.positionService.getGame().moveNumber(); }
    moves(options = {}) { return this.positionService.getGame().moves(options); }
    squareColor(squareId) { return this.boardService.getSquare(squareId).isWhite() ? 'light' : 'dark'; }
    isDrawByFiftyMoves() { return this.positionService.getGame().isDrawByFiftyMoves(); }
    isInsufficientMaterial() { return this.positionService.getGame().isInsufficientMaterial(); }
    isStalemate() { return this.positionService.getGame().isStalemate(); }
    isThreefoldRepetition() { return this.positionService.getGame().isThreefoldRepetition(); }
    load(fen, options = {}, animation = true) { return this.setPosition(fen, { ...options, animate: animation }); }
    /** Like putPiece(), but answers false where that throws */
    put(piece, square, animation = true) {
        try {
            return this.putPiece(piece, square, { animate: animation });
        } catch (error) {
            console.error(error.message);
            return false;
        }
    }
    remove(squareId, animation = true) { return this.removePiece(squareId, { animate: animation }); }
    removeComment() { return this.positionService.getGame().removeComment(); }
    removeComments() { return this.positionService.getGame().removeComments(); }
    removeHeader(field) { return this.positionService.getGame().removeHeader(field); }
    setCastlingRights(color, rights) { return this.positionService.getGame().setCastlingRights(color, rights); }
    setComment(comment) { return this.positionService.getGame().setComment(comment); }
    setHeader(key, value) { return this.positionService.getGame().setHeader(key, value); }
    validateFen(fen) { return this.positionService.whyNot(fen); }

    highlightSquare(square) { return this.highlight(square); }
    dehighlightSquare(square) { return this.dehighlight(square); }
    forceSync() { this._updateBoardPieces(true, true); }
}

export { Chessboard };
export default Chessboard;
