/**
 * Chessboard.js - A beautiful, customizable chessboard widget
 * Entry point for the core library
 * @module core
 * @since 2.0.0
 */

import ChessboardClass from './Chessboard.js';
import ChessboardConfig from './ChessboardConfig.js';
import {
    ChessboardFactory,
    chessboardFactory,
    createChessboard,
    createChessboardFromTemplate
} from './ChessboardFactory.js';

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
    return new ChessboardClass(optionsOf(target, config));
}

/** The same as a class, to extend */
class ChessboardWrapper extends ChessboardClass {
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

// --- EXPORTS ---
export {
    Chessboard,
    ChessboardConfig,
    ChessboardFactory,
    chessboardFactory,
    createChessboard,
    createChessboardFromTemplate
};

export default Chessboard;
