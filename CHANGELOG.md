# Changelog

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
