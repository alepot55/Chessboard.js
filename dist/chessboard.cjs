'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

/**
 * Standard chess positions and FEN constants
 * @module constants/positions
 * @since 2.0.0
 */

/**
 * Standard chess positions used throughout the application
 * @type {Object.<string, string>}
 * @readonly
 */
const STANDARD_POSITIONS = {
    'start': 'start',
    'default': 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    'empty': '8/8/8/8/8/8/8/8 w - - 0 1'
};

/**
 * Default starting position FEN string
 * @type {string}
 * @readonly
 */
const DEFAULT_STARTING_POSITION = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

/**
 * Chess piece types
 * @type {string[]}
 * @readonly
 */
const PIECE_TYPES = ['p', 'r', 'n', 'b', 'q', 'k'];

/**
 * Chess piece colors
 * @type {string[]}
 * @readonly
 */
const PIECE_COLORS = ['w', 'b'];

/**
 * Valid promotion pieces
 * @type {string[]}
 * @readonly
 */
const PROMOTION_PIECES = ['q', 'r', 'b', 'n'];

/**
 * Board coordinates letters
 * @type {string}
 * @readonly
 */
const BOARD_LETTERS = 'abcdefgh';

/**
 * Board size constants
 * @type {Object}
 * @readonly
 */
const BOARD_SIZE = {
    ROWS: 8,
    COLS: 8,
    TOTAL_SQUARES: 64
};

/**
 * Error messages and error handling utilities
 * @module errors/messages
 * @since 2.0.0
 */

/**
 * Error codes for categorizing different types of errors
 * @type {Object.<string, string>}
 * @readonly
 */
const ERROR_CODES = Object.freeze({
    VALIDATION_ERROR: 'VALIDATION_ERROR',
    CONFIG_ERROR: 'CONFIG_ERROR',
    MOVE_ERROR: 'MOVE_ERROR',
    DOM_ERROR: 'DOM_ERROR',
    ANIMATION_ERROR: 'ANIMATION_ERROR',
    PIECE_ERROR: 'PIECE_ERROR',
    INITIALIZATION_ERROR: 'INITIALIZATION_ERROR',
    POSITION_ERROR: 'POSITION_ERROR',
    FEN_ERROR: 'FEN_ERROR',
    SQUARE_ERROR: 'SQUARE_ERROR',
    THEME_ERROR: 'THEME_ERROR',
    NETWORK_ERROR: 'NETWORK_ERROR'
});

/**
 * Standardized error messages for the chessboard application
 * @type {Object.<string, string>}
 * @readonly
 */
const ERROR_MESSAGES = Object.freeze({
    // Position and FEN related
    invalid_position: 'Invalid position: ',
    invalid_fen: 'Invalid FEN string: ',
    position_load_failed: 'Failed to load position: ',
    
    // DOM and UI related
    invalid_id_div: 'Board container not found: ',
    invalid_value: 'Invalid value: ',
    dom_operation_failed: 'DOM operation failed: ',
    element_not_found: 'Element not found: ',
    
    // Piece related
    invalid_piece: 'Invalid piece notation: ',
    invalid_square: 'Invalid square notation: ',
    invalid_piecesPath: 'Invalid pieces path: ',
    piece_operation_failed: 'Piece operation failed: ',
    
    // Board configuration
    invalid_orientation: 'Invalid orientation: ',
    invalid_color: 'Invalid color: ',
    invalid_mode: 'Invalid mode: ',
    invalid_dropOffBoard: 'Invalid dropOffBoard setting: ',
    invalid_size: 'Invalid size: ',
    invalid_movableColors: 'Invalid movableColors setting: ',
    
    // Animation related
    invalid_snapbackTime: 'Invalid snapbackTime: ',
    invalid_snapbackAnimation: 'Invalid snapbackAnimation: ',
    invalid_fadeTime: 'Invalid fadeTime: ',
    invalid_fadeAnimation: 'Invalid fadeAnimation: ',
    invalid_ratio: 'Invalid ratio: ',
    invalid_animationStyle: 'Invalid animationStyle: ',
    animation_failed: 'Animation failed: ',
    
    // Event handlers
    invalid_onMove: 'Invalid onMove callback: ',
    invalid_onMoveEnd: 'Invalid onMoveEnd callback: ',
    invalid_onChange: 'Invalid onChange callback: ',
    invalid_onDragStart: 'Invalid onDragStart callback: ',
    invalid_onDragMove: 'Invalid onDragMove callback: ',
    invalid_onDrop: 'Invalid onDrop callback: ',
    invalid_onSnapbackEnd: 'Invalid onSnapbackEnd callback: ',
    callback_execution_failed: 'Callback execution failed: ',
    
    // Visual styling
    invalid_whiteSquare: 'Invalid whiteSquare color: ',
    invalid_blackSquare: 'Invalid blackSquare color: ',
    invalid_highlight: 'Invalid highlight color: ',
    invalid_selectedSquareWhite: 'Invalid selectedSquareWhite color: ',
    invalid_selectedSquareBlack: 'Invalid selectedSquareBlack color: ',
    invalid_movedSquareWhite: 'Invalid movedSquareWhite color: ',
    invalid_movedSquareBlack: 'Invalid movedSquareBlack color: ',
    invalid_choiceSquare: 'Invalid choiceSquare color: ',
    invalid_coverSquare: 'Invalid coverSquare color: ',
    invalid_hintColor: 'Invalid hintColor: ',
    
    // Move related
    invalid_move: 'Invalid move: ',
    invalid_move_format: 'Invalid move format: ',
    move_execution_failed: 'Move execution failed: ',
    illegal_move: 'Illegal move: ',
    square_no_piece: 'No piece found on square: ',
    move_validation_failed: 'Move validation failed: ',
    
    // Game state
    game_over: 'Game is over',
    invalid_turn: 'Invalid turn: ',
    position_validation_failed: 'Position validation failed: ',
    
    // Theme and assets
    theme_load_failed: 'Theme loading failed: ',
    asset_load_failed: 'Asset loading failed: ',
    invalid_theme: 'Invalid theme: ',
    
    // Network and resources
    network_error: 'Network error: ',
    resource_not_found: 'Resource not found: ',
    timeout_error: 'Operation timed out: ',
    
    // General errors
    initialization_failed: 'Initialization failed: ',
    operation_failed: 'Operation failed: ',
    invalid_state: 'Invalid state: ',
    memory_limit_exceeded: 'Memory limit exceeded',
    performance_degraded: 'Performance degraded: '
});

/**
 * Error severity levels
 * @type {Object.<string, string>}
 * @readonly
 */
const ERROR_SEVERITY = Object.freeze({
    LOW: 'LOW',
    MEDIUM: 'MEDIUM',
    HIGH: 'HIGH',
    CRITICAL: 'CRITICAL'
});

/**
 * Maps error codes to their severity levels
 * @type {Object.<string, string>}
 * @readonly
 */
Object.freeze({
    [ERROR_CODES.VALIDATION_ERROR]: ERROR_SEVERITY.MEDIUM,
    [ERROR_CODES.CONFIG_ERROR]: ERROR_SEVERITY.HIGH,
    [ERROR_CODES.MOVE_ERROR]: ERROR_SEVERITY.LOW,
    [ERROR_CODES.DOM_ERROR]: ERROR_SEVERITY.HIGH,
    [ERROR_CODES.ANIMATION_ERROR]: ERROR_SEVERITY.LOW,
    [ERROR_CODES.PIECE_ERROR]: ERROR_SEVERITY.MEDIUM,
    [ERROR_CODES.INITIALIZATION_ERROR]: ERROR_SEVERITY.CRITICAL,
    [ERROR_CODES.POSITION_ERROR]: ERROR_SEVERITY.MEDIUM,
    [ERROR_CODES.FEN_ERROR]: ERROR_SEVERITY.MEDIUM,
    [ERROR_CODES.SQUARE_ERROR]: ERROR_SEVERITY.MEDIUM,
    [ERROR_CODES.THEME_ERROR]: ERROR_SEVERITY.LOW,
    [ERROR_CODES.NETWORK_ERROR]: ERROR_SEVERITY.MEDIUM
});

/**
 * Custom error classes for better error handling
 * @module errors/ChessboardError
 * @since 2.0.0
 */


/**
 * Base error class for all chessboard-related errors
 * @class
 * @extends Error
 */
class ChessboardError extends Error {
    /**
     * Creates a new ChessboardError instance
     * @param {string} message - Error message
     * @param {string} code - Error code from ERROR_CODES
     * @param {Object} [context={}] - Additional context information
     */
    constructor(message, code, context = {}) {
        super(message);
        this.name = 'ChessboardError';
        this.code = code;
        this.context = context;
        this.timestamp = new Date().toISOString();
        
        // Maintain stack trace for debugging
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, ChessboardError);
        }
    }
}

/**
 * Error thrown when validation fails
 * @class
 * @extends ChessboardError
 */
class ValidationError extends ChessboardError {
    /**
     * Creates a new ValidationError instance
     * @param {string} message - Error message
     * @param {string} field - Field that failed validation
     * @param {*} value - Value that failed validation
     */
    constructor(message, field, value) {
        super(message, ERROR_CODES.VALIDATION_ERROR, { field, value });
        this.name = 'ValidationError';
        this.field = field;
        this.value = value;
    }
}

/**
 * Error thrown when configuration is invalid
 * @class
 * @extends ChessboardError
 */
class ConfigurationError extends ChessboardError {
    /**
     * Creates a new ConfigurationError instance
     * @param {string} message - Error message
     * @param {string} configKey - Configuration key that is invalid
     * @param {*} configValue - Configuration value that is invalid
     */
    constructor(message, configKey, configValue) {
        super(message, ERROR_CODES.CONFIG_ERROR, { configKey, configValue });
        this.name = 'ConfigurationError';
        this.configKey = configKey;
        this.configValue = configValue;
    }
}

/**
 * Error thrown when a move is invalid or fails
 * @class
 * @extends ChessboardError
 */
class MoveError extends ChessboardError {
    /**
     * Creates a new MoveError instance
     * @param {string} message - Error message
     * @param {string} from - Source square
     * @param {string} to - Target square
     * @param {string} [piece] - Piece being moved
     */
    constructor(message, from, to, piece) {
        super(message, ERROR_CODES.MOVE_ERROR, { from, to, piece });
        this.name = 'MoveError';
        this.from = from;
        this.to = to;
        this.piece = piece;
    }
}

/**
 * Error thrown when DOM operations fail
 * @class
 * @extends ChessboardError
 */
class DOMError extends ChessboardError {
    /**
     * Creates a new DOMError instance
     * @param {string} message - Error message
     * @param {string} elementId - Element ID that caused the error
     */
    constructor(message, elementId) {
        super(message, ERROR_CODES.DOM_ERROR, { elementId });
        this.name = 'DOMError';
        this.elementId = elementId;
    }
}

/**
 * Error thrown when piece operations fail
 * @class
 * @extends ChessboardError
 */
class PieceError extends ChessboardError {
    /**
     * Creates a new PieceError instance
     * @param {string} message - Error message
     * @param {string} pieceId - Piece ID that caused the error
     * @param {string} [square] - Square where the error occurred
     */
    constructor(message, pieceId, square) {
        super(message, ERROR_CODES.PIECE_ERROR, { pieceId, square });
        this.name = 'PieceError';
        this.pieceId = pieceId;
        this.square = square;
    }
}

/**
 * Service for input validation and data sanitization
 * @module services/ValidationService
 * @since 2.0.0
 */


/**
 * Validation patterns compiled for performance
 * @constant
 * @type {Object}
 */
const VALIDATION_PATTERNS = Object.freeze({
    square: /^[a-h][1-8]$/,
    piece: /^[prnbqkPRNBQK][wb]$/,
    fen: /^([rnbqkpRNBQKP1-8]+\/){7}[rnbqkpRNBQKP1-8]+\s[wb]\s[KQkq-]+\s[a-h1-8-]+\s\d+\s\d+$/,
    move: /^[a-h][1-8][a-h][1-8][qrnb]?$/,
    color: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/
});

/**
 * Valid values for various configuration options
 * @constant
 * @type {Object}
 */
const VALID_VALUES = Object.freeze({
    orientations: ['w', 'b', 'white', 'black'],
    colors: ['w', 'b', 'white', 'black'],
    movableColors: ['w', 'b', 'white', 'black', 'both', 'none'],
    dropOffBoard: ['snapback', 'trash'],
    easingTypes: ['linear', 'ease', 'ease-in', 'ease-out', 'ease-in-out'],
    animationStyles: ['sequential', 'simultaneous'],
    modes: ['normal', 'creative', 'analysis'],
    promotionPieces: ['q', 'r', 'b', 'n', 'Q', 'R', 'B', 'N']
});

/**
 * Size constraints for validation
 * @constant
 * @type {Object}
 */
const SIZE_CONSTRAINTS = Object.freeze({
    min: 50,
    max: 2000,
    maxTime: 10000,
    maxDelay: 5000
});

/**
 * Service responsible for validating inputs and data
 * Implements caching for performance optimization
 * @class
 */
class ValidationService {
    /**
     * Creates a new ValidationService instance
     */
    constructor() {
        // Cache for validation results to improve performance
        this._validationCache = new Map();
        this._cacheMaxSize = 1000;
        
        // Compile patterns for reuse
        this._patterns = VALIDATION_PATTERNS;
        this._validValues = VALID_VALUES;
        this._constraints = SIZE_CONSTRAINTS;
    }

    /**
     * Validates a square identifier with caching
     * @param {string} square - Square to validate (e.g., 'e4')
     * @returns {boolean} True if valid
     */
    isValidSquare(square) {
        const cacheKey = `square:${square}`;
        
        if (this._validationCache.has(cacheKey)) {
            return this._validationCache.get(cacheKey);
        }
        
        const isValid = typeof square === 'string' && 
                        square.length === 2 && 
                        this._patterns.square.test(square);
        
        this._cacheValidationResult(cacheKey, isValid);
        return isValid;
    }

    /**
     * Validates a piece identifier with enhanced format support
     * @param {string} piece - Piece to validate (e.g., 'wK', 'bp')
     * @returns {boolean} True if valid
     */
    isValidPiece(piece) {
        if (typeof piece !== 'string' || piece.length !== 2) {
            return false;
        }
        
        const cacheKey = `piece:${piece}`;
        
        if (this._validationCache.has(cacheKey)) {
            return this._validationCache.get(cacheKey);
        }
        
        const [first, second] = piece.split('');
        
        // Check both formats: [type][color] and [color][type]
        const format1 = PIECE_TYPES.includes(first.toLowerCase()) && 
                       PIECE_COLORS.includes(second);
        const format2 = PIECE_COLORS.includes(first) && 
                       PIECE_TYPES.includes(second.toLowerCase());
        
        const isValid = format1 || format2;
        this._cacheValidationResult(cacheKey, isValid);
        return isValid;
    }

    /**
     * Validates a FEN string with comprehensive checks
     * @param {string} fen - FEN string to validate
     * @returns {boolean} True if valid
     */
    isValidFen(fen) {
        if (typeof fen !== 'string') {
            return false;
        }
        
        const cacheKey = `fen:${fen}`;
        
        if (this._validationCache.has(cacheKey)) {
            return this._validationCache.get(cacheKey);
        }
        
        // Basic pattern check
        if (!this._patterns.fen.test(fen)) {
            this._cacheValidationResult(cacheKey, false);
            return false;
        }
        
        // Additional FEN validation
        const isValid = this._validateFenStructure(fen);
        this._cacheValidationResult(cacheKey, isValid);
        return isValid;
    }

    /**
     * Validates FEN structure in detail
     * @private
     * @param {string} fen - FEN string to validate
     * @returns {boolean} True if valid
     */
    _validateFenStructure(fen) {
        const parts = fen.split(' ');
        
        if (parts.length !== 6) {
            return false;
        }
        
        // Validate piece placement
        const ranks = parts[0].split('/');
        if (ranks.length !== 8) {
            return false;
        }
        
        // Validate each rank
        for (const rank of ranks) {
            if (!this._validateRank(rank)) {
                return false;
            }
        }
        
        // Validate active color
        if (!['w', 'b'].includes(parts[1])) {
            return false;
        }
        
        // Validate castling rights
        if (!/^[KQkq-]*$/.test(parts[2])) {
            return false;
        }
        
        // Validate en passant target
        if (parts[3] !== '-' && !this.isValidSquare(parts[3])) {
            return false;
        }
        
        // Validate halfmove clock and fullmove number
        const halfmove = parseInt(parts[4], 10);
        const fullmove = parseInt(parts[5], 10);
        
        return !isNaN(halfmove) && !isNaN(fullmove) && 
               halfmove >= 0 && fullmove >= 1;
    }

    /**
     * Validates a single rank in FEN notation
     * @private
     * @param {string} rank - Rank to validate
     * @returns {boolean} True if valid
     */
    _validateRank(rank) {
        let squares = 0;
        
        for (let i = 0; i < rank.length; i++) {
            const char = rank[i];
            
            if (/[1-8]/.test(char)) {
                squares += parseInt(char, 10);
            } else if (/[prnbqkPRNBQK]/.test(char)) {
                squares += 1;
            } else {
                return false;
            }
        }
        
        return squares === 8;
    }

    /**
     * Validates a move string with comprehensive format support
     * @param {string} move - Move string to validate (e.g., 'e2e4', 'e7e8q')
     * @returns {boolean} True if valid
     */
    isValidMove(move) {
        if (typeof move !== 'string') {
            return false;
        }
        
        const cacheKey = `move:${move}`;
        
        if (this._validationCache.has(cacheKey)) {
            return this._validationCache.get(cacheKey);
        }
        
        const isValid = this._validateMoveFormat(move);
        this._cacheValidationResult(cacheKey, isValid);
        return isValid;
    }

    /**
     * Validates move format in detail
     * @private
     * @param {string} move - Move string to validate
     * @returns {boolean} True if valid
     */
    _validateMoveFormat(move) {
        if (move.length < 4 || move.length > 5) {
            return false;
        }
        
        const from = move.slice(0, 2);
        const to = move.slice(2, 4);
        const promotion = move.slice(4, 5);
        
        if (!this.isValidSquare(from) || !this.isValidSquare(to)) {
            return false;
        }
        
        if (promotion && !this._validValues.promotionPieces.includes(promotion)) {
            return false;
        }
        
        // Additional move validation (e.g., source and target different)
        return from !== to;
    }

    /**
     * Validates board orientation
     * @param {string} orientation - Orientation to validate
     * @returns {boolean} True if valid
     */
    isValidOrientation(orientation) {
        return this._validValues.orientations.includes(orientation);
    }

    /**
     * Validates a color value
     * @param {string} color - Color to validate
     * @returns {boolean} True if valid
     */
    isValidColor(color) {
        return this._validValues.colors.includes(color);
    }

    /**
     * Validates a size value with constraints
     * @param {number|string} size - Size to validate
     * @returns {boolean} True if valid
     */
    isValidSize(size) {
        if (size === 'auto') {
            return true;
        }
        
        if (typeof size === 'number') {
            return size >= this._constraints.min && size <= this._constraints.max;
        }
        
        return false;
    }

    /**
     * Validates a time value with constraints
     * @param {number} time - Time value to validate
     * @returns {boolean} True if valid
     */
    isValidTime(time) {
        return typeof time === 'number' && 
               time >= 0 && 
               time <= this._constraints.maxTime;
    }

    /**
     * Validates a callback function
     * @param {Function} callback - Callback to validate
     * @returns {boolean} True if valid
     */
    isValidCallback(callback) {
        return typeof callback === 'function';
    }

    /**
     * Validates a DOM element ID
     * @param {string} id - Element ID to validate
     * @returns {boolean} True if valid
     */
    isValidElementId(id) {
        return typeof id === 'string' && 
               id.length > 0 && 
               id.length <= 100 && // Reasonable length limit
               /^[a-zA-Z][\w:-]*$/.test(id); // Valid HTML ID format
    }

    /**
     * Validates movable colors configuration
     * @param {string} colors - Colors value to validate
     * @returns {boolean} True if valid
     */
    isValidMovableColors(colors) {
        return this._validValues.movableColors.includes(colors);
    }

    /**
     * Validates drop off board configuration
     * @param {string} dropOff - Drop off board value to validate
     * @returns {boolean} True if valid
     */
    isValidDropOffBoard(dropOff) {
        return this._validValues.dropOffBoard.includes(dropOff);
    }

    /**
     * Validates animation easing type
     * @param {string} easing - Easing type to validate
     * @returns {boolean} True if valid
     */
    isValidEasing(easing) {
        return this._validValues.easingTypes.includes(easing);
    }

    /**
     * Validates animation style
     * @param {string} style - Animation style to validate
     * @returns {boolean} True if valid
     */
    isValidAnimationStyle(style) {
        return this._validValues.animationStyles.includes(style);
    }

    /**
     * Validates CSS color format
     * @param {string} color - Color string to validate
     * @returns {boolean} True if valid
     */
    isValidCSSColor(color) {
        if (typeof color !== 'string') {
            return false;
        }
        
        // Check for hex colors
        if (this._patterns.color.test(color)) {
            return true;
        }

        // The browser knows them all, var() included
        if (typeof CSS !== 'undefined' && CSS.supports?.('color', color)) {
            return true;
        }
        
        // Check for named colors (basic set)
        const namedColors = ['white', 'black', 'red', 'green', 'blue', 'yellow', 'cyan', 'magenta'];
        if (namedColors.includes(color.toLowerCase())) {
            return true;
        }
        
        // Check for rgb/rgba format
        if (/^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/.test(color) ||
            /^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[0-1](\.\d+)?\s*\)$/.test(color)) {
            return true;
        }
        
        return false;
    }

    /**
     * Validates and sanitizes a square identifier
     * @param {string} square - Square to validate
     * @returns {string} Sanitized square
     * @throws {ValidationError} If square is invalid
     */
    validateSquare(square) {
        if (!this.isValidSquare(square)) {
            throw new ValidationError(
                ERROR_MESSAGES.invalid_square + square, 
                'square', 
                square
            );
        }
        return square.toLowerCase();
    }

    /**
     * Validates and sanitizes a piece identifier
     * @param {string} piece - Piece to validate
     * @returns {string} Sanitized piece
     * @throws {ValidationError} If piece is invalid
     */
    validatePiece(piece) {
        if (!this.isValidPiece(piece)) {
            throw new ValidationError(
                ERROR_MESSAGES.invalid_piece + piece, 
                'piece', 
                piece
            );
        }
        return piece.toLowerCase();
    }

    /**
     * Validates and sanitizes a FEN string
     * @param {string} fen - FEN to validate
     * @returns {string} Sanitized FEN
     * @throws {ValidationError} If FEN is invalid
     */
    validateFen(fen) {
        if (!this.isValidFen(fen)) {
            throw new ValidationError(
                ERROR_MESSAGES.invalid_fen + fen, 
                'fen', 
                fen
            );
        }
        return fen.trim();
    }

    /**
     * Validates and sanitizes a move string
     * @param {string} move - Move to validate
     * @returns {string} Sanitized move
     * @throws {ValidationError} If move is invalid
     */
    validateMove(move) {
        if (!this.isValidMove(move)) {
            throw new ValidationError(
                ERROR_MESSAGES.invalid_move + move, 
                'move', 
                move
            );
        }
        return move.toLowerCase();
    }

    /**
     * Validates and sanitizes orientation
     * @param {string} orientation - Orientation to validate
     * @returns {string} Sanitized orientation ('w' or 'b')
     * @throws {ValidationError} If orientation is invalid
     */
    validateOrientation(orientation) {
        if (!this.isValidOrientation(orientation)) {
            throw new ValidationError(
                ERROR_MESSAGES.invalid_orientation + orientation, 
                'orientation', 
                orientation
            );
        }
        
        // Normalize to 'w' or 'b'
        return orientation === 'white' ? 'w' : 
               orientation === 'black' ? 'b' : 
               orientation;
    }

    /**
     * Validates and sanitizes color
     * @param {string} color - Color to validate
     * @returns {string} Sanitized color ('w' or 'b')
     * @throws {ValidationError} If color is invalid
     */
    validateColor(color) {
        if (!this.isValidColor(color)) {
            throw new ValidationError(
                ERROR_MESSAGES.invalid_color + color, 
                'color', 
                color
            );
        }
        
        // Normalize to 'w' or 'b'
        return color === 'white' ? 'w' : 
               color === 'black' ? 'b' : 
               color;
    }

    /**
     * Validates and sanitizes size
     * @param {number|string} size - Size to validate
     * @returns {number|string} Sanitized size
     * @throws {ValidationError} If size is invalid
     */
    validateSize(size) {
        if (!this.isValidSize(size)) {
            throw new ValidationError(
                ERROR_MESSAGES.invalid_size + size, 
                'size', 
                size
            );
        }
        return size;
    }

    /**
     * Validates configuration object with comprehensive checks
     * @param {Object} config - Configuration to validate
     * @returns {Object} Validated configuration
     * @throws {ValidationError} If configuration is invalid
     */
    validateConfig(config) {
        if (!config || typeof config !== 'object') {
            throw new ValidationError(
                'Configuration must be an object', 
                'config', 
                config
            );
        }
        
        const errors = [];
        
        // Validate required fields
        if (!config.id && !config.id_div) {
            errors.push('Configuration must include id or id_div');
        }
        
        // Validate optional fields
        if (config.orientation && !this.isValidOrientation(config.orientation)) {
            errors.push(ERROR_MESSAGES.invalid_orientation + config.orientation);
        }
        
        if (config.size && !this.isValidSize(config.size)) {
            errors.push(ERROR_MESSAGES.invalid_size + config.size);
        }
        
        if (config.movableColors && !this.isValidMovableColors(config.movableColors)) {
            errors.push(ERROR_MESSAGES.invalid_color + config.movableColors);
        }
        
        if (config.dropOffBoard && !this.isValidDropOffBoard(config.dropOffBoard)) {
            errors.push(ERROR_MESSAGES.invalid_dropOffBoard + config.dropOffBoard);
        }
        
        if (config.animationStyle && !this.isValidAnimationStyle(config.animationStyle)) {
            errors.push(ERROR_MESSAGES.invalid_animationStyle + config.animationStyle);
        }
        
        // Validate callbacks
        const callbacks = ['onMove', 'onMoveEnd', 'onChange', 'onDragStart', 'onDragMove', 'onDrop', 'onSnapbackEnd', 'onPremove', 'onShapes'];
        for (const callback of callbacks) {
            if (config[callback] && !this.isValidCallback(config[callback])) {
                errors.push(`Invalid ${callback} callback`);
            }
        }
        
        // Validate colors
        const colorFields = ['whiteSquare', 'blackSquare', 'highlight', 'hintColor', 'checkedSquare', 'premoveSquare'];
        for (const field of colorFields) {
            if (config[field] && !this.isValidCSSColor(config[field])) {
                errors.push(`Invalid ${field} color: ${config[field]}`);
            }
        }
        
        if (errors.length > 0) {
            throw new ValidationError(
                `Configuration validation failed: ${errors.join(', ')}`, 
                'config', 
                config
            );
        }
        
        return config;
    }

    /**
     * Caches validation result for performance
     * @private
     * @param {string} key - Cache key
     * @param {boolean} result - Validation result
     */
    _cacheValidationResult(key, result) {
        if (this._validationCache.size >= this._cacheMaxSize) {
            // Remove oldest entry
            const firstKey = this._validationCache.keys().next().value;
            this._validationCache.delete(firstKey);
        }
        
        this._validationCache.set(key, result);
    }

    /**
     * Clears the validation cache
     */
    clearCache() {
        this._validationCache.clear();
    }

    /**
     * Gets validation cache statistics
     * @returns {Object} Cache statistics
     */
    getCacheStats() {
        return {
            size: this._validationCache.size,
            maxSize: this._cacheMaxSize,
            hitRate: this._cacheHits / (this._cacheHits + this._cacheMisses) || 0
        };
    }

    /**
     * Batch validates multiple values
     * @param {Array} validations - Array of validation objects
     * @returns {Array} Array of validation results
     */
    batchValidate(validations) {
        return validations.map(validation => {
            try {
                const { type, value } = validation;
                
                switch (type) {
                    case 'square':
                        return { valid: this.isValidSquare(value), value };
                    case 'piece':
                        return { valid: this.isValidPiece(value), value };
                    case 'fen':
                        return { valid: this.isValidFen(value), value };
                    case 'move':
                        return { valid: this.isValidMove(value), value };
                    default:
                        return { valid: false, value, error: 'Unknown validation type' };
                }
            } catch (error) {
                return { valid: false, value: validation.value, error: error.message };
            }
        });
    }

    /**
     * Cleans up resources
     */
    destroy() {
        this.clearCache();
        this._validationCache = null;
        this._patterns = null;
        this._validValues = null;
        this._constraints = null;
    }
}

/**
 * Configuration management for Chessboard.js
 * @module core/ChessboardConfig
 * @since 2.0.0
 */


/**
 * Animation timing constants
 * @constant
 * @type {Object}
 */
const ANIMATION_TIMES = Object.freeze({
    fast: 200,
    slow: 600,
    normal: 400,
    verySlow: 1000,
    veryFast: 100
});

/**
 * Boolean value mappings
 * @constant
 * @type {Object}
 */
const BOOLEAN_VALUES = Object.freeze({
    true: true,
    false: false,
    none: false,
    1: true,
    0: false
});

/**
 * CSS transition functions
 * @constant
 * @type {Object}
 */
const TRANSITION_FUNCTIONS = Object.freeze({
    ease: 'ease',
    linear: 'linear',
    'ease-in': 'ease-in',
    'ease-out': 'ease-out',
    'ease-in-out': 'ease-in-out',
    none: null
});

/**
 * Flip mode options
 * @constant
 * @type {Object}
 */
const FLIP_MODES = Object.freeze({
    visual: 'visual',      // CSS flexbox visual flip (instant, no piece animation)
    animate: 'animate',    // Animate pieces to mirrored positions (smooth animation)
    none: 'none'           // No visual change, only internal orientation
});

/**
 * Movement style options - how pieces travel from source to destination
 * @constant
 * @type {Object}
 */
const MOVE_STYLES = Object.freeze({
    slide: 'slide',        // Linear movement (default) - piece slides in straight line
    arc: 'arc',            // Arc trajectory - piece lifts up then comes down
    hop: 'hop',            // Parabolic jump - like a knight hopping
    teleport: 'teleport',  // Instant - no animation, piece appears at destination
    fade: 'fade'           // Crossfade - fades out at source, fades in at destination
});

/**
 * Capture animation options - what happens to captured pieces
 * @constant
 * @type {Object}
 */
const CAPTURE_STYLES = Object.freeze({
    fade: 'fade',          // Fade out (default)
    shrink: 'shrink',      // Shrink then fade
    instant: 'instant',    // Disappears immediately
    explode: 'explode'     // Scale up and fade (dramatic effect)
});

/**
 * Appearance animation options - how new pieces appear on the board
 * @constant
 * @type {Object}
 */
const APPEARANCE_STYLES = Object.freeze({
    fade: 'fade',          // Opacity + subtle scale (default)
    pulse: 'pulse',        // Double pulse scale bounce
    pop: 'pop',            // Scale 0→1.15→1 with spring easing
    drop: 'drop',          // Drops from above with bounce
    instant: 'instant'     // No animation
});

/**
 * Landing effect options - what happens when piece reaches destination
 * @constant
 * @type {Object}
 */
const LANDING_EFFECTS = Object.freeze({
    none: 'none',          // No effect (default)
    bounce: 'bounce',      // Slight bounce on landing
    pulse: 'pulse',        // Quick scale pulse
    settle: 'settle'       // Subtle settling animation
});

/**
 * Drag style options - how pieces behave during drag
 * @constant
 * @type {Object}
 */
const DRAG_STYLES = Object.freeze({
    smooth: 'smooth',      // Piece follows cursor smoothly (default)
    snap: 'snap',          // Piece snaps to cursor position
    elastic: 'elastic'     // Slight elastic lag behind cursor
});

/**
 * Default configuration values
 * @constant
 * @type {Object}
 */
const DEFAULT_CONFIG$1 = Object.freeze({
    id: 'board',
    position: 'start',
    orientation: 'w',
    mode: 'normal',
    flipMode: 'visual',    // 'visual', 'animate', or 'none'
    size: 'auto',
    draggable: true,
    hints: true,
    clickable: true,
    movableColors: 'both',
    moveHighlight: true,
    checkHighlight: false,
    overHighlight: true,
    coordinates: false,
    keyboard: 'auto',
    labels: {},
    rules: null,
    drawable: false,
    premove: false,

    // Movement configuration
    moveStyle: 'slide',          // 'slide', 'arc', 'hop', 'teleport', 'fade'
    moveEasing: 'ease',          // CSS easing function
    moveTime: 'fast',            // Duration: 'instant', 'veryFast', 'fast', 'normal', 'slow', 'verySlow' or ms
    moveArcHeight: 0.3,          // Arc height as ratio of distance (for 'arc' and 'hop' styles)

    // Capture configuration
    captureStyle: 'fade',        // 'fade', 'shrink', 'instant', 'explode'
    captureTime: 'fast',         // Duration for capture animation

    // Appearance configuration
    appearanceStyle: 'fade',     // 'fade', 'pulse', 'pop', 'drop', 'instant'
    appearanceTime: 'fast',      // Duration for appearance animation

    // Landing effect configuration
    landingEffect: 'none',       // 'none', 'bounce', 'pulse', 'settle'
    landingDuration: 150,        // Duration for landing effect in ms

    // Drag configuration
    dragStyle: 'smooth',         // 'smooth', 'snap', 'elastic'
    dragScale: 1.05,             // Scale factor while dragging (1.0 = no scale)
    dragOpacity: 0.9,            // Opacity while dragging

    // Snapback configuration
    snapbackTime: 'fast',
    snapbackEasing: 'ease',

    // Other timing
    dropOffBoard: 'snapback',
    dropCenterTime: 'veryFast',
    dropCenterAnimation: 'ease',
    fadeTime: 'fast',
    fadeAnimation: 'ease',

    // Legacy compatibility
    moveAnimation: 'ease',
    snapbackAnimation: 'ease',

    ratio: 0.9,
    piecesPath: '../assets/themes/default',
    animationStyle: 'simultaneous',
    simultaneousAnimationDelay: 100,
    onMove: () => true,
    onMoveEnd: () => true,
    onChange: () => true,
    onDragStart: () => true,
    onDragMove: () => true,
    onDrop: () => true,
    onSnapbackEnd: () => true,
    onPremove: () => true,
    onShapes: () => true,
    whiteSquare: '#f0d9b5',
    blackSquare: '#b58863',
    highlight: 'yellow',
    selectedSquareWhite: '#ababaa',
    selectedSquareBlack: '#ababaa',
    movedSquareWhite: '#f1f1a0',
    movedSquareBlack: '#e9e981',
    choiceSquare: 'white',
    coverSquare: 'black',
    hintColor: '#ababaa',
    checkedSquare: '#e0442f',
    premoveSquare: '#7f9fbf'
});

/** Options that a method of the board can change while it is up */
const CHANGED_BY_METHODS = [
    'orientation', 'size', 'flipMode', 'animationStyle', 'simultaneousAnimationDelay', 'moveStyle',
    'moveTime', 'moveEasing', 'moveArcHeight', 'captureStyle', 'captureTime', 'appearanceStyle',
    'appearanceTime', 'landingEffect', 'landingDuration'
];

/**
 * Configuration management class for Chessboard.js
 * Handles validation, normalization, and CSS property management
 * @class
 */
class ChessboardConfig {
    /**
     * Creates a new ChessboardConfig instance
     * @param {Object} settings - User-provided configuration
     * @throws {ConfigurationError} If configuration is invalid
     */
    constructor(settings = {}) {
        // Initialize validation service
        this._validationService = new ValidationService();

        // Validate input
        this._validateInput(settings);

        // Merge with defaults
        const config = this._mergeWithDefaults(settings);
        this._settings = config;

        // Process and validate configuration
        this._processConfiguration(config);

        this._collectColors(config);

        // Configure mode-specific settings
        this._configureModeSettings();
    }

    /**
     * Validates input configuration
     * @private
     * @param {Object} settings - Input settings
     * @throws {ConfigurationError} If input is invalid
     */
    _validateInput(settings) {
        if (settings !== null && typeof settings !== 'object') {
            throw new ConfigurationError('Settings must be an object', 'settings', settings);
        }

        // Validate using validation service
        try {
            this._validationService.validateConfig(settings);
        } catch (error) {
            throw new ConfigurationError(error.message, error.field, error.value);
        }
    }

    /**
     * Merges user settings with defaults
     * @private
     * @param {Object} settings - User settings
     * @returns {Object} Merged configuration
     */
    _mergeWithDefaults(settings) {
        return Object.assign({}, DEFAULT_CONFIG$1, settings);
    }

    /**
     * Processes and validates configuration values
     * @private
     * @param {Object} config - Configuration object
     */
    _processConfiguration(config) {
        // Basic properties
        const element = config.id?.nodeType === 1 ? config.id : null;
        this.container = element;
        this.id_div = element ? element.id : config.id || config.id_div;
        this.position = config.position;
        this.orientation = this._side(config.orientation);
        this.mode = config.mode;
        this.flipMode = this._validateFlipMode(config.flipMode);
        this.dropOffBoard = config.dropOffBoard;
        this.size = config.size;
        this.movableColors = this._side(config.movableColors);
        this.piecesPath = config.piecesPath;

        this.labels = config.labels || {};
        this.rules = this._setRules(config.rules);

        // Event handlers
        this.onMove = this._validateCallback(config.onMove);
        this.onMoveEnd = this._validateCallback(config.onMoveEnd);
        this.onChange = this._validateCallback(config.onChange);
        this.onDragStart = this._validateCallback(config.onDragStart);
        this.onDragMove = this._validateCallback(config.onDragMove);
        this.onDrop = this._validateCallback(config.onDrop);
        this.onSnapbackEnd = this._validateCallback(config.onSnapbackEnd);
        this.onPremove = this._validateCallback(config.onPremove);
        this.onShapes = this._validateCallback(config.onShapes);

        // Animation properties (legacy)
        this.moveAnimation = this._setTransitionFunction(config.moveAnimation);
        this.snapbackAnimation = this._setTransitionFunction(config.snapbackAnimation);
        this.dropCenterAnimation = this._setTransitionFunction(config.dropCenterAnimation);
        this.fadeAnimation = this._setTransitionFunction(config.fadeAnimation);

        // Movement configuration (new system)
        this.moveStyle = this._validateMoveStyle(config.moveStyle);
        this.moveEasing = this._setTransitionFunction(config.moveEasing);
        this.moveArcHeight = this._validateNumber(config.moveArcHeight, 0, 1, 'moveArcHeight');
        this.captureStyle = this._validateCaptureStyle(config.captureStyle);
        this.captureTime = this._setTime(config.captureTime);
        this.appearanceStyle = this._validateAppearanceStyle(config.appearanceStyle);
        this.appearanceTime = this._setTime(config.appearanceTime);
        this.landingEffect = this._validateLandingEffect(config.landingEffect);
        this.landingDuration = this._validateNumber(config.landingDuration, 0, 2000, 'landingDuration');
        this.dragStyle = this._validateDragStyle(config.dragStyle);
        this.dragScale = this._validateNumber(config.dragScale, 0.5, 2, 'dragScale');
        this.dragOpacity = this._validateNumber(config.dragOpacity, 0.1, 1, 'dragOpacity');
        this.snapbackEasing = this._setTransitionFunction(config.snapbackEasing);

        // Boolean properties
        this.hints = this._setBoolean(config.hints);
        this.clickable = this._setBoolean(config.clickable);
        this.draggable = this._setBoolean(config.draggable);
        this.moveHighlight = this._setBoolean(config.moveHighlight);
        this.overHighlight = this._setBoolean(config.overHighlight);
        this.checkHighlight = this._setBoolean(config.checkHighlight);
        this.coordinates = this._setBoolean(config.coordinates);
        this.drawable = this._setBoolean(config.drawable);
        this.premove = this._setBoolean(config.premove);
        this.keyboard = config.keyboard === 'auto' ? 'auto' : this._setBoolean(config.keyboard);

        // Timing properties
        this.moveTime = this._setTime(config.moveTime);
        this.snapbackTime = this._setTime(config.snapbackTime);
        this.dropCenterTime = this._setTime(config.dropCenterTime);
        this.fadeTime = this._setTime(config.fadeTime);

        // Animation style properties
        this.animationStyle = this._validateAnimationStyle(config.animationStyle);
        this.simultaneousAnimationDelay = this._validateDelay(config.simultaneousAnimationDelay);
    }

    /**
     * The colours, under the names the stylesheet calls them by
     * @private
     * @param {Object} config - Configuration object
     */
    _collectColors(config) {
        this.ratio = config.ratio;
        this.colors = {
            pieceRatio: String(config.ratio),
            whiteSquare: config.whiteSquare,
            blackSquare: config.blackSquare,
            highlightSquare: config.highlight,
            selectedSquareWhite: config.selectedSquareWhite,
            selectedSquareBlack: config.selectedSquareBlack,
            movedSquareWhite: config.movedSquareWhite,
            movedSquareBlack: config.movedSquareBlack,
            choiceSquare: config.choiceSquare,
            coverSquare: config.coverSquare,
            hintColor: config.hintColor,
            checkedSquare: config.checkedSquare,
            premoveSquare: config.premoveSquare
        };
    }

    /** Gives the colours to the whole page. Each board has its own besides */
    setRootProperties() {
        if (typeof document === 'undefined') return;
        Object.entries(this.colors).forEach(([name, value]) => {
            document.documentElement.style.setProperty(`--${name}`, value);
        });
    }

    /**
     * "white" and "black" are the long names of "w" and "b"
     * @private
     */
    _side(side) {
        return { white: 'w', black: 'b' }[side] || side;
    }

    /**
     * Configures mode-specific settings
     * @private
     */
    _configureModeSettings() {
        switch (this.mode) {
            case 'creative':
                this.onlyLegalMoves = false;
                this.hints = false;
                break;
            case 'normal':
                this.onlyLegalMoves = true;
                break;
            default:
                this.onlyLegalMoves = true;
        }
    }

    /**
     * Validates a callback function
     * @private
     * @param {Function} callback - Callback to validate
     * @returns {Function} Validated callback
     * @throws {ConfigurationError} If callback is invalid
     */
    _validateCallback(callback) {
        if (!this._validationService.isValidCallback(callback)) {
            throw new ConfigurationError('Callback must be a function', 'callback', callback);
        }
        return callback;
    }

    /**
     * Validates animation style
     * @private
     * @param {string} style - Animation style
     * @returns {string} Validated style
     * @throws {ConfigurationError} If style is invalid
     */
    _validateAnimationStyle(style) {
        if (!this._validationService.isValidAnimationStyle(style)) {
            throw new ConfigurationError('Invalid animation style', 'animationStyle', style);
        }
        return style;
    }

    /**
     * Validates animation delay
     * @private
     * @param {number} delay - Animation delay
     * @returns {number} Validated delay
     * @throws {ConfigurationError} If delay is invalid
     */
    _validateDelay(delay) {
        if (typeof delay !== 'number' || delay < 0 || delay > 5000) {
            throw new ConfigurationError('Invalid animation delay', 'simultaneousAnimationDelay', delay);
        }
        return delay;
    }

    /**
     * Validates flip mode
     * @private
     * @param {string} mode - Flip mode
     * @returns {string} Validated mode
     * @throws {ConfigurationError} If mode is invalid
     */
    _validateFlipMode(mode) {
        if (!mode || !FLIP_MODES[mode]) {
            throw new ConfigurationError(
                `Invalid flip mode: ${mode}. Valid options: ${Object.keys(FLIP_MODES).join(', ')}`,
                'flipMode',
                mode
            );
        }
        return mode;
    }

    /**
     * Validates move style
     * @private
     * @param {string} style - Move style
     * @returns {string} Validated style
     */
    _validateMoveStyle(style) {
        if (!style || !MOVE_STYLES[style]) {
            console.warn(`Invalid move style: ${style}. Using 'slide'. Valid: ${Object.keys(MOVE_STYLES).join(', ')}`);
            return 'slide';
        }
        return style;
    }

    /**
     * Validates capture style
     * @private
     * @param {string} style - Capture style
     * @returns {string} Validated style
     */
    _validateCaptureStyle(style) {
        if (!style || !CAPTURE_STYLES[style]) {
            console.warn(`Invalid capture style: ${style}. Using 'fade'. Valid: ${Object.keys(CAPTURE_STYLES).join(', ')}`);
            return 'fade';
        }
        return style;
    }

    /**
     * Validates appearance style
     * @private
     * @param {string} style - Appearance style
     * @returns {string} Validated style
     */
    _validateAppearanceStyle(style) {
        if (!style || !APPEARANCE_STYLES[style]) {
            console.warn(`Invalid appearance style: ${style}. Using 'fade'. Valid: ${Object.keys(APPEARANCE_STYLES).join(', ')}`);
            return 'fade';
        }
        return style;
    }

    /**
     * Validates landing effect
     * @private
     * @param {string} effect - Landing effect
     * @returns {string} Validated effect
     */
    _validateLandingEffect(effect) {
        if (!effect || !LANDING_EFFECTS[effect]) {
            console.warn(`Invalid landing effect: ${effect}. Using 'none'. Valid: ${Object.keys(LANDING_EFFECTS).join(', ')}`);
            return 'none';
        }
        return effect;
    }

    /**
     * Validates drag style
     * @private
     * @param {string} style - Drag style
     * @returns {string} Validated style
     */
    _validateDragStyle(style) {
        if (!style || !DRAG_STYLES[style]) {
            console.warn(`Invalid drag style: ${style}. Using 'smooth'. Valid: ${Object.keys(DRAG_STYLES).join(', ')}`);
            return 'smooth';
        }
        return style;
    }

    /**
     * Validates a number within a range
     * @private
     * @param {number} value - Value to validate
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @param {string} name - Property name for error message
     * @returns {number} Validated value
     */
    _validateNumber(value, min, max, name) {
        if (typeof value !== 'number' || value < min || value > max) {
            console.warn(`Invalid ${name}: ${value}. Must be between ${min} and ${max}.`);
            return (min + max) / 2; // Return middle value as default
        }
        return value;
    }

    /**
     * Sets orientation with validation
     * @param {string} orientation - Orientation value
     * @returns {ChessboardConfig} This instance for chaining
     * @throws {ConfigurationError} If orientation is invalid
     */
    setOrientation(orientation) {
        const validatedOrientation = this._validationService.validateOrientation(orientation);
        this.orientation = validatedOrientation;
        return this;
    }

    /**
     * Validates and sets time value
     * @private
     * @param {string|number} value - Time value
     * @returns {number} Validated time value
     * @throws {ConfigurationError} If time value is invalid
     */
    _setTime(value) {
        if (typeof value === 'number') {
            if (!this._validationService.isValidTime(value)) {
                throw new ConfigurationError('Invalid time value', 'time', value);
            }
            return value;
        }

        if (typeof value === 'string' && value in ANIMATION_TIMES) {
            return ANIMATION_TIMES[value];
        }

        throw new ConfigurationError('Invalid time value', 'time', value);
    }

    /**
     * Validates and sets boolean value
     * @private
     * @param {*} value - Boolean value
     * @returns {boolean} Validated boolean value
     * @throws {ConfigurationError} If boolean value is invalid
     */
    _setBoolean(value) {
        if (typeof value === 'boolean') {
            return value;
        }

        if (value in BOOLEAN_VALUES) {
            return BOOLEAN_VALUES[value];
        }

        throw new ConfigurationError('Invalid boolean value', 'boolean', value);
    }

    /**
     * The game that is played: nothing for chess, or a class of `@alepot55/chessboardjs/variants`
     * @private
     */
    _setRules(rules) {
        if (rules === null || rules === undefined) return null;
        if (typeof rules === 'function' && typeof rules.prototype?.moves === 'function') return rules;
        throw new ConfigurationError(`rules must be a class such as Atomic, from "@alepot55/chessboardjs/variants", not ${JSON.stringify(rules) ?? typeof rules}`, 'rules', rules);
    }

    /**
     * Validates and sets transition function
     * @private
     * @param {string|boolean|null} value - Transition function value
     * @returns {string|null} Validated transition function
     * @throws {ConfigurationError} If transition function is invalid
     */
    _setTransitionFunction(value) {
        // Handle boolean values - true means use default 'ease', false/null means no animation
        if (typeof value === 'boolean') {
            return value ? TRANSITION_FUNCTIONS.ease : null;
        }

        // Handle string values
        if (typeof value === 'string' && value in TRANSITION_FUNCTIONS) {
            return TRANSITION_FUNCTIONS[value];
        }

        // Handle null/undefined
        if (value === null || value === undefined) {
            return null;
        }

        throw new ConfigurationError('Invalid transition function', 'transitionFunction', value);
    }

    /**
     * Gets the current configuration as a plain object
     * @returns {Object} Configuration object
     */
    toObject() {
        return {
            id: this.id_div,
            id_div: this.id_div,
            position: this.position,
            orientation: this.orientation,
            mode: this.mode,
            flipMode: this.flipMode,
            size: this.size,
            draggable: this.draggable,
            hints: this.hints,
            clickable: this.clickable,
            movableColors: this.movableColors,
            moveHighlight: this.moveHighlight,
            overHighlight: this.overHighlight,
            checkHighlight: this.checkHighlight,
            coordinates: this.coordinates,
            keyboard: this.keyboard,
            labels: this.labels,
            rules: this.rules,
            drawable: this.drawable,
            premove: this.premove,
            // Movement configuration
            moveStyle: this.moveStyle,
            moveEasing: this.moveEasing,
            moveTime: this.moveTime,
            moveArcHeight: this.moveArcHeight,
            captureStyle: this.captureStyle,
            captureTime: this.captureTime,
            appearanceStyle: this.appearanceStyle,
            appearanceTime: this.appearanceTime,
            landingEffect: this.landingEffect,
            landingDuration: this.landingDuration,
            dragStyle: this.dragStyle,
            dragScale: this.dragScale,
            dragOpacity: this.dragOpacity,
            snapbackTime: this.snapbackTime,
            snapbackEasing: this.snapbackEasing,
            // Legacy
            moveAnimation: this.moveAnimation,
            snapbackAnimation: this.snapbackAnimation,
            dropOffBoard: this.dropOffBoard,
            dropCenterTime: this.dropCenterTime,
            dropCenterAnimation: this.dropCenterAnimation,
            fadeTime: this.fadeTime,
            fadeAnimation: this.fadeAnimation,
            piecesPath: this.piecesPath,
            animationStyle: this.animationStyle,
            simultaneousAnimationDelay: this.simultaneousAnimationDelay,
            onlyLegalMoves: this.onlyLegalMoves
        };
    }

    /**
     * Updates configuration with new values
     * @param {Object} updates - Configuration updates
     * @returns {ChessboardConfig} This instance for chaining
     * @throws {ConfigurationError} If updates are invalid
     */
    update(updates) {
        if (!updates || typeof updates !== 'object') {
            throw new ConfigurationError('Updates must be an object', 'updates', updates);
        }

        // Start from what was given, and from what the board's own methods changed since
        const current = {};
        for (const key of CHANGED_BY_METHODS) current[key] = this[key];

        // All or nothing: an invalid value throws here and leaves this configuration as it was
        const next = new ChessboardConfig({ ...this._settings, ...current, ...updates, id: this.container || this.id_div });
        this._validationService.destroy();
        Object.assign(this, next);

        return this;
    }

    /**
     * Cleans up resources
     */
    destroy() {
        if (this._validationService) {
            this._validationService.destroy();
            this._validationService = null;
        }
    }
}

const TYPES = 'prnbqk';
const COLORS$1 = 'wb';

/** A piece on the board: its colour, its type and its image */
class Piece {
    constructor(color, type, src, opacity = 1) {
        this.color = color;
        this.type = type;
        this.check();
        this.id = this.getId();
        this.src = src;
        this.element = this.createElement(src, opacity);
    }

    getId() { return this.type + this.color; }

    getColor() { return this.color; }

    getType() { return this.type; }

    createElement(src = this.src, opacity = 1) {
        const element = document.createElement('img');
        element.className = 'piece';
        element.id = this.id;
        // The square says which piece it holds. An image with no alt is read by the name of its file
        element.alt = '';
        element.draggable = false;
        element.src = src;
        if (opacity !== 1) element.style.opacity = opacity;
        element.onerror = () => console.warn('Failed to load piece image:', element.src);
        return element;
    }

    visible() { if (this.element) this.element.style.opacity = ''; }

    invisible() { if (this.element) this.element.style.opacity = 0; }

    /**
     * Changes the picture
     * @param {string} newSrc - Address of the new image
     */
    updateSrc(newSrc) {
        this.src = newSrc;
        if (this.element) this.element.src = newSrc;
    }

    /** Takes the image off the page */
    destroy() {
        if (!this.element) return;
        this.element.onerror = null;
        this.element.remove();
        this.element = null;
    }

    check() {
        if (!this.type || !TYPES.includes(this.type)) throw new Error('Invalid piece type');
        if (!this.color || !COLORS$1.includes(this.color)) throw new Error('Invalid piece color');
    }
}

const FILES$1 = 'abcdefgh';

/** One of the 64 squares: its element, its piece and its marks */
class Square {
    constructor(row, col) {
        this.row = row;
        this.col = col;
        this.id = this.getId();
        this.piece = null;
        this._hint = null;
        this._cover = null;
        this._choice = null;
        this.element = this.createElement();
    }

    getId() { return FILES$1[this.col - 1] + this.row; }

    isWhite() { return (this.row + this.col) % 2 !== 0; } // a1, 1 + 1, is dark

    createElement() {
        const element = document.createElement('div');
        element.id = this.id;
        element.className = `square ${this.isWhite() ? 'whiteSquare' : 'blackSquare'}`;
        element.dataset.square = this.id;
        // The coordinates are drawn from these, on the two edges of each side
        if (this.row === 1 || this.row === 8) element.dataset.file = FILES$1[this.col - 1];
        if (this.col === 1 || this.col === 8) element.dataset.rank = this.row;
        return element;
    }

    getElement() { return this.element; }

    getBoundingClientRect() { return this.element.getBoundingClientRect(); }

    addEventListener(event, callback) { this.element.addEventListener(event, callback); }

    // --- The piece ---

    getPiece() { return this.piece; }

    hasPiece() { return this.piece !== null; }

    getColor() { return this.piece ? this.piece.getColor() : null; }

    /**
     * Puts a piece here, in place of the one there was
     * @param {Piece} piece
     */
    putPiece(piece) {
        if (this.piece && this.piece !== piece) this.removePiece();
        this.piece = piece;
        if (piece?.element) this.element.appendChild(piece.element);
    }

    replacePiece(piece) { this.putPiece(piece); }

    /**
     * Lets go of the piece
     * @param {boolean} [preserve=false] - Keep its image: it is going somewhere else
     */
    removePiece(preserve = false) {
        if (!preserve) this.piece?.destroy();
        this.piece = null;
        return null;
    }

    /** Takes away the piece and any image left behind */
    forceRemoveAllPieces() {
        this.removePiece();
        this.element.querySelectorAll('img.piece').forEach((image) => image.parentNode === this.element && image.remove());
    }

    // --- The marks ---

    _put(className) {
        const element = document.createElement('div');
        element.className = className;
        this.element.appendChild(element);
        return element;
    }

    putHint(catchable) {
        this._hint ??= this._put(catchable ? 'hint catchable' : 'hint');
    }

    removeHint() {
        this._hint?.remove();
        this._hint = null;
    }

    hasHint() { return this._hint !== null; }

    select() { this.element.classList.add(this.isWhite() ? 'selectedSquareWhite' : 'selectedSquareBlack'); }

    deselect() { this.element.classList.remove('selectedSquareWhite', 'selectedSquareBlack'); }

    moved() { this.element.classList.add(this.isWhite() ? 'movedSquareWhite' : 'movedSquareBlack'); }

    unmoved() { this.element.classList.remove('movedSquareWhite', 'movedSquareBlack'); }

    premoved() { this.element.classList.add('premoved'); }

    unpremoved() { this.element.classList.remove('premoved'); }

    checked() { this.element.classList.add('checkedSquare'); }

    unchecked() { this.element.classList.remove('checkedSquare'); }

    highlight() { this.element.classList.add('highlighted'); }

    dehighlight() { this.element.classList.remove('highlighted'); }

    // --- Promotion ---

    putCover(callback) {
        this.removeCover();
        this._cover = this._put('square cover');
        this._cover.addEventListener('click', (event) => {
            event.stopPropagation();
            callback();
        });
    }

    removeCover() {
        this._cover?.remove();
        this._cover = null;
    }

    putPromotion(src, callback) {
        this.removePromotion();
        this._choice = this._put('square choice');
        const image = document.createElement('img');
        image.className = 'piece choicable';
        image.alt = '';
        image.draggable = false;
        image.src = src;
        this._choice.appendChild(image);
        this._choice.addEventListener('click', (event) => {
            event.stopPropagation();
            callback();
        });
    }

    hasPromotion() { return this._choice !== null; }

    removePromotion() {
        this._choice?.remove();
        this._choice = null;
    }

    destroy() {
        this.removePiece();
        this.element.remove();
    }

    check() {
        if (this.row < 1 || this.row > 8) throw new Error('Invalid square: row is out of bounds');
        if (this.col < 1 || this.col > 8) throw new Error('Invalid square: col is out of bounds');
    }
}

let Move$1 = class Move {

    constructor(from, to, promotion = null, check = false) {
        this.piece = from ? from.getPiece() : null;
        this.from = from;
        this.to = to;
        this.promotion = promotion;

        if (check) this.check();
    }

    hasPromotion() {
        return this.promotion !== null;
    }

    setPromotion(promotion) {
        this.promotion = promotion;
    }

    check() {
        if (this.piece === null) return false;
        if (!(this.piece instanceof Piece)) return false;
        if (['q', 'r', 'b', 'n', 'k', null].indexOf(this.promotion) === -1) return false;
        if (!(this.from instanceof Square)) return false;
        if (!(this.to instanceof Square)) return false;
        if (!this.to) return false;
        if (!this.from) return false;
        if (this.from === this.to) return false;
        return true;
    }

    isLegal(game) {
        let destinations = game.moves({ square: this.from.id, verbose: true }).map(move => move.to);
        return destinations.indexOf(this.to.id) !== -1;
    }


};

/**
 * The board for who does not see it, and for who plays from the keyboard
 * @module services/AccessibilityService
 * @since 2.5.0
 */

const FILES = 'abcdefgh';

/** Every word the board says. The option `labels` replaces some or all of them */
const LABELS = {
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

class AccessibilityService {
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

/**
 * The element of the board: its squares, its size and its colours
 * @module services/BoardService
 * @since 2.0.0
 */


const DEFAULT_SIZE = 400;

class BoardService {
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

/**
 * Service for managing coordinate conversions and board orientation
 * @module services/CoordinateService
 * @since 2.0.0
 */


/**
 * Service responsible for coordinate conversions and board orientation
 * @class
 */
class CoordinateService {
    /**
     * Creates a new CoordinateService instance
     * @param {ChessboardConfig} config - Board configuration
     */
    constructor(config) {
        this.config = config;
    }

    /**
     * Converts logical coordinates to real coordinates based on board orientation
     * @param {number} row - Row index (0-7)
     * @param {number} col - Column index (0-7)
     * @returns {Array<number>} Real coordinates [row, col] (1-8)
     */
    realCoord(row, col) {
        let realRow = row;
        let realCol = col;
        
        if (this.isWhiteOriented()) {
            realRow = 7 - row;
        } else {
            realCol = 7 - col;
        }
        
        return [realRow + 1, realCol + 1];
    }

    /**
     * Converts board coordinates to square ID
     * @param {number} row - Row index (0-7)
     * @param {number} col - Column index (0-7)
     * @returns {string} Square ID (e.g., 'e4')
     */
    getSquareID(row, col) {
        row = parseInt(row);
        col = parseInt(col);
        
        if (this.isWhiteOriented()) {
            row = 8 - row;
            col = col + 1;
        } else {
            row = row + 1;
            col = 8 - col;
        }
        
        if (col < 1 || col > 8 || row < 1 || row > 8) {
            throw new ValidationError(
                `Invalid board coordinates: row=${row}, col=${col}`,
                'coordinates',
                { row, col }
            );
        }
        
        const letter = BOARD_LETTERS[col - 1];
        return letter + row;
    }

    /**
     * Converts square ID to board coordinates
     * @param {string} squareId - Square ID (e.g., 'e4')
     * @returns {Array<number>} Board coordinates [row, col] (0-7)
     */
    getCoordinatesFromSquareID(squareId) {
        if (typeof squareId !== 'string' || squareId.length !== 2) {
            throw new ValidationError(
                ERROR_MESSAGES.invalid_square + squareId,
                'squareId',
                squareId
            );
        }
        
        const letter = squareId[0];
        const number = parseInt(squareId[1]);
        
        const col = BOARD_LETTERS.indexOf(letter);
        if (col === -1) {
            throw new ValidationError(
                ERROR_MESSAGES.invalid_square + squareId,
                'squareId',
                squareId
            );
        }
        
        if (number < 1 || number > 8) {
            throw new ValidationError(
                ERROR_MESSAGES.invalid_square + squareId,
                'squareId',
                squareId
            );
        }
        
        let row, boardCol;
        
        if (this.isWhiteOriented()) {
            row = 8 - number;
            boardCol = col;
        } else {
            row = number - 1;
            boardCol = 7 - col;
        }
        
        return [row, boardCol];
    }

    /**
     * Converts pixel coordinates to square ID
     * @param {number} x - X coordinate in pixels
     * @param {number} y - Y coordinate in pixels
     * @param {HTMLElement} boardElement - Board DOM element
     * @returns {string|null} Square ID or null if outside board
     */
    pixelToSquareID(x, y, boardElement) {
        if (!boardElement) return null;
        
        const rect = boardElement.getBoundingClientRect();
        const { width, height } = rect;
        
        // Check if coordinates are within board bounds
        if (x < 0 || x >= width || y < 0 || y >= height) {
            return null;
        }
        
        const squareWidth = width / 8;
        const squareHeight = height / 8;
        
        const col = Math.floor(x / squareWidth);
        const row = Math.floor(y / squareHeight);
        
        // What is on the screen decides, not the orientation: flipMode "none" keeps the two apart
        const flipped = boardElement.classList.contains('flipped');
        return flipped ? BOARD_LETTERS[7 - col] + (row + 1) : BOARD_LETTERS[col] + (8 - row);
    }

    /**
     * Converts square ID to pixel coordinates
     * @param {string} squareId - Square ID (e.g., 'e4')
     * @param {HTMLElement} boardElement - Board DOM element
     * @returns {Object|null} Pixel coordinates {x, y} or null if invalid
     */
    squareIDToPixel(squareId, boardElement) {
        if (!boardElement) return null;
        
        try {
            const [row, col] = this.getCoordinatesFromSquareID(squareId);
            const rect = boardElement.getBoundingClientRect();
            const { width, height } = rect;
            
            const squareWidth = width / 8;
            const squareHeight = height / 8;
            
            const x = col * squareWidth;
            const y = row * squareHeight;
            
            return { x, y };
        } catch {
            return null;
        }
    }

    /**
     * Gets the center pixel coordinates of a square
     * @param {string} squareId - Square ID (e.g., 'e4')
     * @param {HTMLElement} boardElement - Board DOM element
     * @returns {Object|null} Center coordinates {x, y} or null if invalid
     */
    getSquareCenter(squareId, boardElement) {
        const coords = this.squareIDToPixel(squareId, boardElement);
        if (!coords) return null;
        
        const rect = boardElement.getBoundingClientRect();
        const squareWidth = rect.width / 8;
        const squareHeight = rect.height / 8;
        
        return {
            x: coords.x + squareWidth / 2,
            y: coords.y + squareHeight / 2
        };
    }

    /**
     * Calculates the distance between two squares
     * @param {string} fromSquare - Source square ID
     * @param {string} toSquare - Target square ID
     * @returns {number} Distance between squares
     */
    getSquareDistance(fromSquare, toSquare) {
        try {
            const [fromRow, fromCol] = this.getCoordinatesFromSquareID(fromSquare);
            const [toRow, toCol] = this.getCoordinatesFromSquareID(toSquare);
            
            const rowDiff = Math.abs(toRow - fromRow);
            const colDiff = Math.abs(toCol - fromCol);
            
            return Math.sqrt(rowDiff * rowDiff + colDiff * colDiff);
        } catch {
            return 0;
        }
    }

    /**
     * Checks if the board is oriented from white's perspective
     * @returns {boolean} True if white-oriented
     */
    isWhiteOriented() {
        return this.config.orientation === 'w';
    }

    /**
     * Checks if the board is oriented from black's perspective
     * @returns {boolean} True if black-oriented
     */
    isBlackOriented() {
        return this.config.orientation === 'b';
    }

    /**
     * Flips the board orientation
     */
    flipOrientation() {
        this.config.orientation = this.isWhiteOriented() ? 'b' : 'w';
    }

    /**
     * Gets the current orientation
     * @returns {string} Current orientation ('w' or 'b')
     */
    getOrientation() {
        return this.config.orientation;
    }

    /**
     * Sets the orientation
     * @param {string} orientation - New orientation ('w', 'b', 'white', 'black')
     */
    setOrientation(orientation) {
        // Normalize orientation
        const normalizedOrientation = orientation === 'white' ? 'w' : 
                                     orientation === 'black' ? 'b' : orientation;
        
        if (normalizedOrientation !== 'w' && normalizedOrientation !== 'b') {
            throw new ValidationError(
                ERROR_MESSAGES.invalid_orientation + orientation,
                'orientation',
                orientation
            );
        }
        
        this.config.orientation = normalizedOrientation;
    }

    /**
     * Gets all square IDs in order
     * @returns {Array<string>} Array of all square IDs
     */
    getAllSquareIDs() {
        const squares = [];
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                squares.push(this.getSquareID(row, col));
            }
        }
        
        return squares;
    }

    /**
     * Gets squares in a specific rank (row)
     * @param {number} rank - Rank number (1-8)
     * @returns {Array<string>} Array of square IDs in the rank
     */
    getSquaresByRank(rank) {
        if (rank < 1 || rank > 8) {
            throw new ValidationError(
                `Invalid rank: ${rank}`,
                'rank',
                rank
            );
        }
        
        const squares = [];
        
        for (let col = 0; col < 8; col++) {
            const row = this.isWhiteOriented() ? 8 - rank : rank - 1;
            squares.push(this.getSquareID(row, col));
        }
        
        return squares;
    }

    /**
     * Gets squares in a specific file (column)
     * @param {string} file - File letter (a-h)
     * @returns {Array<string>} Array of square IDs in the file
     */
    getSquaresByFile(file) {
        const col = BOARD_LETTERS.indexOf(file);
        if (col === -1) {
            throw new ValidationError(
                `Invalid file: ${file}`,
                'file',
                file
            );
        }
        
        const squares = [];
        
        for (let row = 0; row < 8; row++) {
            squares.push(this.getSquareID(row, col));
        }
        
        return squares;
    }
}

/**
 * What a hand does on the board: clicks, drags with a mouse or a finger, keys
 * @module services/EventService
 * @since 2.0.0
 */


/** Pixels a piece has to be moved by before it leaves its square. A finger is less steady than a mouse */
const SLIP = { mouse: 3, touch: 8 };

/** The colour of what is drawn with the right button, as on Lichess */
const penColor = ({ shiftKey, ctrlKey, altKey, metaKey }) => {
    const first = shiftKey || ctrlKey;
    const second = altKey || metaKey;
    return first && second ? 'yellow' : second ? 'blue' : first ? 'red' : 'green';
};

class EventService {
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
        } else if (this.moveService.requiresPromotion(new Move$1(from, to))) {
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
        const move = new Move$1(from, to);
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

/**
 * Service for managing chess moves and move validation
 * @module services/MoveService
 * @since 2.0.0
 */


/**
 * Service responsible for move management and validation
 * @class
 */
class MoveService {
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
        if (move instanceof Move$1) {
            return move;
        }
        
        if (typeof move === 'string' && move.length >= 4) {
            const fromId = move.slice(0, 2);
            const toId = move.slice(2, 4);
            const promotion = move.slice(4, 5) || null;
            
            if (!squares[fromId] || !squares[toId]) {
                throw new MoveError(ERROR_MESSAGES.invalid_move_format, fromId, toId);
            }
            
            return new Move$1(squares[fromId], squares[toId], promotion);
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

/**
 * How the pieces move, as keyframes.
 *
 * A piece is put on its square first and the movement is only drawn: each set of frames starts away from the
 * square and ends on it. So the page is right at any moment, and a movement can be cut short with no repair.
 * @module utils/motion
 */

const DECELERATE = 'cubic-bezier(0.33, 1, 0.68, 1)';
const ACCELERATE = 'cubic-bezier(0.32, 0, 0.67, 0)';
const SPRING = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

const EASINGS = {
    ease: DECELERATE,
    linear: 'linear',
    'ease-in': ACCELERATE,
    'ease-out': DECELERATE,
    'ease-in-out': 'cubic-bezier(0.65, 0, 0.35, 1)'
};

/** Slow at both ends, for the curves whose height is in the frames */
const smooth = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function curve(dx, dy, steps, height, scale) {
    return Array.from({ length: steps + 1 }, (_, i) => {
        const t = i / steps;
        const left = 1 - smooth(t);
        return { transform: `translate(${dx * left}px, ${dy * left - height(t)}px) scale(${1 + scale(t)})` };
    });
}

/**
 * The way to a square
 * @param {string} style - slide, arc, hop, fade
 * @param {number} dx - Where the piece comes from, in pixels to the right of its square
 * @param {number} dy - The same, downwards
 * @param {{ easing: string, arcHeight: number }} options
 * @returns {{ frames: Object[], easing: string }}
 */
function travel(style, dx, dy, { easing = 'ease', arcHeight = 0.3 } = {}) {
    const from = `translate(${dx}px, ${dy}px)`;
    const lift = Math.hypot(dx, dy) * arcHeight;
    switch (style) {
        case 'arc':
            return { frames: curve(dx, dy, 10, (t) => lift * 4 * t * (1 - t), () => 0), easing: 'linear' };
        case 'hop':
            return {
                frames: curve(dx, dy, 12, (t) => lift * 1.2 * Math.sin(t * Math.PI), (t) => 0.03 * Math.sin(t * Math.PI)),
                easing: DECELERATE
            };
        case 'fade':
            return {
                frames: [
                    { transform: from, opacity: 1, offset: 0 },
                    { transform: `${from} scale(0.95)`, opacity: 0, offset: 0.5 },
                    { transform: 'scale(0.95)', opacity: 0, offset: 0.5 },
                    { transform: 'none', opacity: 1, offset: 1 }
                ],
                easing: 'linear'
            };
        default:
            return { frames: [{ transform: from }, { transform: 'none' }], easing: EASINGS[easing] || DECELERATE };
    }
}

/** A piece that enters the board */
const APPEAR = {
    fade: { frames: [{ opacity: 0, transform: 'scale(0.95)' }, { opacity: 1, transform: 'none' }], easing: DECELERATE },
    pulse: {
        frames: [
            { opacity: 0, transform: 'scale(0.6)', offset: 0 },
            { opacity: 1, transform: 'scale(1.12)', offset: 0.3 },
            { opacity: 1, transform: 'scale(0.92)', offset: 0.55 },
            { opacity: 1, transform: 'scale(1.06)', offset: 0.8 },
            { opacity: 1, transform: 'scale(1)', offset: 1 }
        ],
        easing: DECELERATE
    },
    pop: {
        frames: [
            { opacity: 0, transform: 'scale(0)', offset: 0 },
            { opacity: 1, transform: 'scale(1.15)', offset: 0.6 },
            { opacity: 1, transform: 'scale(1)', offset: 1 }
        ],
        easing: SPRING
    },
    drop: {
        frames: [
            { opacity: 0, transform: 'translateY(-15px) scale(0.95)', offset: 0 },
            { opacity: 1, transform: 'translateY(3px) scale(1.02)', offset: 0.5 },
            { opacity: 1, transform: 'translateY(-1px)', offset: 0.75 },
            { opacity: 1, transform: 'none', offset: 1 }
        ],
        easing: DECELERATE
    }
};

/** A piece that leaves it */
const LEAVE = {
    fade: { frames: [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.9)' }], easing: DECELERATE },
    shrink: {
        frames: [
            { opacity: 1, transform: 'scale(1)', offset: 0 },
            { opacity: 0.6, transform: 'scale(0.7)', offset: 0.6 },
            { opacity: 0, transform: 'scale(0)', offset: 1 }
        ],
        easing: ACCELERATE
    },
    explode: {
        frames: [
            { opacity: 1, transform: 'scale(1)', offset: 0 },
            { opacity: 0.5, transform: 'scale(1.15)', offset: 0.5 },
            { opacity: 0, transform: 'scale(1.25)', offset: 1 }
        ],
        easing: DECELERATE
    }
};

/** What a piece does once it has arrived */
const LAND = {
    bounce: {
        frames: [{ transform: 'none' }, { transform: 'translateY(-5px)', offset: 0.4 }, { transform: 'none' }],
        easing: DECELERATE
    },
    pulse: { frames: [{ transform: 'none' }, { transform: 'scale(1.08)' }, { transform: 'none' }], easing: SPRING },
    settle: { frames: [{ transform: 'scale(1.02)' }, { transform: 'none' }], easing: DECELERATE }
};

/**
 * Plays some frames on an element. Where there are none to play, in jsdom for one, nothing happens
 * @param {HTMLElement} element
 * @param {{ frames: Object[], easing: string }} motion
 * @param {number} duration
 * @param {number} [delay]
 * @param {'backwards'|'both'} [fill] - 'both' for a piece that must stay out of sight at the end
 * @returns {Animation|null}
 */
function play(element, motion, duration, delay = 0, fill = 'backwards') {
    if (!motion || duration <= 0 || !element.animate) return null;
    return element.animate(motion.frames, { duration, delay, easing: motion.easing, fill });
}

/** The visitor asked the system for less motion */
function prefersStillness() {
    return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * The pieces on the page: their pictures, and the way from one position to the next
 * @module services/PieceService
 * @since 2.0.0
 */


/** One piece at a time, in "sequential" */
const steps = (config) => (config.animationStyle === 'sequential' ? config.moveTime : config.simultaneousAnimationDelay);

class PieceService {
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

/**
 * @license
 * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice,
 *    this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the documentation
 *    and/or other materials provided with the distribution.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 * POSSIBILITY OF SUCH DAMAGE.
 *
 * This copy has a few changes, for the variants to build on: `outcome()`, the hooks `_castlings`, `_pseudo`,
 * `_isLegal`, `_canLeap`, `_castlingField` and `_suffix`, and moves that drop a piece on the board.
 */
const WHITE = 'w';
const BLACK = 'b';
const PAWN = 'p';
const KNIGHT = 'n';
const BISHOP = 'b';
const ROOK = 'r';
const QUEEN = 'q';
const KING = 'k';
const DEFAULT_POSITION = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
class Move {
    color;
    from;
    to;
    piece;
    captured;
    promotion;
    /**
     * @deprecated This field is deprecated and will be removed in version 2.0.0.
     * Please use move descriptor functions instead: `isCapture`, `isPromotion`,
     * `isEnPassant`, `isKingsideCastle`, `isQueensideCastle`, `isCastle`, and
     * `isBigPawn`
     */
    flags;
    san;
    lan;
    before;
    after;
    constructor(chess, internal) {
        const { color, piece, to, flags, captured, promotion } = internal;
        const fromAlgebraic = origin(internal);
        const toAlgebraic = algebraic(to);
        this.color = color;
        this.piece = piece;
        this.from = fromAlgebraic;
        this.to = toAlgebraic;
        /*
         * HACK: The chess['_method']() calls below invoke private methods in the
         * Chess class to generate SAN and FEN. It's a bit of a hack, but makes the
         * code cleaner elsewhere.
         */
        this.san = chess['_moveToSan'](internal, chess['_moves']({ legal: true }));
        this.lan = fromAlgebraic + toAlgebraic;
        this.before = chess.fen();
        // Generate the FEN for the 'after' key
        chess['_makeMove'](internal);
        this.after = chess.fen();
        chess['_undoMove']();
        // Build the text representation of the move flags
        this.flags = '';
        for (const flag in BITS) {
            if (BITS[flag] & flags) {
                this.flags += FLAGS[flag];
            }
        }
        if (captured) {
            this.captured = captured;
        }
        if (promotion) {
            this.promotion = promotion;
            this.lan += promotion;
        }
    }
    isCapture() {
        return this.flags.indexOf(FLAGS['CAPTURE']) > -1;
    }
    isPromotion() {
        return this.flags.indexOf(FLAGS['PROMOTION']) > -1;
    }
    isEnPassant() {
        return this.flags.indexOf(FLAGS['EP_CAPTURE']) > -1;
    }
    isKingsideCastle() {
        return this.flags.indexOf(FLAGS['KSIDE_CASTLE']) > -1;
    }
    isQueensideCastle() {
        return this.flags.indexOf(FLAGS['QSIDE_CASTLE']) > -1;
    }
    isBigPawn() {
        return this.flags.indexOf(FLAGS['BIG_PAWN']) > -1;
    }
}
const EMPTY = -1;
const FLAGS = {
    NORMAL: 'n',
    CAPTURE: 'c',
    BIG_PAWN: 'b',
    EP_CAPTURE: 'e',
    PROMOTION: 'p',
    KSIDE_CASTLE: 'k',
    QSIDE_CASTLE: 'q',
};
const BITS = {
    NORMAL: 1,
    CAPTURE: 2,
    BIG_PAWN: 4,
    EP_CAPTURE: 8,
    PROMOTION: 16,
    KSIDE_CASTLE: 32,
    QSIDE_CASTLE: 64,
};
/*
 * NOTES ABOUT 0x88 MOVE GENERATION ALGORITHM
 * ----------------------------------------------------------------------------
 * From https://github.com/jhlywa/chess.js/issues/230
 *
 * A lot of people are confused when they first see the internal representation
 * of chess.js. It uses the 0x88 Move Generation Algorithm which internally
 * stores the board as an 8x16 array. This is purely for efficiency but has a
 * couple of interesting benefits:
 *
 * 1. 0x88 offers a very inexpensive "off the board" check. Bitwise AND (&) any
 *    square with 0x88, if the result is non-zero then the square is off the
 *    board. For example, assuming a knight square A8 (0 in 0x88 notation),
 *    there are 8 possible directions in which the knight can move. These
 *    directions are relative to the 8x16 board and are stored in the
 *    PIECE_OFFSETS map. One possible move is A8 - 18 (up one square, and two
 *    squares to the left - which is off the board). 0 - 18 = -18 & 0x88 = 0x88
 *    (because of two-complement representation of -18). The non-zero result
 *    means the square is off the board and the move is illegal. Take the
 *    opposite move (from A8 to C7), 0 + 18 = 18 & 0x88 = 0. A result of zero
 *    means the square is on the board.
 *
 * 2. The relative distance (or difference) between two squares on a 8x16 board
 *    is unique and can be used to inexpensively determine if a piece on a
 *    square can attack any other arbitrary square. For example, let's see if a
 *    pawn on E7 can attack E2. The difference between E7 (20) - E2 (100) is
 *    -80. We add 119 to make the ATTACKS array index non-negative (because the
 *    worst case difference is A8 - H1 = -119). The ATTACKS array contains a
 *    bitmask of pieces that can attack from that distance and direction.
 *    ATTACKS[-80 + 119=39] gives us 24 or 0b11000 in binary. Look at the
 *    PIECE_MASKS map to determine the mask for a given piece type. In our pawn
 *    example, we would check to see if 24 & 0x1 is non-zero, which it is
 *    not. So, naturally, a pawn on E7 can't attack a piece on E2. However, a
 *    rook can since 24 & 0x8 is non-zero. The only thing left to check is that
 *    there are no blocking pieces between E7 and E2. That's where the RAYS
 *    array comes in. It provides an offset (in this case 16) to add to E7 (20)
 *    to check for blocking pieces. E7 (20) + 16 = E6 (36) + 16 = E5 (52) etc.
 */
// prettier-ignore
// eslint-disable-next-line
const Ox88 = {
    a8: 0, b8: 1, c8: 2, d8: 3, e8: 4, f8: 5, g8: 6, h8: 7,
    a7: 16, b7: 17, c7: 18, d7: 19, e7: 20, f7: 21, g7: 22, h7: 23,
    a6: 32, b6: 33, c6: 34, d6: 35, e6: 36, f6: 37, g6: 38, h6: 39,
    a5: 48, b5: 49, c5: 50, d5: 51, e5: 52, f5: 53, g5: 54, h5: 55,
    a4: 64, b4: 65, c4: 66, d4: 67, e4: 68, f4: 69, g4: 70, h4: 71,
    a3: 80, b3: 81, c3: 82, d3: 83, e3: 84, f3: 85, g3: 86, h3: 87,
    a2: 96, b2: 97, c2: 98, d2: 99, e2: 100, f2: 101, g2: 102, h2: 103,
    a1: 112, b1: 113, c1: 114, d1: 115, e1: 116, f1: 117, g1: 118, h1: 119
};
const PAWN_OFFSETS = {
    b: [16, 32, 17, 15],
    w: [-16, -32, -17, -15],
};
const PIECE_OFFSETS = {
    n: [-18, -33, -31, -14, 18, 33, 31, 14],
    b: [-17, -15, 17, 15],
    r: [-16, 1, 16, -1],
    q: [-17, -16, -15, 1, 17, 16, 15, -1],
    k: [-17, -16, -15, 1, 17, 16, 15, -1],
};
// prettier-ignore
const ATTACKS = [
    20, 0, 0, 0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 0, 20, 0,
    0, 20, 0, 0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 20, 0, 0,
    0, 0, 20, 0, 0, 0, 0, 24, 0, 0, 0, 0, 20, 0, 0, 0,
    0, 0, 0, 20, 0, 0, 0, 24, 0, 0, 0, 20, 0, 0, 0, 0,
    0, 0, 0, 0, 20, 0, 0, 24, 0, 0, 20, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 20, 2, 24, 2, 20, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 2, 53, 56, 53, 2, 0, 0, 0, 0, 0, 0,
    24, 24, 24, 24, 24, 24, 56, 0, 56, 24, 24, 24, 24, 24, 24, 0,
    0, 0, 0, 0, 0, 2, 53, 56, 53, 2, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 20, 2, 24, 2, 20, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 20, 0, 0, 24, 0, 0, 20, 0, 0, 0, 0, 0,
    0, 0, 0, 20, 0, 0, 0, 24, 0, 0, 0, 20, 0, 0, 0, 0,
    0, 0, 20, 0, 0, 0, 0, 24, 0, 0, 0, 0, 20, 0, 0, 0,
    0, 20, 0, 0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 20, 0, 0,
    20, 0, 0, 0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 0, 20
];
// prettier-ignore
const RAYS = [
    17, 0, 0, 0, 0, 0, 0, 16, 0, 0, 0, 0, 0, 0, 15, 0,
    0, 17, 0, 0, 0, 0, 0, 16, 0, 0, 0, 0, 0, 15, 0, 0,
    0, 0, 17, 0, 0, 0, 0, 16, 0, 0, 0, 0, 15, 0, 0, 0,
    0, 0, 0, 17, 0, 0, 0, 16, 0, 0, 0, 15, 0, 0, 0, 0,
    0, 0, 0, 0, 17, 0, 0, 16, 0, 0, 15, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 17, 0, 16, 0, 15, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 17, 16, 15, 0, 0, 0, 0, 0, 0, 0,
    1, 1, 1, 1, 1, 1, 1, 0, -1, -1, -1, -1, -1, -1, -1, 0,
    0, 0, 0, 0, 0, 0, -15, -16, -17, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, -15, 0, -16, 0, -17, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, -15, 0, 0, -16, 0, 0, -17, 0, 0, 0, 0, 0,
    0, 0, 0, -15, 0, 0, 0, -16, 0, 0, 0, -17, 0, 0, 0, 0,
    0, 0, -15, 0, 0, 0, 0, -16, 0, 0, 0, 0, -17, 0, 0, 0,
    0, -15, 0, 0, 0, 0, 0, -16, 0, 0, 0, 0, 0, -17, 0, 0,
    -15, 0, 0, 0, 0, 0, 0, -16, 0, 0, 0, 0, 0, 0, -17
];
const PIECE_MASKS = { p: 0x1, n: 0x2, b: 0x4, r: 0x8, q: 0x10, k: 0x20 };
const SYMBOLS = 'pnbrqkPNBRQK';
const PROMOTIONS = [KNIGHT, BISHOP, ROOK, QUEEN];
const RANK_1 = 7;
const RANK_2 = 6;
/*
 * const RANK_3 = 5
 * const RANK_4 = 4
 * const RANK_5 = 3
 * const RANK_6 = 2
 */
const RANK_7 = 1;
const RANK_8 = 0;
const SIDES = {
    [KING]: BITS.KSIDE_CASTLE,
    [QUEEN]: BITS.QSIDE_CASTLE,
};
const ROOKS = {
    w: [
        { square: Ox88.a1, flag: BITS.QSIDE_CASTLE },
        { square: Ox88.h1, flag: BITS.KSIDE_CASTLE },
    ],
    b: [
        { square: Ox88.a8, flag: BITS.QSIDE_CASTLE },
        { square: Ox88.h8, flag: BITS.KSIDE_CASTLE },
    ],
};
const SECOND_RANK = { b: RANK_7, w: RANK_2 };
const TERMINATION_MARKERS = ['1-0', '0-1', '1/2-1/2', '*'];
// Extracts the zero-based rank of an 0x88 square.
function rank(square) {
    return square >> 4;
}
// Extracts the zero-based file of an 0x88 square.
function file(square) {
    return square & 0xf;
}
function isDigit(c) {
    return '0123456789'.indexOf(c) !== -1;
}
// Converts a 0x88 square to algebraic notation.
function algebraic(square) {
    const f = file(square);
    const r = rank(square);
    return ('abcdefgh'.substring(f, f + 1) +
        '87654321'.substring(r, r + 1));
}
// Where a move comes from: a square, or "N@" for a knight that is dropped
function origin(move) {
    return move.drop ? `${move.piece.toUpperCase()}@` : algebraic(move.from);
}
function swapColor(color) {
    return color === WHITE ? BLACK : WHITE;
}
function validateFen(fen) {
    // 1st criterion: 6 space-seperated fields?
    const tokens = fen.split(/\s+/);
    if (tokens.length !== 6) {
        return {
            ok: false,
            error: 'Invalid FEN: must contain six space-delimited fields',
        };
    }
    // 2nd criterion: move number field is a integer value > 0?
    const moveNumber = parseInt(tokens[5], 10);
    if (isNaN(moveNumber) || moveNumber <= 0) {
        return {
            ok: false,
            error: 'Invalid FEN: move number must be a positive integer',
        };
    }
    // 3rd criterion: half move counter is an integer >= 0?
    const halfMoves = parseInt(tokens[4], 10);
    if (isNaN(halfMoves) || halfMoves < 0) {
        return {
            ok: false,
            error: 'Invalid FEN: half move counter number must be a non-negative integer',
        };
    }
    // 4th criterion: 4th field is a valid e.p.-string?
    if (!/^(-|[abcdefgh][36])$/.test(tokens[3])) {
        return { ok: false, error: 'Invalid FEN: en-passant square is invalid' };
    }
    // 5th criterion: 3th field is a valid castle-string?
    if (/[^kKqQ-]/.test(tokens[2])) {
        return { ok: false, error: 'Invalid FEN: castling availability is invalid' };
    }
    // 6th criterion: 2nd field is "w" (white) or "b" (black)?
    if (!/^(w|b)$/.test(tokens[1])) {
        return { ok: false, error: 'Invalid FEN: side-to-move is invalid' };
    }
    // 7th criterion: 1st field contains 8 rows?
    const rows = tokens[0].split('/');
    if (rows.length !== 8) {
        return {
            ok: false,
            error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows",
        };
    }
    // 8th criterion: every row is valid?
    for (let i = 0; i < rows.length; i++) {
        // check for right sum of fields AND not two numbers in succession
        let sumFields = 0;
        let previousWasNumber = false;
        for (let k = 0; k < rows[i].length; k++) {
            if (isDigit(rows[i][k])) {
                if (previousWasNumber) {
                    return {
                        ok: false,
                        error: 'Invalid FEN: piece data is invalid (consecutive number)',
                    };
                }
                sumFields += parseInt(rows[i][k], 10);
                previousWasNumber = true;
            }
            else {
                if (!/^[prnbqkPRNBQK]$/.test(rows[i][k])) {
                    return {
                        ok: false,
                        error: 'Invalid FEN: piece data is invalid (invalid piece)',
                    };
                }
                sumFields += 1;
                previousWasNumber = false;
            }
        }
        if (sumFields !== 8) {
            return {
                ok: false,
                error: 'Invalid FEN: piece data is invalid (too many squares in rank)',
            };
        }
    }
    // 9th criterion: is en-passant square legal?
    if ((tokens[3][1] == '3' && tokens[1] == 'w') ||
        (tokens[3][1] == '6' && tokens[1] == 'b')) {
        return { ok: false, error: 'Invalid FEN: illegal en-passant square' };
    }
    // 10th criterion: does chess position contain exact two kings?
    const kings = [
        { color: 'white', regex: /K/g },
        { color: 'black', regex: /k/g },
    ];
    for (const { color, regex } of kings) {
        if (!regex.test(tokens[0])) {
            return { ok: false, error: `Invalid FEN: missing ${color} king` };
        }
        if ((tokens[0].match(regex) || []).length > 1) {
            return { ok: false, error: `Invalid FEN: too many ${color} kings` };
        }
    }
    // 11th criterion: are any pawns on the first or eighth rows?
    if (Array.from(rows[0] + rows[7]).some((char) => char.toUpperCase() === 'P')) {
        return {
            ok: false,
            error: 'Invalid FEN: some pawns are on the edge rows',
        };
    }
    return { ok: true };
}
// this function is used to uniquely identify ambiguous moves
function getDisambiguator(move, moves) {
    const from = move.from;
    const to = move.to;
    const piece = move.piece;
    let ambiguities = 0;
    let sameRank = 0;
    let sameFile = 0;
    for (let i = 0, len = moves.length; i < len; i++) {
        const ambigFrom = moves[i].from;
        const ambigTo = moves[i].to;
        const ambigPiece = moves[i].piece;
        /*
         * if a move of the same piece type ends on the same to square, we'll need
         * to add a disambiguator to the algebraic notation
         */
        if (piece === ambigPiece && from !== ambigFrom && to === ambigTo) {
            ambiguities++;
            if (rank(from) === rank(ambigFrom)) {
                sameRank++;
            }
            if (file(from) === file(ambigFrom)) {
                sameFile++;
            }
        }
    }
    if (ambiguities > 0) {
        if (sameRank > 0 && sameFile > 0) {
            /*
             * if there exists a similar moving piece on the same rank and file as
             * the move in question, use the square as the disambiguator
             */
            return algebraic(from);
        }
        else if (sameFile > 0) {
            /*
             * if the moving piece rests on the same file, use the rank symbol as the
             * disambiguator
             */
            return algebraic(from).charAt(1);
        }
        else {
            // else use the file symbol
            return algebraic(from).charAt(0);
        }
    }
    return '';
}
function addMove(moves, color, from, to, piece, captured = undefined, flags = BITS.NORMAL) {
    const r = rank(to);
    if (piece === PAWN && (r === RANK_1 || r === RANK_8)) {
        for (let i = 0; i < PROMOTIONS.length; i++) {
            const promotion = PROMOTIONS[i];
            moves.push({
                color,
                from,
                to,
                piece,
                captured,
                promotion,
                flags: flags | BITS.PROMOTION,
            });
        }
    }
    else {
        moves.push({
            color,
            from,
            to,
            piece,
            captured,
            flags,
        });
    }
}
function inferPieceType(san) {
    let pieceType = san.charAt(0);
    if (pieceType >= 'a' && pieceType <= 'h') {
        const matches = san.match(/[a-h]\d.*[a-h]\d/);
        if (matches) {
            return undefined;
        }
        return PAWN;
    }
    pieceType = pieceType.toLowerCase();
    if (pieceType === 'o') {
        return KING;
    }
    return pieceType;
}
// parses all of the decorators out of a SAN string
function strippedSan(move) {
    return move.replace(/=/, '').replace(/[+#]?[?!]*$/, '');
}
function trimFen(fen) {
    /*
     * remove last two fields in FEN string as they're not needed when checking
     * for repetition
     */
    return fen.split(' ').slice(0, -2).join(' ');
}
class Chess {
    _board = new Array(128);
    _turn = WHITE;
    _header = {};
    _kings = { w: EMPTY, b: EMPTY };
    _epSquare = -1;
    _halfMoves = 0;
    _moveNumber = 0;
    _history = [];
    _comments = {};
    _castling = { w: 0, b: 0 };
    // tracks number of times a position has been seen for repetition checking
    _positionCount = {};
    constructor(fen = DEFAULT_POSITION) {
        this.load(fen);
    }
    clear({ preserveHeaders = false } = {}) {
        this._board = new Array(128);
        this._kings = { w: EMPTY, b: EMPTY };
        this._turn = WHITE;
        this._castling = { w: 0, b: 0 };
        this._epSquare = EMPTY;
        this._halfMoves = 0;
        this._moveNumber = 1;
        this._history = [];
        this._comments = {};
        this._header = preserveHeaders ? this._header : {};
        this._positionCount = {};
        /*
         * Delete the SetUp and FEN headers (if preserved), the board is empty and
         * these headers don't make sense in this state. They'll get added later
         * via .load() or .put()
         */
        delete this._header['SetUp'];
        delete this._header['FEN'];
    }
    load(fen, { skipValidation = false, preserveHeaders = false } = {}) {
        let tokens = fen.split(/\s+/);
        // append commonly omitted fen tokens
        if (tokens.length >= 2 && tokens.length < 6) {
            const adjustments = ['-', '-', '0', '1'];
            fen = tokens.concat(adjustments.slice(-(6 - tokens.length))).join(' ');
        }
        tokens = fen.split(/\s+/);
        if (!skipValidation) {
            const { ok, error } = validateFen(fen);
            if (!ok) {
                throw new Error(error);
            }
        }
        const position = tokens[0];
        let square = 0;
        this.clear({ preserveHeaders });
        for (let i = 0; i < position.length; i++) {
            const piece = position.charAt(i);
            if (piece === '/') {
                square += 8;
            }
            else if (isDigit(piece)) {
                square += parseInt(piece, 10);
            }
            else {
                const color = piece < 'a' ? WHITE : BLACK;
                this._put({ type: piece.toLowerCase(), color }, algebraic(square));
                square++;
            }
        }
        this._turn = tokens[1];
        if (tokens[2].indexOf('K') > -1) {
            this._castling.w |= BITS.KSIDE_CASTLE;
        }
        if (tokens[2].indexOf('Q') > -1) {
            this._castling.w |= BITS.QSIDE_CASTLE;
        }
        if (tokens[2].indexOf('k') > -1) {
            this._castling.b |= BITS.KSIDE_CASTLE;
        }
        if (tokens[2].indexOf('q') > -1) {
            this._castling.b |= BITS.QSIDE_CASTLE;
        }
        this._epSquare = tokens[3] === '-' ? EMPTY : Ox88[tokens[3]];
        this._halfMoves = parseInt(tokens[4], 10);
        this._moveNumber = parseInt(tokens[5], 10);
        this._updateSetup(fen);
        this._incPositionCount(fen);
    }
    fen() {
        let empty = 0;
        let fen = '';
        for (let i = Ox88.a8; i <= Ox88.h1; i++) {
            if (this._board[i]) {
                if (empty > 0) {
                    fen += empty;
                    empty = 0;
                }
                const { color, type: piece } = this._board[i];
                fen += color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
            }
            else {
                empty++;
            }
            if ((i + 1) & 0x88) {
                if (empty > 0) {
                    fen += empty;
                }
                if (i !== Ox88.h1) {
                    fen += '/';
                }
                empty = 0;
                i += 8;
            }
        }
        const castling = this._castlingField();
        let epSquare = '-';
        /*
         * only print the ep square if en passant is a valid move (pawn is present
         * and ep capture is not pinned)
         */
        if (this._epSquare !== EMPTY) {
            const bigPawnSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
            const squares = [bigPawnSquare + 1, bigPawnSquare - 1];
            for (const square of squares) {
                // is the square off the board?
                if (square & 0x88) {
                    continue;
                }
                const color = this._turn;
                // is there a pawn that can capture the epSquare?
                if (this._board[square]?.color === color &&
                    this._board[square]?.type === PAWN) {
                    // if the pawn makes an ep capture, does it leave it's king in check?
                    this._makeMove({
                        color,
                        from: square,
                        to: this._epSquare,
                        piece: PAWN,
                        captured: PAWN,
                        flags: BITS.EP_CAPTURE,
                    });
                    const isLegal = !this._isKingAttacked(color);
                    this._undoMove();
                    // if ep is legal, break and set the ep square in the FEN output
                    if (isLegal) {
                        epSquare = algebraic(this._epSquare);
                        break;
                    }
                }
            }
        }
        return [
            fen,
            this._turn,
            castling,
            epSquare,
            this._halfMoves,
            this._moveNumber,
        ].join(' ');
    }
    _castlingField() {
        const { w, b } = this._castling;
        return [[w & BITS.KSIDE_CASTLE, 'K'], [w & BITS.QSIDE_CASTLE, 'Q'], [b & BITS.KSIDE_CASTLE, 'k'], [b & BITS.QSIDE_CASTLE, 'q']]
            .map(([right, letter]) => (right ? letter : '')).join('') || '-';
    }
    /*
     * Called when the initial board setup is changed with put() or remove().
     * modifies the SetUp and FEN properties of the header object. If the FEN
     * is equal to the default position, the SetUp and FEN are deleted the setup
     * is only updated if history.length is zero, ie moves haven't been made.
     */
    _updateSetup(fen) {
        if (this._history.length > 0)
            return;
        if (fen !== DEFAULT_POSITION) {
            this._header['SetUp'] = '1';
            this._header['FEN'] = fen;
        }
        else {
            delete this._header['SetUp'];
            delete this._header['FEN'];
        }
    }
    reset() {
        this.load(DEFAULT_POSITION);
    }
    get(square) {
        return this._board[Ox88[square]];
    }
    put({ type, color }, square) {
        if (this._put({ type, color }, square)) {
            this._updateCastlingRights();
            this._updateEnPassantSquare();
            this._updateSetup(this.fen());
            return true;
        }
        return false;
    }
    _put({ type, color }, square) {
        // check for piece
        if (SYMBOLS.indexOf(type.toLowerCase()) === -1) {
            return false;
        }
        // check for valid square
        if (!(square in Ox88)) {
            return false;
        }
        const sq = Ox88[square];
        // don't let the user place more than one king
        if (type == KING &&
            !(this._kings[color] == EMPTY || this._kings[color] == sq)) {
            return false;
        }
        const currentPieceOnSquare = this._board[sq];
        // if one of the kings will be replaced by the piece from args, set the `_kings` respective entry to `EMPTY`
        if (currentPieceOnSquare && currentPieceOnSquare.type === KING) {
            this._kings[currentPieceOnSquare.color] = EMPTY;
        }
        this._board[sq] = { type: type, color: color };
        if (type === KING) {
            this._kings[color] = sq;
        }
        return true;
    }
    remove(square) {
        const piece = this.get(square);
        delete this._board[Ox88[square]];
        if (piece && piece.type === KING) {
            this._kings[piece.color] = EMPTY;
        }
        this._updateCastlingRights();
        this._updateEnPassantSquare();
        this._updateSetup(this.fen());
        return piece;
    }
    _updateCastlingRights() {
        const whiteKingInPlace = this._board[Ox88.e1]?.type === KING &&
            this._board[Ox88.e1]?.color === WHITE;
        const blackKingInPlace = this._board[Ox88.e8]?.type === KING &&
            this._board[Ox88.e8]?.color === BLACK;
        if (!whiteKingInPlace ||
            this._board[Ox88.a1]?.type !== ROOK ||
            this._board[Ox88.a1]?.color !== WHITE) {
            this._castling.w &= -65;
        }
        if (!whiteKingInPlace ||
            this._board[Ox88.h1]?.type !== ROOK ||
            this._board[Ox88.h1]?.color !== WHITE) {
            this._castling.w &= -33;
        }
        if (!blackKingInPlace ||
            this._board[Ox88.a8]?.type !== ROOK ||
            this._board[Ox88.a8]?.color !== BLACK) {
            this._castling.b &= -65;
        }
        if (!blackKingInPlace ||
            this._board[Ox88.h8]?.type !== ROOK ||
            this._board[Ox88.h8]?.color !== BLACK) {
            this._castling.b &= -33;
        }
    }
    _updateEnPassantSquare() {
        if (this._epSquare === EMPTY) {
            return;
        }
        const startSquare = this._epSquare + (this._turn === WHITE ? -16 : 16);
        const currentSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
        const attackers = [currentSquare + 1, currentSquare - 1];
        if (this._board[startSquare] !== null ||
            this._board[this._epSquare] !== null ||
            this._board[currentSquare]?.color !== swapColor(this._turn) ||
            this._board[currentSquare]?.type !== PAWN) {
            this._epSquare = EMPTY;
            return;
        }
        const canCapture = (square) => !(square & 0x88) &&
            this._board[square]?.color === this._turn &&
            this._board[square]?.type === PAWN;
        if (!attackers.some(canCapture)) {
            this._epSquare = EMPTY;
        }
    }
    _attacked(color, square, verbose) {
        const attackers = [];
        for (let i = Ox88.a8; i <= Ox88.h1; i++) {
            // did we run off the end of the board
            if (i & 0x88) {
                i += 7;
                continue;
            }
            // if empty square or wrong color
            if (this._board[i] === undefined || this._board[i].color !== color) {
                continue;
            }
            const piece = this._board[i];
            const difference = i - square;
            // skip - to/from square are the same
            if (difference === 0) {
                continue;
            }
            const index = difference + 119;
            if (ATTACKS[index] & PIECE_MASKS[piece.type]) {
                if (piece.type === PAWN) {
                    if ((difference > 0 && piece.color === WHITE) ||
                        (difference <= 0 && piece.color === BLACK)) {
                        if (!verbose) {
                            return true;
                        }
                        else {
                            attackers.push(algebraic(i));
                        }
                    }
                    continue;
                }
                // if the piece is a knight or a king
                if (piece.type === 'n' || piece.type === 'k') {
                    if (!verbose) {
                        return true;
                    }
                    else {
                        attackers.push(algebraic(i));
                        continue;
                    }
                }
                const offset = RAYS[index];
                let j = i + offset;
                let blocked = false;
                while (j !== square) {
                    if (this._board[j] != null) {
                        blocked = true;
                        break;
                    }
                    j += offset;
                }
                if (!blocked) {
                    if (!verbose) {
                        return true;
                    }
                    else {
                        attackers.push(algebraic(i));
                        continue;
                    }
                }
            }
        }
        if (verbose) {
            return attackers;
        }
        else {
            return false;
        }
    }
    attackers(square, attackedBy) {
        if (!attackedBy) {
            return this._attacked(this._turn, Ox88[square], true);
        }
        else {
            return this._attacked(attackedBy, Ox88[square], true);
        }
    }
    _isKingAttacked(color) {
        const square = this._kings[color];
        return square === -1 ? false : this._attacked(swapColor(color), square);
    }
    isAttacked(square, attackedBy) {
        return this._attacked(attackedBy, Ox88[square]);
    }
    isCheck() {
        return this._isKingAttacked(this._turn);
    }
    inCheck() {
        return this.isCheck();
    }
    isCheckmate() {
        return this.isCheck() && this._moves().length === 0;
    }
    isStalemate() {
        return !this.isCheck() && this._moves().length === 0;
    }
    isInsufficientMaterial() {
        /*
         * k.b. vs k.b. (of opposite colors) with mate in 1:
         * 8/8/8/8/1b6/8/B1k5/K7 b - - 0 1
         *
         * k.b. vs k.n. with mate in 1:
         * 8/8/8/8/1n6/8/B7/K1k5 b - - 2 1
         */
        const pieces = {
            b: 0,
            n: 0,
            r: 0,
            q: 0,
            k: 0,
            p: 0,
        };
        const bishops = [];
        let numPieces = 0;
        let squareColor = 0;
        for (let i = Ox88.a8; i <= Ox88.h1; i++) {
            squareColor = (squareColor + 1) % 2;
            if (i & 0x88) {
                i += 7;
                continue;
            }
            const piece = this._board[i];
            if (piece) {
                pieces[piece.type] = piece.type in pieces ? pieces[piece.type] + 1 : 1;
                if (piece.type === BISHOP) {
                    bishops.push(squareColor);
                }
                numPieces++;
            }
        }
        // k vs. k
        if (numPieces === 2) {
            return true;
        }
        else if (
            // k vs. kn .... or .... k vs. kb
            numPieces === 3 &&
            (pieces[BISHOP] === 1 || pieces[KNIGHT] === 1)) {
            return true;
        }
        else if (numPieces === pieces[BISHOP] + 2) {
            // kb vs. kb where any number of bishops are all on the same color
            let sum = 0;
            const len = bishops.length;
            for (let i = 0; i < len; i++) {
                sum += bishops[i];
            }
            if (sum === 0 || sum === len) {
                return true;
            }
        }
        return false;
    }
    isThreefoldRepetition() {
        return this._getPositionCount(this.fen()) >= 3;
    }
    isDrawByFiftyMoves() {
        return this._halfMoves >= 100; // 50 moves per side = 100 half moves
    }
    isDraw() {
        return (this.isDrawByFiftyMoves() ||
            this.isStalemate() ||
            this.isInsufficientMaterial() ||
            this.isThreefoldRepetition());
    }
    isGameOver() {
        return this.isCheckmate() || this.isStalemate() || this.isDraw();
    }
    /**
     * How the game ended, or null
     * @returns {{ winner: 'w'|'b'|null, reason: string }|null}
     */
    outcome() {
        if (this._moves().length === 0) {
            return this.isCheck() ? { winner: swapColor(this._turn), reason: 'checkmate' } : { winner: null, reason: 'stalemate' };
        }
        const draw = this.isInsufficientMaterial() ? 'insufficient material'
            : this.isThreefoldRepetition() ? 'threefold repetition'
                : this.isDrawByFiftyMoves() ? 'fifty moves' : null;
        return draw && { winner: null, reason: draw };
    }
    moves({ verbose = false, square = undefined, piece = undefined, } = {}) {
        const moves = this._moves({ square, piece });
        if (verbose) {
            return moves.map((move) => new Move(this, move));
        }
        else {
            return moves.map((move) => this._moveToSan(move, moves));
        }
    }
    _moves({ legal = true, piece = undefined, square = undefined, } = {}) {
        const forSquare = square ? square.toLowerCase() : undefined;
        const forPiece = piece?.toLowerCase();
        const moves = [];
        const us = this._turn;
        const them = swapColor(us);
        let firstSquare = Ox88.a8;
        let lastSquare = Ox88.h1;
        let singleSquare = false;
        // are we generating moves for a single square?
        if (forSquare) {
            // illegal square, return empty moves
            if (!(forSquare in Ox88)) {
                return [];
            }
            else {
                firstSquare = lastSquare = Ox88[forSquare];
                singleSquare = true;
            }
        }
        for (let from = firstSquare; from <= lastSquare; from++) {
            // did we run off the end of the board
            if (from & 0x88) {
                from += 7;
                continue;
            }
            // empty square or opponent, skip
            if (!this._board[from] || this._board[from].color === them) {
                continue;
            }
            const { type } = this._board[from];
            let to;
            if (type === PAWN) {
                if (forPiece && forPiece !== type)
                    continue;
                // single square, non-capturing
                to = from + PAWN_OFFSETS[us][0];
                if (!this._board[to]) {
                    addMove(moves, us, from, to, PAWN);
                    // double square
                    to = from + PAWN_OFFSETS[us][1];
                    if (this._canLeap(us, from) && !this._board[to]) {
                        addMove(moves, us, from, to, PAWN, undefined, BITS.BIG_PAWN);
                    }
                }
                // pawn captures
                for (let j = 2; j < 4; j++) {
                    to = from + PAWN_OFFSETS[us][j];
                    if (to & 0x88)
                        continue;
                    if (this._board[to]?.color === them) {
                        addMove(moves, us, from, to, PAWN, this._board[to].type, BITS.CAPTURE);
                    }
                    else if (to === this._epSquare) {
                        addMove(moves, us, from, to, PAWN, PAWN, BITS.EP_CAPTURE);
                    }
                }
            }
            else {
                if (forPiece && forPiece !== type)
                    continue;
                for (let j = 0, len = PIECE_OFFSETS[type].length; j < len; j++) {
                    const offset = PIECE_OFFSETS[type][j];
                    to = from;
                    while (true) {
                        to += offset;
                        if (to & 0x88)
                            break;
                        if (!this._board[to]) {
                            addMove(moves, us, from, to, type);
                        }
                        else {
                            // own color, stop loop
                            if (this._board[to].color === us)
                                break;
                            addMove(moves, us, from, to, type, this._board[to].type, BITS.CAPTURE);
                            break;
                        }
                        /* break, if knight or king */
                        if (type === KNIGHT || type === KING)
                            break;
                    }
                }
            }
        }
        /*
         * check for castling if we're:
         *   a) generating all moves, or
         *   b) doing single square move generation on the king's square
         */
        if (forPiece === undefined || forPiece === KING) {
            if (!singleSquare || lastSquare === this._kings[us]) {
                this._castlings(moves, us, them);
            }
        }
        this._pseudo(moves, us);
        /*
         * return all pseudo-legal moves (this includes moves that allow the king
         * to be captured)
         */
        if (!legal || this._kings[us] === -1) {
            return moves;
        }
        // filter out illegal moves
        const legalMoves = [];
        for (let i = 0, len = moves.length; i < len; i++) {
            this._makeMove(moves[i]);
            if (this._isLegal(us)) {
                legalMoves.push(moves[i]);
            }
            this._undoMove();
        }
        return legalMoves;
    }
    // Whether a pawn can move by two squares
    _canLeap(us, from) {
        return SECOND_RANK[us] === rank(from);
    }
    // A variant adds its own moves, and takes away those it does not have
    _pseudo() { }
    // Whether the move just made was allowed to this side
    _isLegal(us) {
        return !this._isKingAttacked(us);
    }
    _castlings(moves, us, them) {
        // king-side castling
        if (this._castling[us] & BITS.KSIDE_CASTLE) {
            const castlingFrom = this._kings[us];
            const castlingTo = castlingFrom + 2;
            if (!this._board[castlingFrom + 1] &&
                !this._board[castlingTo] &&
                !this._attacked(them, this._kings[us]) &&
                !this._attacked(them, castlingFrom + 1) &&
                !this._attacked(them, castlingTo)) {
                addMove(moves, us, this._kings[us], castlingTo, KING, undefined, BITS.KSIDE_CASTLE);
            }
        }
        // queen-side castling
        if (this._castling[us] & BITS.QSIDE_CASTLE) {
            const castlingFrom = this._kings[us];
            const castlingTo = castlingFrom - 2;
            if (!this._board[castlingFrom - 1] &&
                !this._board[castlingFrom - 2] &&
                !this._board[castlingFrom - 3] &&
                !this._attacked(them, this._kings[us]) &&
                !this._attacked(them, castlingFrom - 1) &&
                !this._attacked(them, castlingTo)) {
                addMove(moves, us, this._kings[us], castlingTo, KING, undefined, BITS.QSIDE_CASTLE);
            }
        }
    }
    move(move, { strict = false } = {}) {
        /*
         * The move function can be called with in the following parameters:
         *
         * .move('Nxb7')       <- argument is a case-sensitive SAN string
         *
         * .move({ from: 'h7', <- argument is a move object
         *         to :'h8',
         *         promotion: 'q' })
         *
         *
         * An optional strict argument may be supplied to tell chess.js to
         * strictly follow the SAN specification.
         */
        let moveObj = null;
        if (typeof move === 'string') {
            moveObj = this._moveFromSan(move, strict);
        }
        else if (typeof move === 'object') {
            const moves = this._moves();
            // convert the pretty move object to an ugly move object
            for (let i = 0, len = moves.length; i < len; i++) {
                if (move.from === origin(moves[i]) &&
                    move.to === algebraic(moves[i].to) &&
                    (!('promotion' in moves[i]) || move.promotion === moves[i].promotion)) {
                    moveObj = moves[i];
                    break;
                }
            }
        }
        // failed to find move
        if (!moveObj) {
            if (typeof move === 'string') {
                throw new Error(`Invalid move: ${move}`);
            }
            else {
                throw new Error(`Invalid move: ${JSON.stringify(move)}`);
            }
        }
        /*
         * need to make a copy of move because we can't generate SAN after the move
         * is made
         */
        const prettyMove = new Move(this, moveObj);
        this._makeMove(moveObj);
        this._incPositionCount(prettyMove.after);
        return prettyMove;
    }
    _push(move) {
        this._history.push({
            move,
            kings: { b: this._kings.b, w: this._kings.w },
            turn: this._turn,
            castling: { b: this._castling.b, w: this._castling.w },
            epSquare: this._epSquare,
            halfMoves: this._halfMoves,
            moveNumber: this._moveNumber,
        });
    }
    _makeMove(move) {
        const us = this._turn;
        const them = swapColor(us);
        this._push(move);
        this._board[move.to] = this._board[move.from];
        delete this._board[move.from];
        // if ep capture, remove the captured pawn
        if (move.flags & BITS.EP_CAPTURE) {
            if (this._turn === BLACK) {
                delete this._board[move.to - 16];
            }
            else {
                delete this._board[move.to + 16];
            }
        }
        // if pawn promotion, replace with new piece
        if (move.promotion) {
            this._board[move.to] = { type: move.promotion, color: us };
        }
        // if we moved the king
        if (this._board[move.to].type === KING) {
            this._kings[us] = move.to;
            // if we castled, move the rook next to the king
            if (move.flags & BITS.KSIDE_CASTLE) {
                const castlingTo = move.to - 1;
                const castlingFrom = move.to + 1;
                this._board[castlingTo] = this._board[castlingFrom];
                delete this._board[castlingFrom];
            }
            else if (move.flags & BITS.QSIDE_CASTLE) {
                const castlingTo = move.to + 1;
                const castlingFrom = move.to - 2;
                this._board[castlingTo] = this._board[castlingFrom];
                delete this._board[castlingFrom];
            }
            // turn off castling
            this._castling[us] = 0;
        }
        // turn off castling if we move a rook
        if (this._castling[us]) {
            for (let i = 0, len = ROOKS[us].length; i < len; i++) {
                if (move.from === ROOKS[us][i].square &&
                    this._castling[us] & ROOKS[us][i].flag) {
                    this._castling[us] ^= ROOKS[us][i].flag;
                    break;
                }
            }
        }
        // turn off castling if we capture a rook
        if (this._castling[them]) {
            for (let i = 0, len = ROOKS[them].length; i < len; i++) {
                if (move.to === ROOKS[them][i].square &&
                    this._castling[them] & ROOKS[them][i].flag) {
                    this._castling[them] ^= ROOKS[them][i].flag;
                    break;
                }
            }
        }
        // if big pawn move, update the en passant square
        if (move.flags & BITS.BIG_PAWN) {
            if (us === BLACK) {
                this._epSquare = move.to - 16;
            }
            else {
                this._epSquare = move.to + 16;
            }
        }
        else {
            this._epSquare = EMPTY;
        }
        // reset the 50 move counter if a pawn is moved or a piece is captured
        if (move.piece === PAWN) {
            this._halfMoves = 0;
        }
        else if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
            this._halfMoves = 0;
        }
        else {
            this._halfMoves++;
        }
        if (us === BLACK) {
            this._moveNumber++;
        }
        this._turn = them;
    }
    undo() {
        const move = this._undoMove();
        if (move) {
            const prettyMove = new Move(this, move);
            this._decPositionCount(prettyMove.after);
            return prettyMove;
        }
        return null;
    }
    _undoMove() {
        const old = this._history.pop();
        if (old === undefined) {
            return null;
        }
        const move = old.move;
        this._kings = old.kings;
        this._turn = old.turn;
        this._castling = old.castling;
        this._epSquare = old.epSquare;
        this._halfMoves = old.halfMoves;
        this._moveNumber = old.moveNumber;
        const us = this._turn;
        const them = swapColor(us);
        this._board[move.from] = this._board[move.to];
        this._board[move.from].type = move.piece; // to undo any promotions
        delete this._board[move.to];
        if (move.captured) {
            if (move.flags & BITS.EP_CAPTURE) {
                // en passant capture
                let index;
                if (us === BLACK) {
                    index = move.to - 16;
                }
                else {
                    index = move.to + 16;
                }
                this._board[index] = { type: PAWN, color: them };
            }
            else {
                // regular capture
                this._board[move.to] = { type: move.captured, color: them };
            }
        }
        if (move.flags & (BITS.KSIDE_CASTLE | BITS.QSIDE_CASTLE)) {
            let castlingTo, castlingFrom;
            if (move.flags & BITS.KSIDE_CASTLE) {
                castlingTo = move.to + 1;
                castlingFrom = move.to - 1;
            }
            else {
                castlingTo = move.to - 2;
                castlingFrom = move.to + 1;
            }
            this._board[castlingTo] = this._board[castlingFrom];
            delete this._board[castlingFrom];
        }
        return move;
    }
    pgn({ newline = '\n', maxWidth = 0, } = {}) {
        /*
         * using the specification from http://www.chessclub.com/help/PGN-spec
         * example for html usage: .pgn({ max_width: 72, newline_char: "<br />" })
         */
        const result = [];
        let headerExists = false;
        /* add the PGN header information */
        for (const i in this._header) {
            /*
             * TODO: order of enumerated properties in header object is not
             * guaranteed, see ECMA-262 spec (section 12.6.4)
             */
            result.push('[' + i + ' "' + this._header[i] + '"]' + newline);
            headerExists = true;
        }
        if (headerExists && this._history.length) {
            result.push(newline);
        }
        const appendComment = (moveString) => {
            const comment = this._comments[this.fen()];
            if (typeof comment !== 'undefined') {
                const delimiter = moveString.length > 0 ? ' ' : '';
                moveString = `${moveString}${delimiter}{${comment}}`;
            }
            return moveString;
        };
        // pop all of history onto reversed_history
        const reversedHistory = [];
        while (this._history.length > 0) {
            reversedHistory.push(this._undoMove());
        }
        const moves = [];
        let moveString = '';
        // special case of a commented starting position with no moves
        if (reversedHistory.length === 0) {
            moves.push(appendComment(''));
        }
        // build the list of moves.  a move_string looks like: "3. e3 e6"
        while (reversedHistory.length > 0) {
            moveString = appendComment(moveString);
            const move = reversedHistory.pop();
            // make TypeScript stop complaining about move being undefined
            if (!move) {
                break;
            }
            // if the position started with black to move, start PGN with #. ...
            if (!this._history.length && move.color === 'b') {
                const prefix = `${this._moveNumber}. ...`;
                // is there a comment preceding the first move?
                moveString = moveString ? `${moveString} ${prefix}` : prefix;
            }
            else if (move.color === 'w') {
                // store the previous generated move_string if we have one
                if (moveString.length) {
                    moves.push(moveString);
                }
                moveString = this._moveNumber + '.';
            }
            moveString =
                moveString + ' ' + this._moveToSan(move, this._moves({ legal: true }));
            this._makeMove(move);
        }
        // are there any other leftover moves?
        if (moveString.length) {
            moves.push(appendComment(moveString));
        }
        // is there a result?
        if (typeof this._header.Result !== 'undefined') {
            moves.push(this._header.Result);
        }
        /*
         * history should be back to what it was before we started generating PGN,
         * so join together moves
         */
        if (maxWidth === 0) {
            return result.join('') + moves.join(' ');
        }
        // TODO (jah): huh?
        const strip = function () {
            if (result.length > 0 && result[result.length - 1] === ' ') {
                result.pop();
                return true;
            }
            return false;
        };
        // NB: this does not preserve comment whitespace.
        const wrapComment = function (width, move) {
            for (const token of move.split(' ')) {
                if (!token) {
                    continue;
                }
                if (width + token.length > maxWidth) {
                    while (strip()) {
                        width--;
                    }
                    result.push(newline);
                    width = 0;
                }
                result.push(token);
                width += token.length;
                result.push(' ');
                width++;
            }
            if (strip()) {
                width--;
            }
            return width;
        };
        // wrap the PGN output at max_width
        let currentWidth = 0;
        for (let i = 0; i < moves.length; i++) {
            if (currentWidth + moves[i].length > maxWidth) {
                if (moves[i].includes('{')) {
                    currentWidth = wrapComment(currentWidth, moves[i]);
                    continue;
                }
            }
            // if the current move will push past max_width
            if (currentWidth + moves[i].length > maxWidth && i !== 0) {
                // don't end the line with whitespace
                if (result[result.length - 1] === ' ') {
                    result.pop();
                }
                result.push(newline);
                currentWidth = 0;
            }
            else if (i !== 0) {
                result.push(' ');
                currentWidth++;
            }
            result.push(moves[i]);
            currentWidth += moves[i].length;
        }
        return result.join('');
    }
    /*
     * @deprecated Use `setHeader` and `getHeaders` instead.
     */
    header(...args) {
        for (let i = 0; i < args.length; i += 2) {
            if (typeof args[i] === 'string' && typeof args[i + 1] === 'string') {
                this._header[args[i]] = args[i + 1];
            }
        }
        return this._header;
    }
    setHeader(key, value) {
        this._header[key] = value;
        return this._header;
    }
    removeHeader(key) {
        if (key in this._header) {
            delete this._header[key];
            return true;
        }
        return false;
    }
    getHeaders() {
        return this._header;
    }
    loadPgn(pgn, { strict = false, newlineChar = '\r?\n', } = {}) {
        function mask(str) {
            return str.replace(/\\/g, '\\');
        }
        function parsePgnHeader(header) {
            const headerObj = {};
            const headers = header.split(new RegExp(mask(newlineChar)));
            let key = '';
            let value = '';
            for (let i = 0; i < headers.length; i++) {
                const regex = /^\s*\[\s*([A-Za-z]+)\s*"(.*)"\s*\]\s*$/;
                key = headers[i].replace(regex, '$1');
                value = headers[i].replace(regex, '$2');
                if (key.trim().length > 0) {
                    headerObj[key] = value;
                }
            }
            return headerObj;
        }
        // strip whitespace from head/tail of PGN block
        pgn = pgn.trim();
        /*
         * RegExp to split header. Takes advantage of the fact that header and movetext
         * will always have a blank line between them (ie, two newline_char's). Handles
         * case where movetext is empty by matching newlineChar until end of string is
         * matched - effectively trimming from the end extra newlineChar.
         *
         * With default newline_char, will equal:
         * /^(\[((?:\r?\n)|.)*\])((?:\s*\r?\n){2}|(?:\s*\r?\n)*$)/
         */
        const headerRegex = new RegExp('^(\\[((?:' +
            mask(newlineChar) +
            ')|.)*\\])' +
            '((?:\\s*' +
            mask(newlineChar) +
            '){2}|(?:\\s*' +
            mask(newlineChar) +
            ')*$)');
        // If no header given, begin with moves.
        const headerRegexResults = headerRegex.exec(pgn);
        const headerString = headerRegexResults
            ? headerRegexResults.length >= 2
                ? headerRegexResults[1]
                : ''
            : '';
        // Put the board in the starting position
        this.reset();
        // parse PGN header
        const headers = parsePgnHeader(headerString);
        let fen = '';
        for (const key in headers) {
            // check to see user is including fen (possibly with wrong tag case)
            if (key.toLowerCase() === 'fen') {
                fen = headers[key];
            }
            this.header(key, headers[key]);
        }
        /*
         * the permissive parser should attempt to load a fen tag, even if it's the
         * wrong case and doesn't include a corresponding [SetUp "1"] tag
         */
        if (!strict) {
            if (fen) {
                this.load(fen, { preserveHeaders: true });
            }
        }
        else {
            /*
             * strict parser - load the starting position indicated by [Setup '1']
             * and [FEN position]
             */
            if (headers['SetUp'] === '1') {
                if (!('FEN' in headers)) {
                    throw new Error('Invalid PGN: FEN tag must be supplied with SetUp tag');
                }
                // don't clear the headers when loading
                this.load(headers['FEN'], { preserveHeaders: true });
            }
        }
        /*
         * NB: the regexes below that delete move numbers, recursive annotations,
         * and numeric annotation glyphs may also match text in comments. To
         * prevent this, we transform comments by hex-encoding them in place and
         * decoding them again after the other tokens have been deleted.
         *
         * While the spec states that PGN files should be ASCII encoded, we use
         * {en,de}codeURIComponent here to support arbitrary UTF8 as a convenience
         * for modern users
         */
        function toHex(s) {
            return Array.from(s)
                .map(function (c) {
                    /*
                     * encodeURI doesn't transform most ASCII characters, so we handle
                     * these ourselves
                     */
                    return c.charCodeAt(0) < 128
                        ? c.charCodeAt(0).toString(16)
                        : encodeURIComponent(c).replace(/%/g, '').toLowerCase();
                })
                .join('');
        }
        function fromHex(s) {
            return s.length == 0
                ? ''
                : decodeURIComponent('%' + (s.match(/.{1,2}/g) || []).join('%'));
        }
        const encodeComment = function (s) {
            s = s.replace(new RegExp(mask(newlineChar), 'g'), ' ');
            return `{${toHex(s.slice(1, s.length - 1))}}`;
        };
        const decodeComment = function (s) {
            if (s.startsWith('{') && s.endsWith('}')) {
                return fromHex(s.slice(1, s.length - 1));
            }
        };
        // delete header to get the moves
        let ms = pgn
            .replace(headerString, '')
            .replace(
                // encode comments so they don't get deleted below
                new RegExp(`({[^}]*})+?|;([^${mask(newlineChar)}]*)`, 'g'), function (_match, bracket, semicolon) {
                    return bracket !== undefined
                        ? encodeComment(bracket)
                        : ' ' + encodeComment(`{${semicolon.slice(1)}}`);
                })
            .replace(new RegExp(mask(newlineChar), 'g'), ' ');
        // delete recursive annotation variations
        const ravRegex = /(\([^()]+\))+?/g;
        while (ravRegex.test(ms)) {
            ms = ms.replace(ravRegex, '');
        }
        // delete move numbers
        ms = ms.replace(/\d+\.(\.\.)?/g, '');
        // delete ... indicating black to move
        ms = ms.replace(/\.\.\./g, '');
        /* delete numeric annotation glyphs */
        ms = ms.replace(/\$\d+/g, '');
        // trim and get array of moves
        let moves = ms.trim().split(new RegExp(/\s+/));
        // delete empty entries
        moves = moves.filter((move) => move !== '');
        let result = '';
        for (let halfMove = 0; halfMove < moves.length; halfMove++) {
            const comment = decodeComment(moves[halfMove]);
            if (comment !== undefined) {
                this._comments[this.fen()] = comment;
                continue;
            }
            const move = this._moveFromSan(moves[halfMove], strict);
            // invalid move
            if (move == null) {
                // was the move an end of game marker
                if (TERMINATION_MARKERS.indexOf(moves[halfMove]) > -1) {
                    result = moves[halfMove];
                }
                else {
                    throw new Error(`Invalid move in PGN: ${moves[halfMove]}`);
                }
            }
            else {
                // reset the end of game marker if making a valid move
                result = '';
                this._makeMove(move);
                this._incPositionCount(this.fen());
            }
        }
        /*
         * Per section 8.2.6 of the PGN spec, the Result tag pair must match match
         * the termination marker. Only do this when headers are present, but the
         * result tag is missing
         */
        if (result && Object.keys(this._header).length && !this._header['Result']) {
            this.header('Result', result);
        }
    }
    /*
     * Convert a move from 0x88 coordinates to Standard Algebraic Notation
     * (SAN)
     *
     * @param {boolean} strict Use the strict SAN parser. It will throw errors
     * on overly disambiguated moves (see below):
     *
     * r1bqkbnr/ppp2ppp/2n5/1B1pP3/4P3/8/PPPP2PP/RNBQK1NR b KQkq - 2 4
     * 4. ... Nge7 is overly disambiguated because the knight on c6 is pinned
     * 4. ... Ne7 is technically the valid SAN
     */
    _moveToSan(move, moves) {
        let output = '';
        if (move.drop) {
            output = `${move.piece === PAWN ? '' : move.piece.toUpperCase()}@${algebraic(move.to)}`;
        }
        else if (move.flags & BITS.KSIDE_CASTLE) {
            output = 'O-O';
        }
        else if (move.flags & BITS.QSIDE_CASTLE) {
            output = 'O-O-O';
        }
        else {
            if (move.piece !== PAWN) {
                const disambiguator = getDisambiguator(move, moves);
                output += move.piece.toUpperCase() + disambiguator;
            }
            if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
                if (move.piece === PAWN) {
                    output += algebraic(move.from)[0];
                }
                output += 'x';
            }
            output += algebraic(move.to);
            if (move.promotion) {
                output += '=' + move.promotion.toUpperCase();
            }
        }
        this._makeMove(move);
        output += this._suffix();
        this._undoMove();
        return output;
    }
    // What is written after a move that has just been made
    _suffix() {
        return this.isCheck() ? (this.isCheckmate() ? '#' : '+') : '';
    }
    // convert a move from Standard Algebraic Notation (SAN) to 0x88 coordinates
    _moveFromSan(move, strict = false) {
        // strip off any move decorations: e.g Nf3+?! becomes Nf3
        const cleanMove = strippedSan(move);
        let pieceType = inferPieceType(cleanMove);
        let moves = this._moves({ legal: true, piece: pieceType });
        // strict parser
        for (let i = 0, len = moves.length; i < len; i++) {
            if (cleanMove === strippedSan(this._moveToSan(moves[i], moves))) {
                return moves[i];
            }
        }
        // the strict parser failed
        if (strict) {
            return null;
        }
        let piece = undefined;
        let matches = undefined;
        let from = undefined;
        let to = undefined;
        let promotion = undefined;
        /*
         * The default permissive (non-strict) parser allows the user to parse
         * non-standard chess notations. This parser is only run after the strict
         * Standard Algebraic Notation (SAN) parser has failed.
         *
         * When running the permissive parser, we'll run a regex to grab the piece, the
         * to/from square, and an optional promotion piece. This regex will
         * parse common non-standard notation like: Pe2-e4, Rc1c4, Qf3xf7,
         * f7f8q, b1c3
         *
         * NOTE: Some positions and moves may be ambiguous when using the permissive
         * parser. For example, in this position: 6k1/8/8/B7/8/8/8/BN4K1 w - - 0 1,
         * the move b1c3 may be interpreted as Nc3 or B1c3 (a disambiguated bishop
         * move). In these cases, the permissive parser will default to the most
         * basic interpretation (which is b1c3 parsing to Nc3).
         */
        let overlyDisambiguated = false;
        matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/);
        if (matches) {
            piece = matches[1];
            from = matches[2];
            to = matches[3];
            promotion = matches[4];
            if (from.length == 1) {
                overlyDisambiguated = true;
            }
        }
        else {
            /*
             * The [a-h]?[1-8]? portion of the regex below handles moves that may be
             * overly disambiguated (e.g. Nge7 is unnecessary and non-standard when
             * there is one legal knight move to e7). In this case, the value of
             * 'from' variable will be a rank or file, not a square.
             */
            matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/);
            if (matches) {
                piece = matches[1];
                from = matches[2];
                to = matches[3];
                promotion = matches[4];
                if (from.length == 1) {
                    overlyDisambiguated = true;
                }
            }
        }
        pieceType = inferPieceType(cleanMove);
        moves = this._moves({
            legal: true,
            piece: piece ? piece : pieceType,
        });
        if (!to) {
            return null;
        }
        for (let i = 0, len = moves.length; i < len; i++) {
            if (!from) {
                // if there is no from square, it could be just 'x' missing from a capture
                if (cleanMove ===
                    strippedSan(this._moveToSan(moves[i], moves)).replace('x', '')) {
                    return moves[i];
                }
                // hand-compare move properties with the results from our permissive regex
            }
            else if ((!piece || piece.toLowerCase() == moves[i].piece) &&
                Ox88[from] == moves[i].from &&
                Ox88[to] == moves[i].to &&
                (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
                return moves[i];
            }
            else if (overlyDisambiguated) {
                /*
                 * SPECIAL CASE: we parsed a move string that may have an unneeded
                 * rank/file disambiguator (e.g. Nge7).  The 'from' variable will
                 */
                const square = algebraic(moves[i].from);
                if ((!piece || piece.toLowerCase() == moves[i].piece) &&
                    Ox88[to] == moves[i].to &&
                    (from == square[0] || from == square[1]) &&
                    (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
                    return moves[i];
                }
            }
        }
        return null;
    }
    ascii() {
        let s = '   +------------------------+\n';
        for (let i = Ox88.a8; i <= Ox88.h1; i++) {
            // display the rank
            if (file(i) === 0) {
                s += ' ' + '87654321'[rank(i)] + ' |';
            }
            if (this._board[i]) {
                const piece = this._board[i].type;
                const color = this._board[i].color;
                const symbol = color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
                s += ' ' + symbol + ' ';
            }
            else {
                s += ' . ';
            }
            if ((i + 1) & 0x88) {
                s += '|\n';
                i += 8;
            }
        }
        s += '   +------------------------+\n';
        s += '     a  b  c  d  e  f  g  h';
        return s;
    }
    perft(depth) {
        const moves = this._moves({ legal: false });
        let nodes = 0;
        const color = this._turn;
        for (let i = 0, len = moves.length; i < len; i++) {
            this._makeMove(moves[i]);
            if (!this._isKingAttacked(color)) {
                if (depth - 1 > 0) {
                    nodes += this.perft(depth - 1);
                }
                else {
                    nodes++;
                }
            }
            this._undoMove();
        }
        return nodes;
    }
    turn() {
        return this._turn;
    }
    board() {
        const output = [];
        let row = [];
        for (let i = Ox88.a8; i <= Ox88.h1; i++) {
            if (this._board[i] == null) {
                row.push(null);
            }
            else {
                row.push({
                    square: algebraic(i),
                    type: this._board[i].type,
                    color: this._board[i].color,
                });
            }
            if ((i + 1) & 0x88) {
                output.push(row);
                row = [];
                i += 8;
            }
        }
        return output;
    }
    squareColor(square) {
        if (square in Ox88) {
            const sq = Ox88[square];
            return (rank(sq) + file(sq)) % 2 === 0 ? 'light' : 'dark';
        }
        return null;
    }
    history({ verbose = false } = {}) {
        const reversedHistory = [];
        const moveHistory = [];
        while (this._history.length > 0) {
            reversedHistory.push(this._undoMove());
        }
        while (true) {
            const move = reversedHistory.pop();
            if (!move) {
                break;
            }
            if (verbose) {
                moveHistory.push(new Move(this, move));
            }
            else {
                moveHistory.push(this._moveToSan(move, this._moves()));
            }
            this._makeMove(move);
        }
        return moveHistory;
    }
    /*
     * Keeps track of position occurrence counts for the purpose of repetition
     * checking. All three methods (`_inc`, `_dec`, and `_get`) trim the
     * irrelevent information from the fen, initialising new positions, and
     * removing old positions from the record if their counts are reduced to 0.
     */
    _getPositionCount(fen) {
        const trimmedFen = trimFen(fen);
        return this._positionCount[trimmedFen] || 0;
    }
    _incPositionCount(fen) {
        const trimmedFen = trimFen(fen);
        if (this._positionCount[trimmedFen] === undefined) {
            this._positionCount[trimmedFen] = 0;
        }
        this._positionCount[trimmedFen] += 1;
    }
    _decPositionCount(fen) {
        const trimmedFen = trimFen(fen);
        if (this._positionCount[trimmedFen] === 1) {
            delete this._positionCount[trimmedFen];
        }
        else {
            this._positionCount[trimmedFen] -= 1;
        }
    }
    _pruneComments() {
        const reversedHistory = [];
        const currentComments = {};
        const copyComment = (fen) => {
            if (fen in this._comments) {
                currentComments[fen] = this._comments[fen];
            }
        };
        while (this._history.length > 0) {
            reversedHistory.push(this._undoMove());
        }
        copyComment(this.fen());
        while (true) {
            const move = reversedHistory.pop();
            if (!move) {
                break;
            }
            this._makeMove(move);
            copyComment(this.fen());
        }
        this._comments = currentComments;
    }
    getComment() {
        return this._comments[this.fen()];
    }
    setComment(comment) {
        this._comments[this.fen()] = comment.replace('{', '[').replace('}', ']');
    }
    /**
     * @deprecated Renamed to `removeComment` for consistency
     */
    deleteComment() {
        return this.removeComment();
    }
    removeComment() {
        const comment = this._comments[this.fen()];
        delete this._comments[this.fen()];
        return comment;
    }
    getComments() {
        this._pruneComments();
        return Object.keys(this._comments).map((fen) => {
            return { fen: fen, comment: this._comments[fen] };
        });
    }
    /**
     * @deprecated Renamed to `removeComments` for consistency
     */
    deleteComments() {
        return this.removeComments();
    }
    removeComments() {
        this._pruneComments();
        return Object.keys(this._comments).map((fen) => {
            const comment = this._comments[fen];
            delete this._comments[fen];
            return { fen: fen, comment: comment };
        });
    }
    setCastlingRights(color, rights) {
        for (const side of [KING, QUEEN]) {
            if (rights[side] !== undefined) {
                if (rights[side]) {
                    this._castling[color] |= SIDES[side];
                }
                else {
                    this._castling[color] &= ~SIDES[side];
                }
            }
        }
        this._updateCastlingRights();
        const result = this.getCastlingRights(color);
        return ((rights[KING] === undefined || rights[KING] === result[KING]) &&
            (rights[QUEEN] === undefined || rights[QUEEN] === result[QUEEN]));
    }
    getCastlingRights(color) {
        return {
            [KING]: (this._castling[color] & SIDES[KING]) !== 0,
            [QUEEN]: (this._castling[color] & SIDES[QUEEN]) !== 0,
        };
    }
    moveNumber() {
        return this._moveNumber;
    }
}

/**
 * Service for managing chess positions and FEN conversion
 * @module services/PositionService
 * @since 2.0.0
 */


/**
 * Service responsible for position management and FEN operations
 * @class
 */
class PositionService {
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

/**
 * Arrows and circles over the board
 * @module services/ShapeService
 * @since 2.5.0
 */

const SVG = 'http://www.w3.org/2000/svg';
const NAMED = { green: '#15781b', red: '#b3261e', blue: '#1f5fbf', yellow: '#d08700' };

const make = (name, attributes) => {
    const element = document.createElementNS(SVG, name);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
};

class ShapeService {
    /**
     * @param {BoardService} boardService
     */
    constructor(boardService) {
        this.boardService = boardService;
        this._shapes = [];
        this._layer = null;
    }

    /** @returns {{ from: string, to?: string, color: string }[]} */
    get() { return this._shapes.map((shape) => ({ ...shape })); }

    /**
     * @param {{ from: string, to?: string, color?: string }[]} shapes - Without `to`, or with the same square, a circle
     */
    set(shapes) {
        if (!Array.isArray(shapes)) throw new Error('[shapes] A list is needed');
        this._shapes = shapes.map(({ from, to, color = 'green' }) => {
            [from, to].forEach((id) => {
                if (id !== undefined && !this.boardService.getSquare(id)) throw new Error(`[shapes] Invalid square: ${id}`);
            });
            if (!from) throw new Error('[shapes] A shape needs a square to start from');
            return to && to !== from ? { from, to, color } : { from, color };
        });
        this.draw();
    }

    /** Adds a shape, or takes it off when it is already there */
    toggle(shape) {
        const same = (one) => one.from === shape.from && (one.to || one.from) === (shape.to || shape.from);
        const old = this._shapes.find(same);
        const rest = this._shapes.filter((one) => !same(one));
        this.set(old && old.color === shape.color ? rest : [...rest, shape]);
    }

    /**
     * @param {Object} [preview] - A shape still under the hand
     */
    draw(preview) {
        const board = this.boardService.element;
        const shapes = preview ? [...this._shapes, preview] : this._shapes;
        this._layer?.remove();
        this._layer = null;
        if (!board || !shapes.length) return;
        const turned = board.classList.contains('flipped');
        const centre = (id) => {
            const { row, col } = this.boardService.getSquare(id);
            return turned ? [8.5 - col, row - 0.5] : [col - 0.5, 8.5 - row];
        };
        this._layer = make('svg', { class: 'shapes', viewBox: '0 0 8 8', 'aria-hidden': 'true' });
        shapes.forEach((shape) => this._layer.appendChild(this._figure(shape, centre)));
        board.appendChild(this._layer);
    }

    _figure({ from, to, color = 'green' }, centre) {
        const paint = NAMED[color] || color;
        const [x, y] = centre(from);
        if (!to || to === from) {
            return make('circle', { cx: x, cy: y, r: 0.45, fill: 'none', stroke: paint, 'stroke-width': 0.07 });
        }
        const [toX, toY] = centre(to);
        const length = Math.hypot(toX - x, toY - y);
        const angle = (Math.atan2(toY - y, toX - x) * 180) / Math.PI;
        // Drawn to the right from the first square, then turned
        const tip = length - 0.1;
        const neck = tip - 0.4;
        return make('path', {
            d: `M0.2-0.08H${neck}V-0.22L${tip} 0L${neck} 0.22V0.08H0.2Z`,
            transform: `translate(${x} ${y}) rotate(${angle})`,
            fill: paint
        });
    }

    destroy() {
        this._layer?.remove();
        this._layer = null;
        this._shapes = [];
    }
}

/**
 * The board: puts the services together and offers the methods
 * @module core/Chessboard
 * @since 2.0.0
 */


/**
 * A chess board on a page. The game of chess.js under it is the truth: every method changes that, and the page
 * is then brought to it
 * @class
 */
let Chessboard$1 = class Chessboard {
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
        const move = new Move$1(from, to, promotion);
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
        this._onMove(from, to, this.moveService.requiresPromotion(new Move$1(from, to)) ? 'q' : null);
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
        if (promotion && !this.moveService.requiresPromotion(new Move$1(promotion.from, promotion.to))) {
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

        const moveInstance = new Move$1(fromSquare, toSquare, moveObj.promotion);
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
};

/**
 * Chessboard factory for creating and managing chessboard instances
 * @module core/ChessboardFactory
 * @since 2.0.0
 */


/**
 * Factory class for creating and managing chessboard instances
 * Implements the Factory pattern with instance management
 * @class
 */
class ChessboardFactory {
    /**
     * Creates a new ChessboardFactory instance
     */
    constructor() {
        this.instances = new Map();
        this.validationService = new ValidationService();
        
        // Default configuration templates
        this.templates = new Map();
        this._initializeDefaultTemplates();
    }

    /**
     * Initializes default configuration templates
     * @private
     */
    _initializeDefaultTemplates() {
        // Basic template
        this.templates.set('basic', {
            size: 400,
            draggable: true,
            hints: true,
            clickable: true,
            moveHighlight: true,
            animationStyle: 'simultaneous'
        });

        // Tournament template
        this.templates.set('tournament', {
            size: 500,
            draggable: false,
            hints: false,
            clickable: true,
            moveHighlight: true,
            onlyLegalMoves: true,
            animationStyle: 'sequential'
        });

        // Analysis template
        this.templates.set('analysis', {
            size: 600,
            draggable: true,
            hints: true,
            clickable: true,
            moveHighlight: true,
            mode: 'analysis',
            animationStyle: 'simultaneous'
        });

        // Puzzle template
        this.templates.set('puzzle', {
            size: 450,
            draggable: true,
            hints: true,
            clickable: true,
            moveHighlight: true,
            onlyLegalMoves: true,
            animationStyle: 'sequential'
        });

        // Demo template
        this.templates.set('demo', {
            size: 'auto',
            draggable: false,
            hints: false,
            clickable: false,
            moveHighlight: true,
            animationStyle: 'simultaneous'
        });
    }

    /**
     * Creates a new chessboard instance
     * @param {string} containerId - Container element ID
     * @param {Object} [config={}] - Configuration options
     * @param {string} [template] - Template name to use
     * @returns {Chessboard} Chessboard instance
     * @throws {ConfigurationError} If configuration is invalid
     */
    create(containerId, config = {}, template = null) {
        
        try {
            // Validate container ID
            if (!containerId || typeof containerId !== 'string') {
                throw new ConfigurationError('Container ID must be a non-empty string', 'containerId', containerId);
            }

            // Check if container exists
            const container = document.getElementById(containerId);
            if (!container) {
                throw new ConfigurationError(`Container element not found: ${containerId}`, 'containerId', containerId);
            }

            // Merge configuration with template if specified
            let finalConfig = { ...config };
            if (template) {
                const templateConfig = this.templates.get(template);
                if (!templateConfig) {
                    console.warn(`Template "${template}" not found, using default configuration`);
                } else {
                    finalConfig = { ...templateConfig, ...config };
                }
            }

            // Set container ID
            finalConfig.id = containerId;

            // Validate configuration
            this.validationService.validateConfig(finalConfig);

            // One board for each element
            if (this.instances.has(containerId)) this.destroy(containerId);

            // Create chessboard instance
            const chessboard = new Chessboard$1(finalConfig);

            // Store instance for management
            this.instances.set(containerId, {
                instance: chessboard,
                config: finalConfig,
                template,
                createdAt: new Date(),
                container
            });

            return chessboard;
        } catch (error) {
            console.error('Failed to create chessboard instance', { containerId, error });
            throw error;
        }
    }

    /**
     * Creates a chessboard using a predefined template
     * @param {string} containerId - Container element ID
     * @param {string} templateName - Template name
     * @param {Object} [overrides={}] - Configuration overrides
     * @returns {Chessboard} Chessboard instance
     */
    createFromTemplate(containerId, templateName, overrides = {}) {
        return this.create(containerId, overrides, templateName);
    }

    /**
     * Gets an existing chessboard instance
     * @param {string} containerId - Container element ID
     * @returns {Chessboard|null} Chessboard instance or null if not found
     */
    getInstance(containerId) {
        const instance = this.instances.get(containerId);
        return instance ? instance.instance : null;
    }

    /**
     * Gets information about an instance
     * @param {string} containerId - Container element ID
     * @returns {Object|null} Instance information or null if not found
     */
    getInstanceInfo(containerId) {
        const instance = this.instances.get(containerId);
        if (!instance) {
            return null;
        }

        return {
            containerId,
            template: instance.template,
            createdAt: instance.createdAt,
            config: { ...instance.config }
        };
    }

    /**
     * Destroys a chessboard instance
     * @param {string} containerId - Container element ID
     * @returns {boolean} True if instance was destroyed, false if not found
     */
    destroy(containerId) {
        const instance = this.instances.get(containerId);
        if (!instance) {
            console.warn(`Instance not found for destruction: ${containerId}`);
            return false;
        }

        try {
            // Destroy the chessboard instance
            instance.instance.destroy();
            
            // Remove from instances map
            this.instances.delete(containerId);
            return true;
        } catch (error) {
            console.error(`Failed to destroy chessboard instance: ${containerId}`, { error });
            return false;
        }
    }

    /**
     * Destroys all chessboard instances
     */
    destroyAll() {
        Array.from(this.instances.keys()).forEach((containerId) => this.destroy(containerId));
    }

    /**
     * Lists all active chessboard instances
     * @returns {Array} Array of instance information
     */
    listInstances() {
        return Array.from(this.instances.keys()).map(containerId => 
            this.getInstanceInfo(containerId)
        );
    }

    /**
     * Registers a new configuration template
     * @param {string} name - Template name
     * @param {Object} config - Template configuration
     * @throws {ConfigurationError} If template name or config is invalid
     */
    registerTemplate(name, config) {
        if (!name || typeof name !== 'string') {
            throw new ConfigurationError('Template name must be a non-empty string', 'name', name);
        }

        if (!config || typeof config !== 'object') {
            throw new ConfigurationError('Template configuration must be an object', 'config', config);
        }

        // Validate template configuration
        this.validationService.validateConfig({ ...config, id: 'template' });

        this.templates.set(name, { ...config });
    }

    /**
     * Removes a configuration template
     * @param {string} name - Template name
     * @returns {boolean} True if template was removed, false if not found
     */
    removeTemplate(name) {
        return this.templates.delete(name);
    }

    /**
     * Gets a configuration template
     * @param {string} name - Template name
     * @returns {Object|null} Template configuration or null if not found
     */
    getTemplate(name) {
        const template = this.templates.get(name);
        return template ? { ...template } : null;
    }

    /**
     * Lists all available templates
     * @returns {Array} Array of template names
     */
    listTemplates() {
        return Array.from(this.templates.keys());
    }

    /**
     * Creates multiple chessboard instances from a configuration array
     * @param {Array} configurations - Array of configuration objects
     * @returns {Array} Array of created chessboard instances
     */
    createMultiple(configurations) {
        const instances = [];
        const errors = [];

        for (const config of configurations) {
            try {
                const { containerId, template, ...options } = config;
                const instance = this.create(containerId, options, template);
                instances.push({ containerId, instance, success: true });
            } catch (error) {
                errors.push({ containerId: config.containerId, error, success: false });
                console.error(`Failed to create instance for ${config.containerId}`, { error });
            }
        }

        if (errors.length > 0) {
            console.warn(`Failed to create ${errors.length} out of ${configurations.length} instances`);
        }

        return { instances, errors };
    }

    /**
     * Gets factory statistics
     * @returns {Object} Factory statistics
     */
    getStats() {
        const stats = {
            activeInstances: this.instances.size,
            availableTemplates: this.templates.size,
            performance: {},
            validation: this.validationService.getCacheStats()
        };

        return stats;
    }

    /**
     * Cleans up factory resources
     */
    dispose() {
        this.destroyAll();
        this.validationService.destroy();
        this.templates.clear();
    }
}

/**
 * Default factory instance
 * @type {ChessboardFactory}
 */
const chessboardFactory = new ChessboardFactory();

/**
 * Convenience method to create a chessboard instance
 * @param {string} containerId - Container element ID
 * @param {Object} [config={}] - Configuration options
 * @param {string} [template] - Template name to use
 * @returns {Chessboard} Chessboard instance
 */
function createChessboard(containerId, config = {}, template = null) {
    return chessboardFactory.create(containerId, config, template);
}

/**
 * Convenience method to create a chessboard from template
 * @param {string} containerId - Container element ID
 * @param {string} templateName - Template name
 * @param {Object} [overrides={}] - Configuration overrides
 * @returns {Chessboard} Chessboard instance
 */
function createChessboardFromTemplate(containerId, templateName, overrides = {}) {
    return chessboardFactory.createFromTemplate(containerId, templateName, overrides);
}

/**
 * Chessboard.js - A beautiful, customizable chessboard widget
 * Entry point for the core library
 * @module core
 * @since 2.0.0
 */


/**
 * The two ways to make a board: with the options, or with the element and the options
 * @param {Object|string|HTMLElement} target - The options, an id, or the element
 * @param {Object} [config]
 * @returns {Object} The options
 */
function optionsOf(target, config = {}) {
    if (typeof target === 'string' || target?.nodeType === 1) return { ...config, id: target };
    if (typeof target === 'object' && target !== null) return target;
    throw new Error('Invalid parameters: the first must be the options, an id or an element');
}

/**
 * Makes a board, with `new` or without
 * @param {Object|string|HTMLElement} target - The options, an id, or the element
 * @param {Object} [config] - The options, when the first is not
 * @returns {ChessboardClass}
 */
function Chessboard(target, config) {
    return new Chessboard$1(optionsOf(target, config));
}

/** The same as a class, to extend */
class ChessboardWrapper extends Chessboard$1 {
    constructor(target, config) {
        super(optionsOf(target, config));
    }
}

/**
 * Refactored Chessboard API - see Chessboard.js for full method docs
 * @typedef {import('./Chessboard.js').Chessboard} Chessboard
 */

// --- STATIC/FACTORY METHODS ---
/**
 * Create a new Chessboard instance
 * @param {string|Object} containerElm
 * @param {Object} [config]
 * @returns {Chessboard}
 */
Chessboard.create = createChessboard;
/**
 * Create a Chessboard from a template
 * @param {string|Object} containerElm
 * @param {string} templateName
 * @param {Object} [config]
 * @returns {Chessboard}
 */
Chessboard.fromTemplate = createChessboardFromTemplate;
Chessboard.factory = chessboardFactory;

// --- INSTANCE MANAGEMENT ---
Chessboard.getInstance = (containerId) => chessboardFactory.getInstance(containerId);
Chessboard.destroyInstance = (containerId) => chessboardFactory.destroy(containerId);
Chessboard.destroyAll = () => chessboardFactory.destroyAll();
Chessboard.listInstances = () => chessboardFactory.listInstances();

// --- TEMPLATE MANAGEMENT ---
Chessboard.registerTemplate = (name, config) => chessboardFactory.registerTemplate(name, config);
Chessboard.removeTemplate = (name) => chessboardFactory.removeTemplate(name);
Chessboard.getTemplate = (name) => chessboardFactory.getTemplate(name);
Chessboard.listTemplates = () => chessboardFactory.listTemplates();

// --- STATS & DEBUG ---
Chessboard.getStats = () => chessboardFactory.getStats();

// --- DEPRECATED/LEGACY ALIASES ---
/**
 * @deprecated Use Chessboard.create instead
 */
Chessboard.Class = ChessboardWrapper;
Chessboard.Chessboard = ChessboardWrapper;
Chessboard.Config = ChessboardConfig;
Chessboard.Factory = ChessboardFactory;

/**
 * Service for managing animations and transitions
 * @module services/AnimationService
 * @since 2.0.0
 */

/**
 * Service responsible for coordinating animations and transitions
 * @class
 */
class AnimationService {
    /**
     * Creates a new AnimationService instance
     * @param {ChessboardConfig} config - Board configuration
     */
    constructor(config) {
        this.config = config;
        this.activeAnimations = new Map();
        this.animationId = 0;
    }

    /**
     * Creates a timing function for animations
     * @param {string} [type='ease'] - Animation type
     * @returns {Function} Timing function
     */
    createTimingFunction(type = 'ease') {
        return (elapsed, duration) => {
            const x = elapsed / duration;

            switch (type) {
                case 'linear':
                    return x;
                case 'ease':
                    return (x ** 2) * (3 - 2 * x);
                case 'ease-in':
                    return x ** 2;
                case 'ease-out':
                    return -1 * (x - 1) ** 2 + 1;
                case 'ease-in-out':
                    return (x < 0.5) ? 2 * x ** 2 : 4 * x - 2 * x ** 2 - 1;
                default:
                    return x;
            }
        };
    }

    /**
     * Animates an element with given properties
     * @param {HTMLElement} element - Element to animate
     * @param {Object} properties - Properties to animate
     * @param {number} duration - Animation duration in milliseconds
     * @param {string} [easing='ease'] - Easing function
     * @param {Function} [callback] - Callback when animation completes
     * @returns {number} Animation ID
     */
    animate(element, properties, duration, easing = 'ease', callback) {
        const animationId = ++this.animationId;
        const timingFunction = this.createTimingFunction(easing);
        const startTime = performance.now();
        const startValues = {};

        // Store initial values
        Object.keys(properties).forEach(prop => {
            startValues[prop] = this._getInitialValue(element, prop);
        });

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = timingFunction(elapsed, duration);

            // Apply animated values
            Object.keys(properties).forEach(prop => {
                const startValue = startValues[prop];
                const endValue = properties[prop];
                const currentValue = this._interpolateValue(startValue, endValue, easedProgress);
                this._applyValue(element, prop, currentValue);
            });

            if (progress < 1 && this.activeAnimations.has(animationId)) {
                requestAnimationFrame(animate);
            } else {
                this.activeAnimations.delete(animationId);
                if (callback) callback();
            }
        };

        this.activeAnimations.set(animationId, { element, animate, callback });
        requestAnimationFrame(animate);

        return animationId;
    }

    /**
     * Cancels an animation
     * @param {number} animationId - Animation ID to cancel
     */
    cancel(animationId) {
        if (this.activeAnimations.has(animationId)) {
            this.activeAnimations.delete(animationId);
        }
    }

    /**
     * Cancels all animations
     */
    cancelAll() {
        this.activeAnimations.clear();
    }

    /**
     * Gets initial value for a property
     * @private
     * @param {HTMLElement} element - Element
     * @param {string} property - Property name
     * @returns {number} Initial value
     */
    _getInitialValue(element, property) {
        if (!element || !element.style) return 0;
        switch (property) {
            case 'opacity':
                return parseFloat(getComputedStyle(element).opacity) || 1;
            case 'left':
                return parseFloat(element.style.left) || 0;
            case 'top':
                return parseFloat(element.style.top) || 0;
            case 'scale':
                return 1;
            default:
                return 0;
        }
    }

    /**
     * Interpolates between two values
     * @private
     * @param {number} start - Start value
     * @param {number} end - End value
     * @param {number} progress - Progress (0-1)
     * @returns {number} Interpolated value
     */
    _interpolateValue(start, end, progress) {
        return start + (end - start) * progress;
    }

    /**
     * Applies animated value to element
     * @private
     * @param {HTMLElement} element - Element
     * @param {string} property - Property name
     * @param {number} value - Value to apply
     */
    _applyValue(element, property, value) {
        if (!element || !element.style) return;
        switch (property) {
            case 'opacity':
                element.style.opacity = value;
                break;
            case 'left':
                element.style.left = value + 'px';
                break;
            case 'top':
                element.style.top = value + 'px';
                break;
            case 'scale':
                element.style.transform = `scale(${value})`;
                break;
            default:
                element.style[property] = value;
        }
    }

    /**
     * Cleans up resources
     */
    destroy() {
        this.cancelAll();
    }
}

/**
 * Performance utilities for smooth interactions and monitoring
 * @module utils/performance
 * @since 2.0.0
 */

/**
 * Performance monitoring class for measuring and tracking performance metrics
 * @class
 */
class PerformanceMonitor {
    /**
     * Creates a new PerformanceMonitor instance
     */
    constructor() {
        this.metrics = new Map();
        this.observers = new Map();
        this.isEnabled = typeof performance !== 'undefined' && performance.mark;
        
        if (this.isEnabled) {
            this._setupObservers();
        }
    }
    
    /**
     * Sets up performance observers for automatic metrics collection
     * @private
     */
    _setupObservers() {
        try {
            // Performance Observer for paint metrics
            if (typeof PerformanceObserver !== 'undefined') {
                const paintObserver = new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) {
                        this.recordMetric(entry.name, entry.startTime);
                    }
                });
                
                paintObserver.observe({ entryTypes: ['paint'] });
                this.observers.set('paint', paintObserver);
            }
        } catch (error) {
            console.warn('Performance observers not available:', error.message);
        }
    }
    
    /**
     * Starts measuring performance for a given operation
     * @param {string} name - Name of the operation
     */
    startMeasure(name) {
        if (!this.isEnabled) return;
        
        try {
            performance.mark(`${name}-start`);
        } catch (error) {
            console.warn(`Failed to start performance measure for ${name}:`, error.message);
        }
    }
    
    /**
     * Ends measuring performance for a given operation
     * @param {string} name - Name of the operation
     * @returns {number} Duration in milliseconds
     */
    endMeasure(name) {
        if (!this.isEnabled) return 0;
        
        try {
            performance.mark(`${name}-end`);
            const measure = performance.measure(name, `${name}-start`, `${name}-end`);
            
            this.recordMetric(name, measure.duration);
            
            // Clean up marks
            performance.clearMarks(`${name}-start`);
            performance.clearMarks(`${name}-end`);
            performance.clearMeasures(name);
            
            return measure.duration;
        } catch (error) {
            console.warn(`Failed to end performance measure for ${name}:`, error.message);
            return 0;
        }
    }
    
    /**
     * Records a metric value
     * @param {string} name - Metric name
     * @param {number} value - Metric value
     */
    recordMetric(name, value) {
        if (!this.metrics.has(name)) {
            this.metrics.set(name, {
                count: 0,
                total: 0,
                min: Infinity,
                max: -Infinity,
                values: []
            });
        }
        
        const metric = this.metrics.get(name);
        metric.count++;
        metric.total += value;
        metric.min = Math.min(metric.min, value);
        metric.max = Math.max(metric.max, value);
        metric.values.push(value);
        
        // Keep only last 100 values to prevent memory leaks
        if (metric.values.length > 100) {
            metric.values.shift();
        }
    }
    
    /**
     * Gets metrics summary
     * @returns {Object} Metrics summary
     */
    getMetrics() {
        const summary = {};
        
        for (const [name, metric] of this.metrics) {
            summary[name] = {
                count: metric.count,
                average: metric.total / metric.count,
                min: metric.min,
                max: metric.max,
                total: metric.total,
                p95: this._calculatePercentile(metric.values, 95),
                p99: this._calculatePercentile(metric.values, 99)
            };
        }
        
        return summary;
    }
    
    /**
     * Calculates percentile for a set of values
     * @private
     * @param {Array<number>} values - Array of values
     * @param {number} percentile - Percentile to calculate (0-100)
     * @returns {number} Percentile value
     */
    _calculatePercentile(values, percentile) {
        if (values.length === 0) return 0;
        
        const sorted = [...values].sort((a, b) => a - b);
        const index = Math.ceil((percentile / 100) * sorted.length) - 1;
        return sorted[Math.max(0, index)];
    }
    
    /**
     * Clears all metrics
     */
    clearMetrics() {
        this.metrics.clear();
    }
    
    /**
     * Destroys the performance monitor and cleans up resources
     */
    destroy() {
        // Disconnect observers
        for (const observer of this.observers.values()) {
            if (observer && typeof observer.disconnect === 'function') {
                observer.disconnect();
            }
        }
        
        this.observers.clear();
        this.metrics.clear();
    }
}

/**
 * Throttle function to limit how often a function can be called
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Debounce function to delay function execution
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        const context = this;
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(context, args), delay);
    };
}

/**
 * Request animation frame throttle for smooth animations
 * @param {Function} func - Function to throttle
 * @returns {Function} RAF throttled function
 */
function rafThrottle(func) {
    let isThrottled = false;
    return function(...args) {
        if (isThrottled) return;
        
        const context = this;
        
        isThrottled = true;
        requestAnimationFrame(() => {
            func.apply(context, args);
            isThrottled = false;
        });
    };
}

/**
 * High performance transform utility with hardware acceleration
 * @param {HTMLElement} element - Element to transform
 * @param {number} x - X coordinate
 * @param {number} y - Y coordinate
 * @param {number} [scale=1] - Scale factor
 */
function setTransform(element, x, y, scale = 1) {
    if (!element || !element.style) return;
    
    // Use transform3d for hardware acceleration
    element.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
    
    // Promote to composite layer for better performance
    element.style.willChange = 'transform';
}

/**
 * Reset element position efficiently
 * @param {HTMLElement} element - Element to reset
 */
function resetTransform(element) {
    if (!element || !element.style) return;
    
    element.style.transform = '';
    element.style.left = '';
    element.style.top = '';
    element.style.willChange = '';
}

/**
 * Memory-efficient batch DOM operations
 * @param {Function} callback - Callback containing DOM operations
 * @returns {*} Result of the callback
 */
function batchDOMOperations(callback) {
    return new Promise((resolve) => {
        requestAnimationFrame(() => {
            const result = callback();
            resolve(result);
        });
    });
}

/**
 * Optimized element visibility check
 * @param {HTMLElement} element - Element to check
 * @returns {boolean} True if element is visible
 */
function isElementVisible(element) {
    if (!element || !element.getBoundingClientRect) return false;
    
    const rect = element.getBoundingClientRect();
    return (
        rect.width > 0 &&
        rect.height > 0 &&
        rect.bottom > 0 &&
        rect.right > 0 &&
        rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
        rect.left < (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Memory usage tracking utility
 * @returns {Object} Memory usage information
 */
function getMemoryUsage() {
    if (typeof performance !== 'undefined' && performance.memory) {
        return {
            used: performance.memory.usedJSHeapSize,
            total: performance.memory.totalJSHeapSize,
            limit: performance.memory.jsHeapSizeLimit
        };
    }
    
    return {
        used: 0,
        total: 0,
        limit: 0,
        supported: false
    };
}

/**
 * Coordinate utilities for Chessboard.js
 */

/**
 * Convert algebraic notation to array coordinates
 * @param {string} square - Square in algebraic notation (e.g., 'a1', 'h8')
 * @returns {Object} Object with row and col properties
 */
function algebraicToCoords(square) {
  const file = square.charCodeAt(0) - 97; // 'a' = 0, 'b' = 1, etc.
  const rank = parseInt(square[1]) - 1;    // '1' = 0, '2' = 1, etc.
  
  return { row: 7 - rank, col: file };
}

/**
 * Convert array coordinates to algebraic notation
 * @param {number} row - Row index (0-7)
 * @param {number} col - Column index (0-7)
 * @returns {string} Square in algebraic notation
 */
function coordsToAlgebraic(row, col) {
  const file = String.fromCharCode(97 + col); // 0 = 'a', 1 = 'b', etc.
  const rank = (8 - row).toString();          // 0 = '8', 1 = '7', etc.
  
  return file + rank;
}

/**
 * Get the color of a square
 * @param {string} square - Square in algebraic notation
 * @returns {string} 'light' or 'dark'
 */
function getSquareColor(square) {
  const { row, col } = algebraicToCoords(square);
  return (row + col) % 2 === 0 ? 'dark' : 'light';
}

/**
 * Check if coordinates are valid
 * @param {number} row - Row index
 * @param {number} col - Column index
 * @returns {boolean} True if coordinates are valid
 */
function isValidCoords(row, col) {
  return row >= 0 && row <= 7 && col >= 0 && col <= 7;
}

/**
 * Check if algebraic notation is valid
 * @param {string} square - Square in algebraic notation
 * @returns {boolean} True if square notation is valid
 */
function isValidSquare(square) {
  if (typeof square !== 'string' || square.length !== 2) return false;
  
  const file = square[0];
  const rank = square[1];
  
  return file >= 'a' && file <= 'h' && rank >= '1' && rank <= '8';
}

/**
 * Validation utilities for Chessboard.js
 * @module utils/validation
 * @since 2.0.0
 */


/**
 * Validation cache for performance optimization
 * @type {Map}
 */
const validationCache = new Map();
const CACHE_MAX_SIZE = 1000;

/**
 * Caches validation result
 * @param {string} key - Cache key
 * @param {boolean} result - Validation result
 */
function cacheResult(key, result) {
    if (validationCache.size >= CACHE_MAX_SIZE) {
        const firstKey = validationCache.keys().next().value;
        validationCache.delete(firstKey);
    }
    validationCache.set(key, result);
}

/**
 * Validate piece notation with caching
 * @param {string} piece - Piece notation (e.g., 'wP', 'bK')
 * @returns {boolean} True if piece notation is valid
 */
function isValidPiece(piece) {
    if (typeof piece !== 'string' || piece.length !== 2) {
        return false;
    }
    
    const cacheKey = `piece:${piece}`;
    if (validationCache.has(cacheKey)) {
        return validationCache.get(cacheKey);
    }
    
    const color = piece[0];
    const type = piece[1];
    
    const isValid = ['w', 'b'].includes(color) && 
                   ['P', 'R', 'N', 'B', 'Q', 'K'].includes(type);
    
    cacheResult(cacheKey, isValid);
    return isValid;
}

/**
 * Validate position object with comprehensive checks
 * @param {Object} position - Position object with square-piece mappings
 * @returns {boolean} True if position is valid
 */
function isValidPosition(position) {
    if (typeof position !== 'object' || position === null) {
        return false;
    }
    
    // Check for circular references
    try {
        JSON.stringify(position);
    } catch {
        return false;
    }
    
    // Validate each square-piece mapping
    for (const [square, piece] of Object.entries(position)) {
        if (!isValidSquare(square) || !isValidPiece(piece)) {
            return false;
        }
    }
    
    // Optional: Check for chess-specific rules
    return isValidChessPosition(position);
}

/**
 * Validates chess-specific position rules
 * @param {Object} position - Position object
 * @returns {boolean} True if position follows chess rules
 */
function isValidChessPosition(position) {
    const pieces = Object.values(position);
    
    // Count kings
    const whiteKings = pieces.filter(p => p === 'wK').length;
    const blackKings = pieces.filter(p => p === 'bK').length;
    
    // Must have exactly one king of each color
    if (whiteKings !== 1 || blackKings !== 1) {
        return false;
    }
    
    // Count pawns (max 8 per side)
    const whitePawns = pieces.filter(p => p === 'wP').length;
    const blackPawns = pieces.filter(p => p === 'bP').length;
    
    if (whitePawns > 8 || blackPawns > 8) {
        return false;
    }
    
    // Check pawn placement (not on first or last rank)
    for (const [square, piece] of Object.entries(position)) {
        if (piece === 'wP' || piece === 'bP') {
            const rank = square[1];
            if (rank === '1' || rank === '8') {
                return false;
            }
        }
    }
    
    return true;
}

/**
 * Validate FEN string format with comprehensive checks
 * @param {string} fen - FEN string
 * @returns {Object} Validation result with success and error properties
 */
function validateFenFormat(fen) {
    if (typeof fen !== 'string') {
        return { success: false, error: 'FEN must be a string' };
    }
    
    const cacheKey = `fen:${fen}`;
    if (validationCache.has(cacheKey)) {
        return validationCache.get(cacheKey);
    }
    
    const parts = fen.trim().split(' ');
    if (parts.length !== 6) {
        const result = { success: false, error: 'FEN must have 6 parts separated by spaces' };
        cacheResult(cacheKey, result);
        return result;
    }
    
    // Validate piece placement
    const ranks = parts[0].split('/');
    if (ranks.length !== 8) {
        const result = { success: false, error: 'Piece placement must have 8 ranks' };
        cacheResult(cacheKey, result);
        return result;
    }
    
    // Validate each rank
    for (let i = 0; i < ranks.length; i++) {
        const rankResult = validateRank(ranks[i]);
        if (!rankResult.success) {
            const result = { success: false, error: `Invalid rank ${i + 1}: ${rankResult.error}` };
            cacheResult(cacheKey, result);
            return result;
        }
    }
    
    // Validate active color
    if (!['w', 'b'].includes(parts[1])) {
        const result = { success: false, error: 'Active color must be "w" or "b"' };
        cacheResult(cacheKey, result);
        return result;
    }
    
    // Validate castling availability
    if (!/^[KQkq-]*$/.test(parts[2])) {
        const result = { success: false, error: 'Invalid castling availability' };
        cacheResult(cacheKey, result);
        return result;
    }
    
    // Validate en passant target square
    if (parts[3] !== '-' && !isValidSquare(parts[3])) {
        const result = { success: false, error: 'Invalid en passant target square' };
        cacheResult(cacheKey, result);
        return result;
    }
    
    // Validate halfmove clock
    const halfmove = parseInt(parts[4], 10);
    if (isNaN(halfmove) || halfmove < 0) {
        const result = { success: false, error: 'Invalid halfmove clock' };
        cacheResult(cacheKey, result);
        return result;
    }
    
    // Validate fullmove number
    const fullmove = parseInt(parts[5], 10);
    if (isNaN(fullmove) || fullmove < 1) {
        const result = { success: false, error: 'Invalid fullmove number' };
        cacheResult(cacheKey, result);
        return result;
    }
    
    const result = { success: true };
    cacheResult(cacheKey, result);
    return result;
}

/**
 * Validates a single rank in FEN notation
 * @param {string} rank - Rank string
 * @returns {Object} Validation result
 */
function validateRank(rank) {
    if (typeof rank !== 'string') {
        return { success: false, error: 'Rank must be a string' };
    }
    
    let squareCount = 0;
    
    for (let i = 0; i < rank.length; i++) {
        const char = rank[i];
        
        if (/[1-8]/.test(char)) {
            squareCount += parseInt(char, 10);
        } else if (/[prnbqkPRNBQK]/.test(char)) {
            squareCount += 1;
        } else {
            return { success: false, error: `Invalid character "${char}" in rank` };
        }
    }
    
    if (squareCount !== 8) {
        return { success: false, error: `Rank must represent exactly 8 squares, got ${squareCount}` };
    }
    
    return { success: true };
}

/**
 * Validate move notation in various formats
 * @param {string} move - Move string (e.g., 'e2e4', 'Nf3', 'O-O')
 * @returns {Object} Validation result
 */
function validateMove(move) {
    if (typeof move !== 'string') {
        return { success: false, error: 'Move must be a string' };
    }
    
    const trimmed = move.trim();
    if (trimmed.length === 0) {
        return { success: false, error: 'Move cannot be empty' };
    }
    
    // Check for castling
    if (trimmed === 'O-O' || trimmed === 'O-O-O') {
        return { success: true, type: 'castling' };
    }
    
    // Check for coordinate notation (e.g., e2e4, e7e8q)
    if (/^[a-h][1-8][a-h][1-8][qrnbQRNB]?$/.test(trimmed)) {
        return { success: true, type: 'coordinate' };
    }
    
    // Check for algebraic notation (e.g., Nf3, Qxd5, e4)
    if (/^[PRNBQK]?[a-h]?[1-8]?x?[a-h][1-8](\+|#)?$/.test(trimmed)) {
        return { success: true, type: 'algebraic' };
    }
    
    return { success: false, error: 'Invalid move format' };
}

/**
 * Validate configuration object with detailed error reporting
 * @param {Object} config - Configuration object
 * @returns {Object} Validation result with success and errors array
 */
function validateConfig(config) {
    const errors = [];
    
    if (!config || typeof config !== 'object') {
        return { success: false, errors: ['Configuration must be an object'] };
    }
    
    // Required fields
    if (!config.id && !config.id_div) {
        errors.push('Configuration must include "id" or "id_div"');
    }
    
    // Optional field validation
    if (config.orientation && !['white', 'black', 'w', 'b'].includes(config.orientation)) {
        errors.push('Invalid orientation. Must be "white", "black", "w", or "b"');
    }
    
    if (config.position && config.position !== 'start' && typeof config.position !== 'object') {
        errors.push('Invalid position. Must be "start" or a position object');
    }
    
    if (config.position && typeof config.position === 'object' && !isValidPosition(config.position)) {
        errors.push('Invalid position object format');
    }
    
    if (config.size && !isValidSize(config.size)) {
        errors.push('Invalid size. Must be "auto", a positive number, or a valid CSS size');
    }
    
    if (config.movableColors && !['white', 'black', 'w', 'b', 'both', 'none'].includes(config.movableColors)) {
        errors.push('Invalid movableColors. Must be "white", "black", "w", "b", "both", or "none"');
    }
    
    if (config.dropOffBoard && !['snapback', 'trash'].includes(config.dropOffBoard)) {
        errors.push('Invalid dropOffBoard. Must be "snapback" or "trash"');
    }
    
    // Validate callback functions
    const callbacks = ['onMove', 'onMoveEnd', 'onChange', 'onDragStart', 'onDragMove', 'onDrop', 'onSnapbackEnd'];
    for (const callback of callbacks) {
        if (config[callback] && typeof config[callback] !== 'function') {
            errors.push(`Invalid ${callback}. Must be a function`);
        }
    }
    
    // Validate color values
    const colorFields = ['whiteSquare', 'blackSquare', 'highlight', 'hintColor'];
    for (const field of colorFields) {
        if (config[field] && !isValidColor(config[field])) {
            errors.push(`Invalid ${field}. Must be a valid CSS color`);
        }
    }
    
    // Validate animation settings
    if (config.moveAnimation && !isValidEasing(config.moveAnimation)) {
        errors.push('Invalid moveAnimation. Must be a valid easing function');
    }
    
    if (config.animationStyle && !['sequential', 'simultaneous'].includes(config.animationStyle)) {
        errors.push('Invalid animationStyle. Must be "sequential" or "simultaneous"');
    }
    
    return {
        success: errors.length === 0,
        errors
    };
}

/**
 * Validates size value
 * @param {number|string} size - Size value
 * @returns {boolean} True if valid
 */
function isValidSize(size) {
    if (size === 'auto') {
        return true;
    }
    
    if (typeof size === 'number') {
        return size > 0 && size <= 5000; // Reasonable upper limit
    }
    
    if (typeof size === 'string') {
        // Check for CSS size values
        return /^\d+(px|em|rem|%|vh|vw)$/.test(size);
    }
    
    return false;
}

/**
 * Validates CSS color value
 * @param {string} color - Color value
 * @returns {boolean} True if valid
 */
function isValidColor(color) {
    if (typeof color !== 'string') {
        return false;
    }
    
    // Hex colors
    if (/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)) {
        return true;
    }
    
    // RGB/RGBA
    if (/^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(,\s*[0-1](\.\d+)?)?\s*\)$/.test(color)) {
        return true;
    }
    
    // HSL/HSLA
    if (/^hsla?\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*(,\s*[0-1](\.\d+)?)?\s*\)$/.test(color)) {
        return true;
    }
    
    // Named colors (basic set)
    const namedColors = [
        'white', 'black', 'red', 'green', 'blue', 'yellow', 'cyan', 'magenta',
        'transparent', 'gray', 'grey', 'brown', 'orange', 'purple', 'pink'
    ];
    
    return namedColors.includes(color.toLowerCase());
}

/**
 * Validates easing function
 * @param {string} easing - Easing function name
 * @returns {boolean} True if valid
 */
function isValidEasing(easing) {
    const validEasing = [
        'linear', 'ease', 'ease-in', 'ease-out', 'ease-in-out',
        'cubic-bezier'
    ];
    
    return validEasing.includes(easing) || 
           /^cubic-bezier\(\s*[\d.-]+\s*,\s*[\d.-]+\s*,\s*[\d.-]+\s*,\s*[\d.-]+\s*\)$/.test(easing);
}

/**
 * Batch validates multiple items
 * @param {Array} items - Array of validation items
 * @returns {Array} Array of validation results
 */
function batchValidate(items) {
    return items.map(item => {
        const { type, value } = item;
        
        switch (type) {
            case 'piece':
                return { ...item, valid: isValidPiece(value) };
            case 'square':
                return { ...item, valid: isValidSquare(value) };
            case 'position':
                return { ...item, valid: isValidPosition(value) };
            case 'fen': {
                const fenResult = validateFenFormat(value);
                return { ...item, valid: fenResult.success, error: fenResult.error };
            }
            case 'move': {
                const moveResult = validateMove(value);
                return { ...item, valid: moveResult.success, error: moveResult.error };
            }
            case 'config': {
                const configResult = validateConfig(value);
                return { ...item, valid: configResult.success, errors: configResult.errors };
            }
            default:
                return { ...item, valid: false, error: 'Unknown validation type' };
        }
    });
}

/**
 * Clears validation cache
 */
function clearValidationCache() {
    validationCache.clear();
}

/**
 * Gets validation cache statistics
 * @returns {Object} Cache statistics
 */
function getValidationCacheStats() {
    return {
        size: validationCache.size,
        maxSize: CACHE_MAX_SIZE
    };
}

/**
 * Animation utilities for Chessboard.js
 */

/**
 * Get the CSS transition duration in milliseconds
 * @param {string|number} time - Time value ('fast', 'slow', or number in ms)
 * @returns {number} Duration in milliseconds
 */
function parseTime(time) {
  if (typeof time === 'number') return time;
  
  switch (time) {
    case 'fast': return 150;
    case 'slow': return 500;
    default: return 200;
  }
}

/**
 * Get the CSS transition function
 * @param {string} animation - Animation type ('ease', 'linear', etc.)
 * @returns {string} CSS transition function
 */
function parseAnimation(animation) {
  const validAnimations = ['ease', 'ease-in', 'ease-out', 'ease-in-out', 'linear'];
  return validAnimations.includes(animation) ? animation : 'ease';
}

/**
 * Create a promise that resolves after animation completion
 * @param {number} duration - Duration in milliseconds
 * @returns {Promise} Promise that resolves after the duration
 */
function animationPromise(duration) {
  return new Promise(resolve => setTimeout(resolve, duration));
}

/**
 * Structured logging system for Chessboard.js
 * @module utils/logger
 * @since 2.0.0
 */

/**
 * Log levels in order of severity
 * @constant
 * @type {Object}
 */
const LOG_LEVELS = Object.freeze({
    DEBUG: 0,
    INFO: 1,
    WARN: 2,
    ERROR: 3,
    NONE: 4
});

/**
 * Default logger configuration
 * @constant
 * @type {Object}
 */
const DEFAULT_CONFIG = Object.freeze({
    level: LOG_LEVELS.INFO,
    enableColors: true,
    enableTimestamp: true,
    enableStackTrace: true,
    maxLogSize: 1000,
    enableConsole: true,
    enableStorage: false,
    storageKey: 'chessboard-logs'
});

/**
 * ANSI color codes for console output
 * @constant
 * @type {Object}
 */
const COLORS = Object.freeze({
    DEBUG: '\x1b[36m',    // Cyan
    INFO: '\x1b[32m',     // Green
    WARN: '\x1b[33m',     // Yellow
    ERROR: '\x1b[31m',    // Red
    RESET: '\x1b[0m'      // Reset
});

/**
 * Structured logger class with configurable output and filtering
 * @class
 */
class Logger {
    /**
     * Creates a new Logger instance
     * @param {Object} [config] - Logger configuration
     * @param {string} [name] - Logger name/namespace
     */
    constructor(config = {}, name = 'Chessboard') {
        this.config = { ...DEFAULT_CONFIG, ...config };
        this.name = name;
        this.logs = [];
        this.startTime = Date.now();
        
        // Create bound methods for better performance
        this.debug = this._createLogMethod('DEBUG');
        this.info = this._createLogMethod('INFO');
        this.warn = this._createLogMethod('WARN');
        this.error = this._createLogMethod('ERROR');
        
        // Performance tracking
        this.performances = new Map();
        
        // Initialize storage if enabled
        if (this.config.enableStorage) {
            this._initStorage();
        }
    }

    /**
     * Creates a log method for a specific level
     * @private
     * @param {string} level - Log level
     * @returns {Function} Log method
     */
    _createLogMethod(level) {
        return (message, data = {}, error = null) => {
            this._log(level, message, data, error);
        };
    }

    /**
     * Core logging method
     * @private
     * @param {string} level - Log level
     * @param {string} message - Log message
     * @param {Object} data - Additional data
     * @param {Error} error - Error object
     */
    _log(level, message, data, error) {
        const levelNumber = LOG_LEVELS[level];
        
        // Filter by level
        if (levelNumber < this.config.level) {
            return;
        }
        
        // Create log entry
        const entry = this._createLogEntry(level, message, data, error);
        
        // Store log entry
        this._storeLogEntry(entry);
        
        // Output to console
        if (this.config.enableConsole) {
            this._outputToConsole(entry);
        }
        
        // Store in localStorage if enabled
        if (this.config.enableStorage) {
            this._storeInStorage(entry);
        }
    }

    /**
     * Creates a structured log entry
     * @private
     * @param {string} level - Log level
     * @param {string} message - Log message
     * @param {Object} data - Additional data
     * @param {Error} error - Error object
     * @returns {Object} Log entry
     */
    _createLogEntry(level, message, data, error) {
        const entry = {
            timestamp: new Date().toISOString(),
            level,
            logger: this.name,
            message,
            data: { ...data },
            runtime: Date.now() - this.startTime
        };
        
        // Add error details if provided
        if (error) {
            entry.error = {
                name: error.name,
                message: error.message,
                stack: this.config.enableStackTrace ? error.stack : null
            };
        }
        
        // Add performance context if available
        if (typeof performance !== 'undefined' && performance.memory) {
            entry.memory = {
                used: Math.round(performance.memory.usedJSHeapSize / 1024 / 1024),
                total: Math.round(performance.memory.totalJSHeapSize / 1024 / 1024)
            };
        }
        
        return entry;
    }

    /**
     * Stores log entry in memory
     * @private
     * @param {Object} entry - Log entry
     */
    _storeLogEntry(entry) {
        this.logs.push(entry);
        
        // Limit log size
        if (this.logs.length > this.config.maxLogSize) {
            this.logs.shift();
        }
    }

    /**
     * Outputs log entry to console
     * @private
     * @param {Object} entry - Log entry
     */
    _outputToConsole(entry) {
        const color = this.config.enableColors ? COLORS[entry.level] : '';
        const reset = this.config.enableColors ? COLORS.RESET : '';
        const timestamp = this.config.enableTimestamp ? 
            `[${new Date(entry.timestamp).toLocaleTimeString()}] ` : '';
        
        const prefix = `${color}${timestamp}[${entry.logger}:${entry.level}]${reset}`;
        const message = `${prefix} ${entry.message}`;
        
        // Choose console method based on level
        const consoleMethod = this._getConsoleMethod(entry.level);
        
        if (Object.keys(entry.data).length > 0 || entry.error) {
            consoleMethod(message, {
                data: entry.data,
                error: entry.error,
                runtime: `${entry.runtime}ms`
            });
        } else {
            consoleMethod(message);
        }
    }

    /**
     * Gets appropriate console method for log level
     * @private
     * @param {string} level - Log level
     * @returns {Function} Console method
     */
    _getConsoleMethod(level) {
        switch (level) {
            case 'DEBUG':
                return console.debug || console.log;
            case 'INFO':
                return console.info || console.log;
            case 'WARN':
                return console.warn || console.log;
            case 'ERROR':
                return console.error || console.log;
            default:
                return console.log;
        }
    }

    /**
     * Initializes localStorage for log storage
     * @private
     */
    _initStorage() {
        if (typeof localStorage === 'undefined') {
            this.config.enableStorage = false;
            return;
        }
        
        try {
            // Test localStorage availability
            localStorage.setItem('test', 'test');
            localStorage.removeItem('test');
        } catch {
            this.config.enableStorage = false;
            console.warn('localStorage not available, disabling log storage');
        }
    }

    /**
     * Stores log entry in localStorage
     * @private
     * @param {Object} entry - Log entry
     */
    _storeInStorage(entry) {
        if (!this.config.enableStorage) {
            return;
        }
        
        try {
            const stored = JSON.parse(localStorage.getItem(this.config.storageKey) || '[]');
            stored.push(entry);
            
            // Limit stored logs
            if (stored.length > this.config.maxLogSize) {
                stored.shift();
            }
            
            localStorage.setItem(this.config.storageKey, JSON.stringify(stored));
        } catch (error) {
            console.warn('Failed to store log entry:', error);
        }
    }

    /**
     * Starts performance measurement
     * @param {string} name - Performance measurement name
     */
    startPerformance(name) {
        this.performances.set(name, {
            start: performance.now(),
            measurements: []
        });
        
        this.debug(`Started performance measurement: ${name}`);
    }

    /**
     * Ends performance measurement
     * @param {string} name - Performance measurement name
     * @returns {number} Duration in milliseconds
     */
    endPerformance(name) {
        const perf = this.performances.get(name);
        if (!perf) {
            this.warn(`Performance measurement not found: ${name}`);
            return 0;
        }
        
        const duration = performance.now() - perf.start;
        perf.measurements.push(duration);
        
        this.debug(`Performance measurement completed: ${name}`, {
            duration: `${duration.toFixed(2)}ms`,
            measurements: perf.measurements.length
        });
        
        return duration;
    }

    /**
     * Gets performance statistics
     * @param {string} name - Performance measurement name
     * @returns {Object} Performance statistics
     */
    getPerformanceStats(name) {
        const perf = this.performances.get(name);
        if (!perf || perf.measurements.length === 0) {
            return null;
        }
        
        const measurements = perf.measurements;
        const total = measurements.reduce((sum, m) => sum + m, 0);
        const avg = total / measurements.length;
        const min = Math.min(...measurements);
        const max = Math.max(...measurements);
        
        return {
            name,
            count: measurements.length,
            total: total.toFixed(2),
            average: avg.toFixed(2),
            min: min.toFixed(2),
            max: max.toFixed(2)
        };
    }

    /**
     * Creates a child logger with a specific namespace
     * @param {string} namespace - Child logger namespace
     * @returns {Logger} Child logger instance
     */
    child(namespace) {
        return new Logger(this.config, `${this.name}:${namespace}`);
    }

    /**
     * Sets log level
     * @param {string} level - Log level
     */
    setLevel(level) {
        if (LOG_LEVELS[level] !== undefined) {
            this.config.level = LOG_LEVELS[level];
        }
    }

    /**
     * Gets current log level
     * @returns {string} Current log level
     */
    getLevel() {
        return Object.keys(LOG_LEVELS).find(key => LOG_LEVELS[key] === this.config.level);
    }

    /**
     * Gets all stored logs
     * @returns {Array} Array of log entries
     */
    getLogs() {
        return [...this.logs];
    }

    /**
     * Clears all stored logs
     */
    clearLogs() {
        this.logs = [];
        
        if (this.config.enableStorage) {
            try {
                localStorage.removeItem(this.config.storageKey);
            } catch (error) {
                console.warn('Failed to clear stored logs:', error);
            }
        }
    }

    /**
     * Exports logs as JSON
     * @returns {string} JSON string of logs
     */
    exportLogs() {
        return JSON.stringify(this.logs, null, 2);
    }

    /**
     * Cleans up resources
     */
    destroy() {
        this.clearLogs();
        this.performances.clear();
    }
}

/**
 * Default logger instance
 * @type {Logger}
 */
const logger = /*#__PURE__*/ new Logger();

/**
 * Creates a logger with specific configuration
 * @param {Object} config - Logger configuration
 * @param {string} name - Logger name
 * @returns {Logger} Logger instance
 */
function createLogger(config, name) {
    return new Logger(config, name);
}

/**
 * Chessboard.js - A beautiful, customizable chessboard widget
 * Main entry point for the library
 * 
 * @version 2.5.0
 * @author alepot55
 * @license ISC
 */


// Version information
const version = '2.5.0';
const build = 'dev';
const buildDate = new Date().toISOString();

// Library information
const info = {
    name: 'Chessboard.js',
    version,
    build,
    buildDate,
    author: 'alepot55',
    license: 'ISC',
    repository: 'https://github.com/alepot55/Chessboard.js',
    homepage: 'https://alepot55.github.io/alepot55/projects/chessboard-js/'
};

exports.AnimationService = AnimationService;
exports.BOARD_LETTERS = BOARD_LETTERS;
exports.BOARD_SIZE = BOARD_SIZE;
exports.BoardService = BoardService;
exports.Chess = Chess;
exports.Chessboard = Chessboard;
exports.ChessboardConfig = ChessboardConfig;
exports.ChessboardError = ChessboardError;
exports.ChessboardFactory = ChessboardFactory;
exports.ConfigurationError = ConfigurationError;
exports.CoordinateService = CoordinateService;
exports.DEFAULT_STARTING_POSITION = DEFAULT_STARTING_POSITION;
exports.DOMError = DOMError;
exports.EventService = EventService;
exports.LOG_LEVELS = LOG_LEVELS;
exports.Logger = Logger;
exports.Move = Move$1;
exports.MoveError = MoveError;
exports.MoveService = MoveService;
exports.PIECE_COLORS = PIECE_COLORS;
exports.PIECE_TYPES = PIECE_TYPES;
exports.PROMOTION_PIECES = PROMOTION_PIECES;
exports.PerformanceMonitor = PerformanceMonitor;
exports.Piece = Piece;
exports.PieceError = PieceError;
exports.PieceService = PieceService;
exports.PositionService = PositionService;
exports.STANDARD_POSITIONS = STANDARD_POSITIONS;
exports.Square = Square;
exports.ValidationError = ValidationError;
exports.ValidationService = ValidationService;
exports.algebraicToCoords = algebraicToCoords;
exports.animationPromise = animationPromise;
exports.batchDOMOperations = batchDOMOperations;
exports.batchValidate = batchValidate;
exports.build = build;
exports.buildDate = buildDate;
exports.chessboardFactory = chessboardFactory;
exports.clearValidationCache = clearValidationCache;
exports.coordsToAlgebraic = coordsToAlgebraic;
exports.createChessboard = createChessboard;
exports.createChessboardFromTemplate = createChessboardFromTemplate;
exports.createLogger = createLogger;
exports.debounce = debounce;
exports.default = Chessboard;
exports.getMemoryUsage = getMemoryUsage;
exports.getSquareColor = getSquareColor;
exports.getValidationCacheStats = getValidationCacheStats;
exports.info = info;
exports.isElementVisible = isElementVisible;
exports.isValidCoords = isValidCoords;
exports.isValidPiece = isValidPiece;
exports.isValidPosition = isValidPosition;
exports.isValidSquare = isValidSquare;
exports.logger = logger;
exports.parseAnimation = parseAnimation;
exports.parseTime = parseTime;
exports.rafThrottle = rafThrottle;
exports.resetTransform = resetTransform;
exports.setTransform = setTransform;
exports.throttle = throttle;
exports.validateConfig = validateConfig;
exports.validateFen = validateFen;
exports.validateFenFormat = validateFenFormat;
exports.validateMove = validateMove;
exports.version = version;
