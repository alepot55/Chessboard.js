# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Chessboard.js is an interactive JavaScript chessboard library published as `@alepot55/chessboardjs`. The rules are a copy of chess.js in `src/utils/chess.js`, used for move validation and rules enforcement.

## Commands

```bash
# Development
npm run dev              # Watch mode with rollup
npm run build            # Build all formats (ESM, CJS, UMD, IIFE)

# Testing
npm test                 # Jest in jsdom, then core/board.test.js with node --test
npm run test:browser     # What only a browser can tell, on the build in dist. BROWSER_PATH for a browser of your own
npm run lint             # ESLint
npm run types            # TypeScript, on tests/types and the build in dist
npm run check            # All of them, with the build: the gate before a push and before npm publish
npm run test:watch       # Watch mode
npm run test:coverage    # With coverage report
```

## Architecture

The codebase follows a service-oriented facade pattern with four layers:

### Layer Structure
- **Presentation**: Components (`Square.js`, `Piece.js`, `Move.js`), EventService, UI adapters
- **Application**: Controllers, 9 core services, use cases
- **Domain**: Entities (Chessboard, GameState), value objects, domain services
- **Infrastructure**: Utilities (DOM, math, performance), chess.js integration

### Core Services (`src/services/`)
| Service | Purpose |
|---------|---------|
| `AccessibilityService` | Roles, names, keys and what is said aloud |
| `AnimationService` | Timings and easings, kept for who imports it |
| `BoardService` | Board state and square management |
| `CoordinateService` | Board orientation and coordinate transformation |
| `EventService` | Everything a hand does: mouse, finger, keys, promotion, drawing |
| `MoveService` | Move validation, calculation, special moves |
| `PieceService` | Brings the page to a position and draws the movement |
| `PositionService` | Position loading, FEN management |
| `ShapeService` | Arrows and circles |
| `ValidationService` | Input validation (FEN, squares, pieces) |

### Main Entry Points
- `src/index.js` - Main exports
- `src/core/Chessboard.js` - Main orchestrator class, initializes all services and provides public API

### Design Patterns
- **Facade**: `Chessboard` class orchestrates all services
- **Observer**: `EventService` for event management
- **Factory**: `ChessboardFactory` for instance creation
- **Strategy**: Animation strategies (sequential/simultaneous)

### How a piece moves

`PieceService.draw()` puts every piece on its square first and then draws the way there with the frames of `src/utils/motion.js`. The page is right at any moment, so a movement can be cut short with no repair. An animated change from code waits for the end of the script that asked for it.

### Variants

`src/variants/index.js` extends the `Chess` class once for each variant and is built on its own as `dist/variants.js`. The board takes one as the option `rules` and never imports them. `tests/unit/variants.json` holds node counts made with another implementation: do not write them again from this code.

### The one-file board

`core/board.js` shares nothing with `src` and imports nothing. It is copied into other projects, so it has no build, and the comment at its top is its documentation: change the two together. `core/board.test.js` is copied with it.

### Compatibility

- `tests/unit/api-2.4.json` lists what 2.4.0 had. A test fails if a name is gone.
- `src/types/chessboard.d.ts` is written by hand. A test compares it with the methods and the options.
- The classes on squares and pieces (`.square`, `.piece`, `.selectedSquareWhite`, `.movedSquareWhite`, `.choice`, `.cover`) are used by the pages of others.
- What is new and visible is off until a page asks for it.

## Key Conventions

- **Private methods**: Underscore prefix (`_initializeBoard()`)
- **Classes**: PascalCase (`ChessboardController`)
- **Constants**: UPPER_SNAKE_CASE (`DEFAULT_ANIMATION_DURATION`)
- **Files**: PascalCase for classes, camelCase for utilities

## Build Output

Rollup generates four formats in `dist/`:
- `chessboard.esm.js` - ES Modules
- `chessboard.cjs` - CommonJS
- `chessboard.umd.js` - UMD
- `chessboard.iife.js` - IIFE (browsers)
- `pieces.js`, `pieces.cjs` - the default pieces as data addresses
- `*.d.ts`, `*.d.cts` - the types, from `src/types`
- `chessboard.css` - the stylesheets of `src/styles`, one after the other

## Public API Categories

- **Position/State**: `getPosition()`, `setPosition()`, `reset()`, `clear()`
- **Moves**: `movePiece()`, `undoMove()`, `redoMove()`, `getLegalMoves()`
- **Pieces**: `getPiece()`, `putPiece()`, `removePiece()`
- **Board**: `flipBoard()`, `setOrientation()`, `resizeBoard()`
- **Game Info**: `fen()`, `turn()`, `isGameOver()`, `isCheckmate()`, `isDraw()`
- **Lifecycle**: `destroy()`, `rebuild()`
