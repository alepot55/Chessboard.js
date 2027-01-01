/**
 * The pieces on the page: their pictures, and the way from one position to the next
 * @module services/PieceService
 * @since 2.0.0
 */

import Piece from '../components/Piece.js';
import { PieceError, ValidationError } from '../errors/ChessboardError.js';
import { ERROR_MESSAGES } from '../errors/messages.js';
import { PIECE_TYPES, PIECE_COLORS } from '../constants/positions.js';
import { APPEAR, LAND, LEAVE, play, prefersStillness, travel } from '../utils/motion.js';

/** One piece at a time, in "sequential" */
const steps = (config) => (config.animationStyle === 'sequential' ? config.moveTime : config.simultaneousAnimationDelay);

export class PieceService {
    /**
     * @param {ChessboardConfig} config - Board configuration
     */
    constructor(config) {
        this.config = config;
        this._running = null;
        this._landing = [];
    }

    /**
     * The address of the picture of a piece
     * @param {string} piece - Type and colour: "qw"
     * @returns {string}
     * @throws {ValidationError} When piecesPath is of no use
     */
    getPiecePath(piece) {
        const { piecesPath } = this.config;
        if (typeof piecesPath === 'string') return `${piecesPath}/${piece}.svg`;
        if (typeof piecesPath === 'function') return piecesPath(piece);
        if (piecesPath && typeof piecesPath === 'object') return piecesPath[piece];
        throw new ValidationError(ERROR_MESSAGES.invalid_piecesPath, 'piecesPath', piecesPath);
    }

    /**
     * Makes a piece from its name
     * @param {string|Piece} piece - "qw" or "wq"
     * @returns {Piece}
     * @throws {PieceError} When it is not the name of a piece
     */
    convertPiece(piece) {
        if (piece instanceof Piece) return piece;
        if (typeof piece === 'string' && piece.length === 2) {
            const [a, b] = piece.toLowerCase();
            // "bb" is a bishop either way
            const [type, color] = PIECE_TYPES.includes(a) && PIECE_COLORS.includes(b) ? [a, b] : [b, a];
            if (PIECE_TYPES.includes(type) && PIECE_COLORS.includes(color)) {
                return new Piece(color, type, this.getPiecePath(type + color));
            }
        }
        throw new PieceError(ERROR_MESSAGES.invalid_piece + piece, piece);
    }

    /**
     * What has to change for the squares to show a position
     * @private
     * @param {Square[]} squares
     * @param {function(string): string|null} wanted - The piece a square must have, as "wq"
     * @param {{ from: string, to: string }} [lead] - The move that was played, when it was one
     */
    _changes(squares, wanted, lead) {
        const here = [];
        const missing = [];
        for (const square of squares) {
            const has = square.piece ? square.piece.color + square.piece.type : null;
            const want = wanted(square.id);
            if (has === want) continue;
            if (has) here.push({ square, key: has });
            if (want) missing.push({ square, key: want });
        }

        const moves = [];
        const take = (from, to) => {
            here.splice(here.indexOf(from), 1);
            missing.splice(missing.indexOf(to), 1);
            moves.push({ from: from.square, to: to.square, piece: from.square.piece, key: to.key });
        };

        if (lead) {
            const from = here.find(({ square }) => square.id === lead.from);
            const to = missing.find(({ square }) => square.id === lead.to);
            // A pawn that becomes something else is still the piece that moves
            if (from && to && from.key[0] === to.key[0]) take(from, to);
        }

        // The nearest piece of the same kind is the one that went there
        const pairs = [];
        for (const from of here) {
            for (const to of missing) {
                if (from.key !== to.key) continue;
                const distance = Math.abs(from.square.row - to.square.row) + Math.abs(from.square.col - to.square.col);
                pairs.push({ from, to, distance });
            }
        }
        pairs.sort((a, b) => a.distance - b.distance);
        for (const { from, to } of pairs) {
            if (here.includes(from) && missing.includes(to)) take(from, to);
        }

        return { moves, removals: here.map(({ square }) => square), additions: missing };
    }

    /**
     * Brings the squares to a position. When this returns every piece is on its square: only the movement is still to be seen
     * @param {Object} drawing
     * @param {Square[]} drawing.squares
     * @param {function(string): string|null} drawing.wanted - The piece a square must have, as "wq"
     * @param {HTMLElement} drawing.board
     * @param {boolean} [drawing.animate]
     * @param {boolean} [drawing.together] - All at once, not one after the other
     * @param {{ from: string, to: string }} [drawing.lead] - The move that was played, when it was one
     * @param {boolean} [drawing.dropped] - The piece of that move is already there: a hand carried it
     * @param {function(): void} [drawing.done]
     */
    draw({ squares, wanted, board, animate = true, together = false, lead = null, dropped = false, done = null }) {
        // What is still moving gets there now. This may play another move, so it comes before looking at the squares
        this.finish();

        const { config } = this;
        const { moves, removals, additions } = this._changes(squares, wanted, lead);
        const moving = animate && !prefersStillness();
        const animations = [];
        const leaving = [];
        const travellers = [];
        let index = 0;
        let end = 0;
        const run = (element, motion, duration, delay, fill) => {
            if (duration <= 0) return;
            end = Math.max(end, delay + duration);
            const animation = play(element, motion, duration, delay, fill);
            if (animation) animations.push(animation);
        };
        const delay = () => (together ? 0 : index++ * steps(config));

        const moveTime = moving && config.moveStyle !== 'teleport' ? config.moveTime : 0;
        const side = moveTime && moves.length ? board.offsetWidth / 8 : 0;
        const turned = board.classList.contains('flipped') ? -1 : 1;

        moves.forEach(({ from }) => from.removePiece(true));

        // The captured piece goes while the other arrives
        const captureTime = moving && config.captureStyle !== 'instant' ? config.captureTime : 0;
        for (const square of removals) {
            const { piece } = square;
            square.piece = null;
            const wait = lead ? 0 : delay();
            if (!captureTime) {
                piece.destroy();
                continue;
            }
            // No longer a piece of the position, for who counts them on the page
            piece.element.className = 'leaving';
            leaving.push(piece);
            run(piece.element, LEAVE[config.captureStyle], captureTime, wait, 'both');
        }

        for (const { from, to, piece, key } of moves) {
            const instant = dropped && lead && from.id === lead.from;
            const time = instant ? 0 : moveTime;
            const wait = instant ? 0 : delay();
            const motion = side && time
                ? travel(config.moveStyle, (from.col - to.col) * side * turned, (to.row - from.row) * side * turned, {
                    easing: config.moveEasing,
                    arcHeight: config.moveArcHeight
                })
                : null;

            if (piece.color + piece.type === key) {
                to.putPiece(piece);
                piece.element.classList.add('moving');
                run(piece.element, motion, time, wait);
                travellers.push(piece);
                continue;
            }
            // A promotion: the pawn gets there, and the new piece takes its place
            const promoted = this.convertPiece(key);
            to.putPiece(promoted);
            if (time) {
                piece.element.className = 'leaving moving';
                to.element.appendChild(piece.element);
                leaving.push(piece);
                run(piece.element, motion, time, wait);
                run(promoted.element, APPEAR.pulse, 300, wait + time);
            } else {
                piece.destroy();
                if (moving) run(promoted.element, APPEAR.pulse, config.moveTime && 300, 0);
            }
        }

        const appearanceTime = moving && config.appearanceStyle !== 'instant' ? config.appearanceTime : 0;
        for (const { square, key } of additions) {
            const piece = this.convertPiece(key);
            square.putPiece(piece);
            run(piece.element, APPEAR[config.appearanceStyle], appearanceTime, delay());
        }

        this._running = { animations, leaving, travellers, done, timer: null, land: moving && moveTime > 0 };
        if (end > 0) {
            this._running.timer = setTimeout(() => this.finish(true), end);
        } else {
            this.finish();
        }
    }

    /**
     * Ends the movement under way, wherever it is
     * @param {boolean} [arrived=false] - It had its time: the pieces can land
     */
    finish(arrived = false) {
        const running = this._running;
        if (!running) return;
        this._running = null;
        clearTimeout(running.timer);
        running.animations.forEach((animation) => animation.cancel());
        running.leaving.forEach((piece) => piece.destroy());
        running.travellers.forEach((piece) => {
            piece.element?.classList.remove('moving');
            if (arrived && running.land && piece.element) {
                play(piece.element, LAND[this.config.landingEffect], this.config.landingDuration);
            }
        });
        running.done?.();
    }

    /** @returns {boolean} Something is still moving */
    isRunning() { return this._running !== null; }

    /**
     * Sends a piece that was carried away back to its square
     * @param {Piece} piece
     * @param {{ x: number, y: number }} offset - How far it is, in pixels
     */
    snapback(piece, { x, y }) {
        if (!piece.element || prefersStillness() || !this.config.snapbackAnimation) return;
        const { element } = piece;
        element.classList.add('moving');
        const animation = play(element, travel('slide', x, y, { easing: this.config.snapbackEasing || 'ease' }), this.config.snapbackTime);
        const rest = () => element.classList.remove('moving');
        if (animation) animation.onfinish = animation.oncancel = rest;
        else rest();
    }

    /**
     * Forgets the movement under way, and calls nobody
     */
    destroy() {
        if (this._running) this._running.done = null;
        this.finish();
    }
}
