/**
 * Service for managing chess moves and move validation
 * @module services/MoveService
 * @since 2.0.0
 */

import Move from '../components/Move.js';
import { MoveError } from '../errors/ChessboardError.js';
import { ERROR_MESSAGES } from '../errors/messages.js';
import { PROMOTION_PIECES } from '../constants/positions.js';

/**
 * Service responsible for move management and validation
 * @class
 */
export class MoveService {
    /**
     * Creates a new MoveService instance
     * @param {ChessboardConfig} config - Board configuration
     * @param {PositionService} positionService - Position service instance
     */
    constructor(config, positionService) {
        this.config = config;
        this.positionService = positionService;
        this._movesCache = new Map();
        this._cacheTimeout = null;
    }

    /**
     * Checks if a piece on a square can move
     * @param {Square} square - Square to check
     * @returns {boolean} True if piece can move
     */
    canMove(square) {
        if (!square.piece) return false;
        
        const { movableColors, onlyLegalMoves } = this.config;
        
        if (movableColors === 'none') return false;
        if (movableColors === 'w' && square.piece.color === 'b') return false;
        if (movableColors === 'b' && square.piece.color === 'w') return false;
        
        if (!onlyLegalMoves) return true;
        
        // Check if position service and game are available
        if (!this.positionService || !this.positionService.getGame()) {
            return false;
        }
        
        const game = this.positionService.getGame();
        return square.piece.color === game.turn();
    }

    /**
     * Converts various move formats to a Move instance
     * @param {string|Move} move - Move in various formats
     * @param {Object} squares - All board squares
     * @returns {Move} Move instance
     * @throws {MoveError} When move format is invalid
     */
    convertMove(move, squares) {
        if (move instanceof Move) {
            return move;
        }
        
        if (typeof move === 'string' && move.length >= 4) {
            const fromId = move.slice(0, 2);
            const toId = move.slice(2, 4);
            const promotion = move.slice(4, 5) || null;
            
            if (!squares[fromId] || !squares[toId]) {
                throw new MoveError(ERROR_MESSAGES.invalid_move_format, fromId, toId);
            }
            
            return new Move(squares[fromId], squares[toId], promotion);
        }
        
        throw new MoveError(ERROR_MESSAGES.invalid_move_format, 'unknown', 'unknown');
    }

    /**
     * Checks if a move is legal
     * @param {Move} move - Move to check
     * @returns {boolean} True if move is legal
     */
    isLegalMove(move) {
        const legalMoves = this.getLegalMoves(move.from.id);
        
        return legalMoves.some(legalMove => 
            legalMove.to === move.to.id && 
            move.promotion === legalMove.promotion
        );
    }

    /**
     * Gets all legal moves for a square or the entire position
     * @param {string} [from] - Square to get moves from (optional)
     * @param {boolean} [verbose=true] - Whether to return verbose move objects
     * @returns {Array} Array of legal moves
     */
    getLegalMoves(from = null, verbose = true) {
        // Check if position service and game are available
        if (!this.positionService || !this.positionService.getGame()) {
            return [];
        }
        
        const game = this.positionService.getGame();
        
        if (!game) return [];
        
        const options = { verbose };
        if (from) {
            options.square = from;
        }
        
        return game.moves(options);
    }

    /**
     * Gets legal moves with caching for performance
     * @param {Square} square - Square to get moves from
     * @returns {Array} Array of legal moves
     */
    getCachedLegalMoves(square) {
        // Check if position service and game are available
        if (!this.positionService || !this.positionService.getGame()) {
            return [];
        }
        
        const game = this.positionService.getGame();
        if (!game) return [];
        
        const cacheKey = `${square.id}-${game.fen()}`;
        let moves = this._movesCache.get(cacheKey);
        
        if (!moves) {
            moves = game.moves({ square: square.id, verbose: true });
            this._movesCache.set(cacheKey, moves);
            
            // Clear cache after a short delay to prevent memory buildup
            if (this._cacheTimeout) {
                clearTimeout(this._cacheTimeout);
            }
            
            this._cacheTimeout = setTimeout(() => {
                this._movesCache.clear();
            }, 1000);
        }
        
        return moves;
    }

    /**
     * Executes a move on the game
     * @param {Move} move - Move to execute
     * @returns {Object|null} Move result from chess.js or null if invalid
     */
    executeMove(move) {
        // Check if position service and game are available
        if (!this.positionService || !this.positionService.getGame()) {
            return null;
        }
        
        const game = this.positionService.getGame();
        if (!game) return null;
        
        if (!this.config.onlyLegalMoves) {
            return this._placeFreely(game, move);
        }

        const moveOptions = {
            from: move.from.id,
            to: move.to.id
        };
        
        if (move.hasPromotion()) {
            moveOptions.promotion = move.promotion;
        }

        return game.move(moveOptions);
    }

    /**
     * Carries a piece to any square, whatever the rules say. The turn stays as it is
     * @private
     * @param {Chess} game - The chess.js game
     * @param {Move} move - Move to execute
     * @returns {Object} The move: like the one of chess.js, with no san
     */
    _placeFreely(game, move) {
        const from = move.from.id;
        const to = move.to.id;
        const captured = game.get(to);
        const { type, color } = game.remove(from);
        game.put({ type, color }, to);
        return { from, to, color, piece: type, ...(captured && { captured: captured.type }) };
    }

    /**
     * Checks if a move needs to know what a pawn becomes
     * @param {Move} move - Move to check
     * @returns {boolean} True if promotion is required
     */
    requiresPromotion(move) {
        if (!this.config.onlyLegalMoves || !move.from.piece || move.from.piece.type !== 'p') return false;
        if (move.to.row !== 1 && move.to.row !== 8) return false;
        return this.getCachedLegalMoves(move.from).some(({ to, promotion }) => to === move.to.id && promotion);
    }

    /**
     * Lays the pieces a pawn can become over the squares, and a cover over the others
     * @param {Move} move - Move requiring promotion
     * @param {Object} squares - All board squares
     * @param {Function} onSelect - Called with the type of the piece
     * @param {Function} onCancel - Called when another square is pressed
     * @returns {Object.<string, string>|false} Which piece is on which square
     */
    setupPromotion(move, squares, onSelect, onCancel) {
        if (!this.requiresPromotion(move)) return false;

        const { piecesPath } = this.config;
        const { color } = move.from.piece;
        const file = move.to.id[0];
        const choices = {};
        (this.config.rules?.promotions || PROMOTION_PIECES).forEach((kind, i) => {
            const id = file + (move.to.row === 8 ? 8 - i : 1 + i);
            const piece = kind + color;
            const path = typeof piecesPath === 'function' ? piecesPath(piece)
                : typeof piecesPath === 'string' ? `${piecesPath}/${piece}.svg` : piecesPath[piece];
            choices[id] = kind;
            squares[id].putPromotion(path, () => onSelect(kind));
        });
        Object.values(squares).forEach((square) => {
            if (!choices[square.id]) square.putCover(onCancel);
        });
        return choices;
    }

    /**
     * Where a piece could go if it were its turn and the others were out of the way. What it can really do is known
     * only when the other side has moved
     * @param {Square} square - Square of the piece
     * @returns {string[]}
     */
    premoves(square) {
        const { type, color } = square.piece;
        const forward = color === 'w' ? 1 : -1;
        const home = color === 'w' ? 1 : 8;
        const rights = type === 'k' && square.id === `e${home}` ? this.positionService.getGame().getCastlingRights(color) : {};
        const reaches = (row, col) => {
            const up = row - square.row;
            const right = col - square.col;
            const [far, near] = [Math.max(Math.abs(up), Math.abs(right)), Math.min(Math.abs(up), Math.abs(right))];
            const straight = near === 0;
            const slanted = near === far;
            switch (type) {
                case 'p':
                    return (up === forward && Math.abs(right) <= 1)
                        || (up === 2 * forward && right === 0 && square.row === home + forward);
                case 'n': return far === 2 && near === 1;
                case 'b': return slanted;
                case 'r': return straight;
                case 'q': return straight || slanted;
                default: return far === 1 || (up === 0 && ((right === 2 && rights.k) || (right === -2 && rights.q)));
            }
        };
        const found = [];
        for (let row = 1; row <= 8; row++) {
            for (let col = 1; col <= 8; col++) {
                if ((row !== square.row || col !== square.col) && reaches(row, col)) found.push('abcdefgh'[col - 1] + row);
            }
        }
        return found;
    }

    /**
     * Parses a move string into a move object
     * @param {string} moveString - Move string (e.g., 'e2e4', 'e7e8q')
     * @returns {Object|null} Move object or null if invalid
     */
    parseMove(moveString) {
        if (typeof moveString !== 'string' || moveString.length < 4 || moveString.length > 5) {
            return null;
        }
        
        const from = moveString.slice(0, 2);
        const to = moveString.slice(2, 4);
        const promotion = moveString.slice(4, 5);
        
        // Basic validation
        if (!/^[a-h][1-8]$/.test(from) || !/^[a-h][1-8]$/.test(to)) {
            return null;
        }
        
        if (promotion && !['q', 'r', 'b', 'n'].includes(promotion.toLowerCase())) {
            return null;
        }
        
        return {
            from: from,
            to: to,
            promotion: promotion || null
        };
    }

    /**
     * Checks if a move is a castle move
     * @param {Object} gameMove - Game move object from chess.js
     * @returns {boolean} True if move is castle
     */
    isCastle(gameMove) {
        return Boolean(gameMove?.isKingsideCastle?.() || gameMove?.isQueensideCastle?.());
    }

    /**
     * Gets the rook move for a castle move
     * @param {Object} gameMove - Game move object from chess.js
     * @returns {Object|null} Rook move object or null if not castle
     */
    getCastleRookMove(gameMove) {
        if (!this.isCastle(gameMove)) {
            return null;
        }
        
        const isKingSide = gameMove.isKingsideCastle();
        const isWhite = gameMove.color === 'w';
        
        if (isKingSide) {
            // King side castle
            if (isWhite) {
                return { from: 'h1', to: 'f1' };
            } else {
                return { from: 'h8', to: 'f8' };
            }
        } else {
            // Queen side castle
            if (isWhite) {
                return { from: 'a1', to: 'd1' };
            } else {
                return { from: 'a8', to: 'd8' };
            }
        }
    }

    /**
     * Checks if a move is en passant
     * @param {Object} gameMove - Game move object from chess.js
     * @returns {boolean} True if move is en passant
     */
    isEnPassant(gameMove) {
        return Boolean(gameMove?.isEnPassant?.());
    }

    /**
     * Gets the captured pawn square for en passant
     * @param {Object} gameMove - Game move object from chess.js
     * @returns {string|null} Square of captured pawn or null if not en passant
     */
    getEnPassantCapturedSquare(gameMove) {
        if (!this.isEnPassant(gameMove)) {
            return null;
        }
        
        const toSquare = gameMove.to;
        const rank = parseInt(toSquare[1]);
        const file = toSquare[0];
        
        // The captured pawn is on the same file but different rank
        if (gameMove.color === 'w') {
            // White captures black pawn one rank below
            return file + (rank - 1);
        } else {
            // Black captures white pawn one rank above
            return file + (rank + 1);
        }
    }

    /**
     * Clears the moves cache
     */
    clearCache() {
        this._movesCache.clear();
        if (this._cacheTimeout) {
            clearTimeout(this._cacheTimeout);
            this._cacheTimeout = null;
        }
    }

    /**
     * Cleans up resources
     */
    destroy() {
        this.clearCache();
        this.positionService = null;
    }
}
