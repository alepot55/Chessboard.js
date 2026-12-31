# Changelog

## 2.5.0

Every export, method and option of 2.4.0 is still there.

New:

- Pieces can be dragged with a finger or a pen.
- The board is played from the keyboard, and a screen reader is told what is on each square and each move. `keyboard` and `labels` are the options. An element with a `role` of its own, or hidden with `aria-hidden`, is left as it is.
- Types for TypeScript.
- `@alepot55/chessboardjs/pieces`: the default pieces with no file to serve.
- `premove`, with `onPremove`, `getPremove()` and `cancelPremove()`.
- `drawable`, `shapes()` and `onShapes`: arrows and circles.
- `coordinates` and `checkHighlight`.
- `rules`, with `@alepot55/chessboardjs/variants`: Chess960, King of the Hill, Three-check, Antichess, Atomic, Horde, Racing Kings and Crazyhouse.
- `core/board.js`: a second, smaller board in one file, to copy and edit.
- `movePiece()` takes `"Nf3"` too.
- `id` takes an element too.
- A position can be the first part of a FEN, or `"empty"`.
- `size: "auto"` follows the container when it changes size.
- A visitor who asks the system for less motion sees none.

Changes how a page looks or behaves:

- The last move is marked after a move from code too, and the marks follow undo. `moveHighlight: false` takes them away: the option did nothing before.
- `animationStyle: "sequential"` moves the pieces one after the other, where it faded all of them in again.
- `captureStyle` is used for the captures of a hand too.
- The squares are inside eight `.board-row` elements, which take no space.
- `destroy()` gives the element back its class and style.
- `dist/chessboard.umd.js` and `dist/chessboard.iife.js` are minified.
- The classes `.fade-in` and `.bounce`, which the board did not use, are gone from the stylesheet.

Fixed:

- `lastMove()`, `validateFen()`, `Chessboard.registerTemplate()` and `isValidPosition()` threw.
- A position given as an object could castle with rooks that were not there.
- `orientation: "white"` and `movableColors: "white"` were accepted and not understood.
- Two boards on one page shared size and colours.
- A second move by hand could stop `onMoveEnd` from being called for the first.
- The right button of the mouse dragged pieces.
- `whiteSquare`, `blackSquare`, `hintColor` and `highlight` refused colours such as `oklch()` and `var()`.

## 2.4.0

Changes how a page looks or behaves:

- a1 is dark and h1 is light. `whiteSquare` and `blackSquare` were the wrong way round: a page that passed them swapped must swap them back. `squareColor()` follows.
- `onChange` is called, once for each new position, from a hand or from code.
- `onDragStart` keeps the piece on its square when it returns `false`.
- `loadPgn()` returns `true`, and throws on a PGN that cannot be read. The second argument also takes `animate`.
- `dist/chessboard.cjs.js` is now `dist/chessboard.cjs`, and `require()` works.
- The library no longer writes to the console on every move.

Fixed:

- A tap counted twice, so a piece was picked up and put down at once.
- With `orientation: "b"` from the start, white stood at the bottom and a dragged piece landed on another square.
- A move from code right after `new Chessboard()` made the pieces come in one by one.
- `loadPgn()` left the pieces where they were.
- `getConfig()`, `setConfig()`, `Chessboard.destroyInstance()` and `Chessboard.destroyAll()` threw.
- `highlight()` and `dehighlight()` did nothing.
- `mode: "creative"` and `dropOffBoard: "trash"` threw when used.
- With `clickable: false`, dragging ended after the first plain click on a piece. A press on a piece that could not move did the same.
- `orientation("b")` turned the board twice.
- A piece added with `putPiece()` could not be dragged.
- With a function or an object as `piecesPath`, the pieces offered on promotion had no picture.
- A position given as an object came out turned round with black at the bottom.
- `redoMove()` could play a move taken back before a new one was made.

Also: the assets can be imported by path, the unused dependency on `chess.js` is gone, and the build writes the stylesheet.

## 2.3.0

The first version listed here.
