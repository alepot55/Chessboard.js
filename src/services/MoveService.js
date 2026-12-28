/**
 * Service for managing chess moves and move validation
 * @module services/MoveService
 * @since 2.0.0
 */

import Move from '../components/Move.js';
import { MoveError, ValidationError } from '../errors/ChessboardError.js';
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
        
        // Add debouncing for promotion checks to prevent duplicates
        this._lastPromotionCheck = null;
        this._lastPromotionResult = null;
        this._promotionCheckTimeout = null;
        
        // Track recently processed moves to prevent duplicates
        this._recentMoves = new Set();
        this._recentMovesTimeout = null;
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
     * Checks if a move requires promotion
     * @param {Move} move - Move to check
     * @returns {boolean} True if promotion is required
     */
    requiresPromotion(move) {
        const moveKey = `${move.from.id}->${move.to.id}`;

        // Track recently processed moves - return cached result for duplicates
        const now = Date.now();
        if (this._recentMoves.has(moveKey) &&
            this._lastPromotionCheck === moveKey &&
            this._lastPromotionResult !== null) {
            return this._lastPromotionResult;
        }

        // Debounce identical promotion checks within 100ms
        if (this._lastPromotionCheck === moveKey &&
            this._lastPromotionResult !== null &&
            now - this._lastPromotionTime < 100) {
            return this._lastPromotionResult;
        }
        
        // Add to recent moves set
        this._recentMoves.add(moveKey);
        
        const result = this._doRequiresPromotion(move);
        
        // Cache the result
        this._lastPromotionCheck = moveKey;
        this._lastPromotionResult = result;
        this._lastPromotionTime = now;
        
        // Clear caches after delays
        if (this._promotionCheckTimeout) {
            clearTimeout(this._promotionCheckTimeout);
        }
        this._promotionCheckTimeout = setTimeout(() => {
            this._lastPromotionCheck = null;
            this._lastPromotionResult = null;
        }, 500);
        
        if (this._recentMovesTimeout) {
            clearTimeout(this._recentMovesTimeout);
        }
        this._recentMovesTimeout = setTimeout(() => {
            this._recentMoves.clear();
        }, 1000); // Clear recent moves after 1 second
        
        return result;
    }

    /**
     * Internal promotion check logic
     * @private
     * @param {Move} move - Move to check
     * @returns {boolean} True if promotion is required
     */
    _doRequiresPromotion(move) {
        if (!this.config.onlyLegalMoves) {
            return false;
        }

        const game = this.positionService.getGame();
        if (!game) {
            return false;
        }

        const piece = game.get(move.from.id);
        if (!piece || piece.type !== 'p') {
            return false;
        }

        const targetRank = move.to.row;
        if (targetRank !== 1 && targetRank !== 8) {
            return false;
        }

        // Validate pawn move
        if (!this._isPawnMoveValid(move.from, move.to, piece.color)) {
            return false;
        }

        // Check if it's a legal move
        const legalMoves = game.moves({ square: move.from.id, verbose: true });
        const matchingMove = legalMoves.find(m => m.to === move.to.id);

        if (!matchingMove) {
            return false;
        }

        // Promotion is required if move has promotion flag or reaches promotion rank
        return matchingMove.flags.includes('p') ||
               (piece.color === 'w' && targetRank === 8) ||
               (piece.color === 'b' && targetRank === 1);
    }

    /**
     * Validates if a pawn move is theoretically possible
     * @private
     * @param {Square} from - Source square
     * @param {Square} to - Target square
     * @param {string} color - Pawn color ('w' or 'b')
     * @returns {boolean} True if the move is valid for a pawn
     */
    _isPawnMoveValid(from, to, color) {
        const fromRank = from.row;
        const toRank = to.row;
        const fromFile = from.col;
        const toFile = to.col;

        const direction = color === 'w' ? 1 : -1;
        const rankDiff = toRank - fromRank;
        const fileDiff = Math.abs(toFile - fromFile);

        // Pawn can only move forward
        if (rankDiff * direction <= 0) {
            return false;
        }

        // Pawn can only move 1-2 ranks
        if (Math.abs(rankDiff) > 2) {
            return false;
        }

        // If moving 2 ranks, must be from starting position
        if (Math.abs(rankDiff) === 2) {
            const startingRank = color === 'w' ? 2 : 7;
            if (fromRank !== startingRank) {
                return false;
            }
        }

        // Pawn can only move to adjacent files or same file
        if (fileDiff > 1) {
            return false;
        }

        return true;
    }

    /**
     * Handles promotion UI setup
     * @param {Move} move - Move requiring promotion
     * @param {Object} squares - All board squares
     * @param {Function} onPromotionSelect - Callback when promotion piece is selected
     * @param {Function} onPromotionCancel - Callback when promotion is cancelled
     * @returns {boolean} True if promotion UI was set up
     */
    setupPromotion(move, squares, onPromotionSelect, onPromotionCancel) {
        if (!this.requiresPromotion(move)) return false;
        
        // Check if position service and game are available
        if (!this.positionService || !this.positionService.getGame()) {
            return false;
        }
        
        const game = this.positionService.getGame();
        const piece = game.get(move.from.id);
        const targetSquare = move.to;
        
        // Clear any existing promotion UI
        Object.values(squares).forEach(square => {
            square.removePromotion();
            square.removeCover();
        });
        
        // Always show promotion choices in a column
        this._showPromotionInColumn(targetSquare, piece, squares, onPromotionSelect, onPromotionCancel);
        
        return true;
    }
    
    /**
     * Shows promotion choices in a column
     * @private
     */
    _showPromotionInColumn(targetSquare, piece, squares, onPromotionSelect, onPromotionCancel) {
        // Set up promotion choices starting from border row
        PROMOTION_PIECES.forEach((pieceType, index) => {
            const choiceSquare = this._findPromotionSquare(targetSquare, index, squares);

            if (choiceSquare) {
                const pieceId = pieceType + piece.color;
                const piecePath = this._getPiecePathForPromotion(pieceId);

                choiceSquare.putPromotion(piecePath, () => {
                    onPromotionSelect(pieceType);
                });
            }
        });
        
        // Set up cover squares (for cancellation)
        Object.values(squares).forEach(square => {
            if (!square.hasPromotion()) {
                square.putCover(() => {
                    onPromotionCancel();
                });
            }
        });
        
        return true;
    }

    /**
     * Finds the appropriate square for a promotion piece
     * @private
     * @param {Square} targetSquare - Target square of the promotion move
     * @param {number} distance - Distance from target square
     * @param {Object} squares - All board squares
     * @returns {Square|null} Square for promotion piece or null
     */
    _findPromotionSquare(targetSquare, index, squares) {
        const col = targetSquare.col;
        const baseRow = targetSquare.row;

        // Calculate row based on index and promotion direction
        let row;
        if (baseRow === 8) {
            row = 8 - index;
        } else if (baseRow === 1) {
            row = 1 + index;
        } else {
            return null;
        }

        if (row < 1 || row > 8) {
            return null;
        }

        // Find square by row/col
        for (const square of Object.values(squares)) {
            if (square.col === col && square.row === row) {
                return square;
            }
        }

        return null;
    }

    /**
     * Gets piece path for promotion UI
     * @private
     * @param {string} pieceId - Piece identifier
     * @returns {string} Path to piece asset
     */
    _getPiecePathForPromotion(pieceId) {
        const { piecesPath } = this.config;
        
        if (typeof piecesPath === 'string') {
            return `${piecesPath}/${pieceId}.svg`;
        }
        
        return typeof piecesPath === 'function' ? piecesPath(pieceId) : piecesPath[pieceId];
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
