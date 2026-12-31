/**
 * Service for managing chess positions and FEN conversion
 * @module services/PositionService
 * @since 2.0.0
 */

import { Chess, validateFen } from '../utils/chess.js';
import { STANDARD_POSITIONS, DEFAULT_STARTING_POSITION, BOARD_LETTERS } from '../constants/positions.js';
import { ValidationError } from '../errors/ChessboardError.js';
import { ERROR_MESSAGES } from '../errors/messages.js';

/**
 * Service responsible for position management and FEN operations
 * @class
 */
export class PositionService {
    /**
     * Creates a new PositionService instance
     * @param {ChessboardConfig} config - Board configuration
     */
    constructor(config) {
        this.config = config;
        this.game = null;
    }

    /**
     * Converts various position formats to FEN string
     * @param {string|Object} position - Position in various formats
     * @returns {string} FEN string representation
     * @throws {ValidationError} When position format is invalid
     */
    convertFen(position) {
        if (typeof position === 'string') {
            return this._convertStringPosition(position);
        } else if (typeof position === 'object' && position !== null) {
            return this._convertObjectPosition(position);
        } else {
            throw new ValidationError(ERROR_MESSAGES.invalid_position + position, 'position', position);
        }
    }

    /**
     * Converts string position to FEN
     * @private
     * @param {string} position - String position
     * @returns {string} FEN string
     */
    _convertStringPosition(position) {
        if (position === 'start') {
            return this.config?.rules?.start || DEFAULT_STARTING_POSITION;
        }
        
        if (STANDARD_POSITIONS[position]) {
            return STANDARD_POSITIONS[position];
        }

        if (/^\s*[prnbqk1-8]+(\/[prnbqk1-8]+){7}\s*$/i.test(position)) return this._convertPlacement(position.trim());

        // chess.js says what is wrong with it, if anything is
        return position;
    }

    /**
     * Only the first part of a FEN, which says where the pieces are: white moves, as for an object
     * @private
     */
    _convertPlacement(placement) {
        const pieces = {};
        const rows = placement.split('/').map((row) => row.replace(/\d/g, (empty) => '.'.repeat(empty)));
        if (rows.some((row) => row.length !== 8)) return placement;
        rows.forEach((row, i) => [...row].forEach((letter, col) => {
            if (letter === '.') return;
            const type = letter.toLowerCase();
            pieces[BOARD_LETTERS[col] + (8 - i)] = type + (letter === type ? 'b' : 'w');
        }));
        return this._convertObjectPosition(pieces);
    }

    /**
     * Converts object position to FEN
     * @private
     * @param {Object} position - Object with square->piece mapping
     * @returns {string} FEN string
     */
    _convertObjectPosition(position) {
        const parts = [];
        
        for (let row = 0; row < 8; row++) {
            const rowParts = [];
            let empty = 0;
            
            for (let col = 0; col < 8; col++) {
                const square = BOARD_LETTERS[col] + (8 - row); // a FEN starts from a8, whoever is at the bottom
                const piece = position[square];
                
                if (piece) {
                    if (empty > 0) {
                        rowParts.push(empty);
                        empty = 0;
                    }
                    // Convert piece notation: white pieces become uppercase, black remain lowercase
                    // Either order, as everywhere else: "wq" and "qw". A bishop is the only piece with the letter of a colour
                    const [type, color] = 'prnbqk'.includes(piece[0]) && 'wb'.includes(piece[1]) ? piece : [piece[1], piece[0]];
                    const fenPiece = color === 'w' ? type.toUpperCase() : type.toLowerCase();
                    rowParts.push(fenPiece);
                } else {
                    empty++;
                }
            }
            
            if (empty > 0) {
                rowParts.push(empty);
            }
            
            parts.push(rowParts.join(''));
        }
        
        // The right to castle needs a king and a rook that can still have never moved
        const stands = (piece, square) => [piece, piece[1] + piece[0]].includes(position[square]);
        const rights = [['K', 'w1', 'h1'], ['Q', 'w1', 'a1'], ['k', 'b8', 'h8'], ['q', 'b8', 'a8']]
            .filter(([, side, corner]) => stands(`k${side[0]}`, `e${side[1]}`) && stands(`r${side[0]}`, corner))
            .map(([letter]) => letter)
            .join('');

        return `${parts.join('/')} w ${rights || '-'} - 0 1`;
    }

    /**
     * Sets up the game with the given position
     * @param {string|Object} position - Position to set
     * @param {Object} [options] - Additional options for game setup
     */
    setGame(position, options = {}) {
        const fen = this.convertFen(position);
        
        if (this.game) {
            this.game.load(fen, options);
        } else {
            this.game = new (this.config?.rules || Chess)(fen);
        }
    }

    /**
     * Gets the current game instance
     * @returns {Chess} Current chess.js game instance
     */
    getGame() {
        return this.game;
    }

    /**
     * The last move of the game, without going through the ones before
     * @returns {{ from: string, to: string }|null}
     */
    lastMove() {
        const move = this.game?._history[this.game._history.length - 1]?.move;
        const name = (square) => BOARD_LETTERS[square & 15] + (8 - (square >> 4));
        // A piece put down from the hand comes from no square: it is where it arrived
        return move ? { from: name(move.drop ? move.to : move.from), to: name(move.to) } : null;
    }

    /**
     * Validates a FEN string
     * @param {string} fen - FEN string to validate
     * @returns {boolean} True if valid, false otherwise
     */
    validateFen(fen) {
        return this.whyNot(fen).ok;
    }

    /**
     * What the rules of this board say of a FEN
     * @param {string} fen
     * @returns {{ ok: boolean, error?: string }}
     */
    whyNot(fen) {
        const { rules } = this.config || {};
        if (!rules) return validateFen(fen);
        try {
            new rules(fen);
            return { ok: true };
        } catch (error) {
            return { ok: false, error: error.message };
        }
    }

    /**
     * Gets piece information for a specific square
     * @param {string} squareId - Square identifier
     * @returns {string|null} Piece ID or null if no piece
     */
    getGamePieceId(squareId) {
        if (!this.game) return null;
        const piece = this.game.get(squareId);
        return piece ? piece.color + piece.type : null;
    }

    /**
     * Checks if a specific piece is on a specific square
     * @param {string} piece - Piece ID to check
     * @param {string} square - Square to check
     * @returns {boolean} True if piece is on square
     */
    isPiece(piece, square) {
        return this.getGamePieceId(square) === piece;
    }

    /**
     * Changes the turn in a FEN string
     * @param {string} fen - Original FEN string
     * @param {string} color - New turn color ('w' or 'b')
     * @returns {string} Modified FEN string
     */
    changeFenTurn(fen, color) {
        const parts = fen.split(' ');
        parts[1] = color;
        return parts.join(' ');
    }

    /**
     * Gets the current position as an object
     * @returns {Object} Position object with piece placements
     */
    getPosition() {
        const position = {};
        const game = this.getGame();
        
        // Convert chess.js board to position object
        const squares = ['a1', 'b1', 'c1', 'd1', 'e1', 'f1', 'g1', 'h1',
                        'a2', 'b2', 'c2', 'd2', 'e2', 'f2', 'g2', 'h2',
                        'a3', 'b3', 'c3', 'd3', 'e3', 'f3', 'g3', 'h3',
                        'a4', 'b4', 'c4', 'd4', 'e4', 'f4', 'g4', 'h4',
                        'a5', 'b5', 'c5', 'd5', 'e5', 'f5', 'g5', 'h5',
                        'a6', 'b6', 'c6', 'd6', 'e6', 'f6', 'g6', 'h6',
                        'a7', 'b7', 'c7', 'd7', 'e7', 'f7', 'g7', 'h7',
                        'a8', 'b8', 'c8', 'd8', 'e8', 'f8', 'g8', 'h8'];
        
        for (const square of squares) {
            const piece = game.get(square);
            if (piece) {
                position[square] = piece.type + piece.color;
            }
        }
        
        return position;
    }

    /**
     * Toggles the turn in a FEN string
     * @param {string} fen - Original FEN string
     * @returns {string} Modified FEN string
     */
    changeFenColor(fen) {
        const parts = fen.split(' ');
        parts[1] = parts[1] === 'w' ? 'b' : 'w';
        return parts.join(' ');
    }

    /**
     * Cleans up resources
     */
    destroy() {
        this.game = null;
    }
}
