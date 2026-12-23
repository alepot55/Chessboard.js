# Chessboard.js

A chess board for web pages, with no framework. It draws the position, refuses illegal moves and knows when the game is over.

<p><a href="https://alepot55.github.io/alepot55/projects/chessboard-js/"><picture>
  <source media="(min-width: 768px) and (prefers-color-scheme: dark)" srcset=".github/readme/board-wide-dark.svg">
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/board-narrow-dark.svg">
  <source media="(min-width: 768px)" srcset=".github/readme/board-wide-light.svg">
  <img src=".github/readme/board-narrow-light.svg" width="100%" alt="A chess position with the white rook on d1 picked up and a green dot on each of the 11 squares it can go to. Beside it, three calls and their answers: getLegalMoves of d1 gives 11 moves, movePiece d1d8 gives Rd8#, isCheckmate gives true.">
</picture></a></p>

Paul Morphy's last move, Paris 1858: the green dots are where the rook can go, and beside each call is what the board answers.

**[Play a move in the browser](https://alepot55.github.io/alepot55/projects/chessboard-js/)**, or save this as `board.html` and open it:

```html
<!doctype html>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@alepot55/chessboardjs@2.3.0/dist/chessboard.css">
<script src="https://cdn.jsdelivr.net/npm/@alepot55/chessboardjs@2.3.0/dist/chessboard.iife.js"></script>

<div id="board"></div>
<p id="said">Click the rook, then the square at the top of its column.</p>

<script>
  const board = new Chessboard({
    id: "board",
    size: 400,
    piecesPath: "https://cdn.jsdelivr.net/npm/@alepot55/chessboardjs@2.3.0/assets/themes/default",
    position: "1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4 w k - 0 17",
    whiteSquare: "#c4c4c4", // these two are swapped on purpose: see "Known bugs in 2.3.0"
    blackSquare: "#f4f4f4",
    hintColor: "#00854a",
    onMoveEnd: (move) => {
      document.getElementById("said").textContent = move.san + (board.isCheckmate() ? ", checkmate" : "")
    },
  })
</script>
```

## Install

```bash
npm i @alepot55/chessboardjs
mkdir -p public
cp -r node_modules/@alepot55/chessboardjs/assets/themes/default public/pieces
```

```js
import Chessboard from "@alepot55/chessboardjs"
import "@alepot55/chessboardjs/dist/chessboard.css"

const board = new Chessboard({ id: "board", piecesPath: "/pieces", size: 400 })

board.movePiece("e2e4", { animate: false })
board.getLegalMoves("g8").map((move) => move.san) // ["Nh6", "Nf6"]
board.turn() // "b"
```

The page needs an element with that `id`, and `public` stands for the folder your bundler serves as it is. The package loads as an ES module or with the script tag above; `require()` fails in Node.

## Pieces

<p><picture>
  <source media="(min-width: 768px) and (prefers-color-scheme: dark)" srcset=".github/readme/pieces-wide-dark.svg">
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/pieces-narrow-dark.svg">
  <source media="(min-width: 768px)" srcset=".github/readme/pieces-wide-light.svg">
  <img src=".github/readme/pieces-narrow-light.svg" width="100%" alt="The two sets of 12 pieces in the package, default and alepot, over their file names: kw, qw, rw, bw, nw, pw for white and kb, qb, rb, bb, nb, pb for black.">
</picture></p>

The package has two sets, in `assets/themes/default` and `assets/themes/alepot`. `piecesPath` is the address of a folder with these 12 files, `kw.svg` to `pb.svg`, so a set of your own works too.

## What it does, and what it does not

| It does | It does not |
| --- | --- |
| Moves by two clicks, by dragging with a mouse, and from code | Play against you: it has the rules, no engine |
| Castling, en passant, and a choice of piece on promotion | Work from the keyboard or name its pieces to a screen reader |
| Check, checkmate, stalemate and the other draws | Write the coordinates along the edge |
| Undo, redo, FEN, PGN, and the legal moves of a square | Follow a container that changes size: call `resizeBoard(400)` |
| Either side at the bottom, your own colours and pieces | Give two boards on one page different sizes or colours |

## Known bugs in 2.3.0

**A tap counts twice.** On a touch screen a piece is picked up and put down at once. Until this is fixed, let only the click through. Pieces do not follow a finger: tap the piece, then the square.

```js
const element = document.getElementById("board")
element.addEventListener(
  "touchstart",
  (event) => event.stopPropagation(),
  { capture: true, passive: true },
)
```

**The two colours are the wrong way round.** a1 comes out light, and on a chess board it is dark. Pass them swapped: `whiteSquare: "#b58863"` and `blackSquare: "#f0d9b5"`.

<details>
<summary><b>Seven smaller ones, and what to do instead</b></summary>

- A move played from code right after `new Chessboard()` makes the pieces come in one by one, for three seconds. Give that move `{ animate: false }`.
- `onChange` is never called. `onMoveEnd` reports the moves made by hand.
- `loadPgn()` reads the game and leaves the pieces where they were. Call `forceSync()` after it.
- `getConfig()`, `setConfig()`, `Chessboard.destroyInstance()` and `Chessboard.destroyAll()` throw. Call `destroy()` on the board and make a new one.
- `highlight()` and `dehighlight()` do nothing.
- `mode: "creative"` and `dropOffBoard: "trash"` throw as soon as they are used. Set up a position with `putPiece()` and `removePiece()`.
- `clickable: false` also ends dragging, after the first plain click on a piece. For a board that only shows a position, use `movableColors: "none"`.

</details>

## Reference

<details>
<summary><b>Methods</b></summary>

Those that move pieces take `{ animate: false }` as last argument.

| Position | |
| --- | --- |
| `fen()`, `getPosition()` | The position as FEN |
| `position()` | The position as an object: `{ e1: "kw", ... }` |
| `setPosition(position)` | `"start"`, a FEN, or an object like the one above |
| `reset()` | Back to the `position` of the options |
| `clear()` | Takes every piece off |

| Moves | |
| --- | --- |
| `movePiece("e2e4")` | Plays the move and returns it. `"e7e8q"` promotes. An illegal move throws |
| `isLegal("e2e4")` | `true` or `false` |
| `getLegalMoves("e2")` | The moves of one square: `from`, `to`, `san` and more |
| `undoMove()`, `redoMove()` | The move taken back or played again |
| `getHistory()` | The moves so far: `["e4", "e5"]` |

| Pieces | |
| --- | --- |
| `getPiece("e4")` | `"wp"`, colour first, or `null` |
| `putPiece("qw", "d4")` | Either order: `"qw"` or `"wq"` |
| `removePiece("d4")` | Takes it off |

| Game | |
| --- | --- |
| `turn()` | `"w"` or `"b"` |
| `isGameOver()`, `isCheckmate()`, `isDraw()`, `inCheck()` | `true` or `false` |
| `isStalemate()`, `isThreefoldRepetition()`, `isInsufficientMaterial()`, `isDrawByFiftyMoves()` | Which draw it is |
| `pgn()`, `loadPgn(pgn)` | The game as PGN |
| `game()` | The chess.js object under the board |

| Board | |
| --- | --- |
| `flipBoard()`, `setOrientation("b")`, `getOrientation()` | The side at the bottom |
| `resizeBoard(500)` | Pixels, 50 to 3000 |
| `rebuild()` | Draws the board again from its options. The game is lost |
| `destroy()` | Empties the element and lets go of it |

These change the option of the same name while the board is up: `setMoveStyle`, `setMoveTime`, `setMoveEasing`, `setCaptureStyle`, `setAppearanceStyle`, `setLandingEffect`, `setFlipMode`.

Older names still work: `move`, `start`, `insert`, `get`, `piece`, `undo`, `redo`, `history`, `flip`, `load`, `resize`, `clearBoard`.

</details>

<details>
<summary><b>Options</b></summary>

Each one with its default.

| Board | |
| --- | --- |
| `id` | The `id` of the element. Required |
| `position: "start"` | `"start"`, a FEN, or `{ e1: "kw", e8: "kb" }`. An object works with white at the bottom only |
| `orientation: "w"` | `"w"` or `"b"`, the side at the bottom |
| `size: "auto"` | Pixels, 50 to 2000, or the size of the element when the board is made |
| `piecesPath` | A folder of 12 files. A function or an object that turns `"qw"` into an address works too, except for the pieces offered on promotion |
| `ratio: 0.9` | The part of its square a piece fills |

Left out, `piecesPath` is `"../assets/themes/default"`, seen from the page.

| By hand | |
| --- | --- |
| `movableColors: "both"` | `"w"`, `"b"`, `"both"` or `"none"` |
| `draggable: true` | Moves by dragging |
| `clickable: true` | Moves by two clicks |
| `hints: true` | Legal moves under the pointer. A selected piece shows them in any case |

| Motion | |
| --- | --- |
| `moveStyle: "slide"` | `slide`, `arc`, `hop`, `teleport`, `fade` |
| `moveTime: "fast"` | Milliseconds up to 10,000, or `veryFast` 100, `fast` 200, `normal` 400, `slow` 600, `verySlow` 1000 |
| `moveEasing: "ease"` | For `slide`: `ease`, `linear`, `ease-in`, `ease-out`, `ease-in-out` |
| `moveArcHeight: 0.3` | For `arc` and `hop`: part of the distance, up to 1 |
| `landingEffect: "none"` | `none`, `bounce`, `pulse`, `settle` |
| `landingDuration: 150` | Milliseconds, up to 2000 |
| `captureStyle: "fade"` | `fade`, `shrink`, `explode`, `instant`. For captures played from code |
| `appearanceStyle: "fade"` | `fade`, `pulse`, `pop`, `drop`, `instant`. For pieces that enter the board |
| `captureTime: "fast"` | Like `moveTime`, and so is `appearanceTime` |
| `snapbackTime: "fast"` | An illegal drag on its way back |
| `flipMode: "visual"` | `visual` turns the board at once, `animate` lets the pieces travel, `none` leaves the drawing alone |
| `animationStyle: "simultaneous"` | The rook castles with the king. `sequential`: after it, and a move from code fades in every piece again |

When several pieces move from code, each starts `simultaneousAnimationDelay` after the one before: 100 milliseconds.

| Colours | Default |
| --- | --- |
| `whiteSquare`, `blackSquare` | `#f0d9b5`, `#b58863` |
| `selectedSquareWhite`, `selectedSquareBlack` | `#ababaa` |
| `movedSquareWhite`, `movedSquareBlack` | `#f1f1a0`, `#e9e981` |
| `hintColor` | `#ababaa` |
| `highlight`, under a dragged piece | `yellow` |
| `choiceSquare`, `coverSquare`, on promotion | `white`, `black` |

`whiteSquare`, `blackSquare`, `hintColor` and `highlight` take hex, `rgb(0, 0, 0)` or a basic name such as `white`; the others take any CSS colour.

These are accepted and change nothing in 2.3.0: `onlyLegalMoves`, `moveHighlight`, `overHighlight`, `dragStyle`, `dragScale`, `dragOpacity`, `snapbackEasing`, `dropCenterTime`, `dropCenterAnimation`, `fadeTime`, `fadeAnimation`, `moveAnimation`.

</details>

<details>
<summary><b>Callbacks</b></summary>

They hear what a hand does. A move made from code calls none of them.

| Callback | When |
| --- | --- |
| `onMove(move)` | A legal move is about to be played. Return `true` to let it through, `false` to refuse it. The squares are `move.from.id` and `move.to.id` |
| `onMoveEnd(move)` | It has been played: `move.san`, `move.from`, `move.to` |
| `onDragStart(square, piece)` | A piece leaves its square |
| `onDragMove(from, to, piece)` | It moves over the board. `to` is `null` outside it |
| `onDrop(from, to, piece)` | It is let go |
| `onSnapbackEnd(square, piece)` | The move was refused and the piece goes back |

</details>

<details>
<summary><b>Ready-made settings</b></summary>

```js
const board = Chessboard.fromTemplate("board", "puzzle", { piecesPath: "/pieces" })
```

| Name | Size | |
| --- | --- | --- |
| `basic` | 400 | The defaults |
| `analysis` | 600 | The defaults |
| `puzzle` | 450 | The rook castles after the king |
| `tournament` | 500 | The same, clicks only, no legal moves under the pointer |
| `demo` | `auto` | Not to be moved by hand |

`Chessboard.create("board", options)` does it without a name. `Chessboard.getInstance("board")` and `Chessboard.listInstances()` find the boards made in these two ways.

</details>

<details>
<summary><b>Build and test</b></summary>

```bash
git clone https://github.com/alepot55/Chessboard.js
cd Chessboard.js
npm ci
npm test
npm run build
```

The tests run in jsdom. The build writes the four scripts in `dist`, and not `dist/chessboard.css`: that is `board.css`, `pieces.css` and `animations.css` of `src/styles`, one after the other.

</details>

## Licence

ISC, by [Alessandro Potenza](https://alepot55.github.io/alepot55/).

The rules are a copy of [chess.js](https://github.com/jhlywa/chess.js) by Jeff Hlywa, under the BSD 2-Clause licence, which stands at the top of `src/utils/chess.js`. The `default` pieces are drawings by [Colin M.L. Burnett](https://en.wikipedia.org/wiki/User:Cburnett) from Wikimedia Commons.

This is not the jQuery library of the same name at chessboardjs.com.
