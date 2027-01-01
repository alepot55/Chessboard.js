# Chessboard.js

A chess board for web pages, with no framework. It draws the position, refuses illegal moves and knows when the game is over. Moves are made with a mouse, a finger or the keyboard, and a screen reader hears them.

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
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@alepot55/chessboardjs@2.5.0/dist/chessboard.css">
<script src="https://cdn.jsdelivr.net/npm/@alepot55/chessboardjs@2.5.0/dist/chessboard.iife.js"></script>

<div id="board"></div>
<p id="said">Click the rook, then the square at the top of its column.</p>

<script>
  const board = new Chessboard({
    id: "board",
    size: 400,
    piecesPath: "https://cdn.jsdelivr.net/npm/@alepot55/chessboardjs@2.5.0/assets/themes/default",
    position: "1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4 w k - 0 17",
    whiteSquare: "#f4f4f4",
    blackSquare: "#c4c4c4",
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
```

```js
import Chessboard from "@alepot55/chessboardjs"
import pieces from "@alepot55/chessboardjs/pieces"
import "@alepot55/chessboardjs/style.css"

const board = new Chessboard({ id: "board", piecesPath: pieces })

board.movePiece("e2e4", { animate: false })
board.getLegalMoves("g8").map((move) => move.san) // ["Nh6", "Nf6"]
board.turn() // "b"
```

`id` is the `id` of an element, or the element itself. The package loads as an ES module, with `require()`, or with the script tag above, and carries its TypeScript types.

<details>
<summary><b>In React</b></summary>

```jsx
import { useEffect, useRef } from "react"
import Chessboard from "@alepot55/chessboardjs"
import pieces from "@alepot55/chessboardjs/pieces"
import "@alepot55/chessboardjs/style.css"

export function Board({ position = "start", onMoveEnd }) {
  const element = useRef(null)
  const board = useRef(null)
  const heard = useRef(onMoveEnd)

  useEffect(() => {
    heard.current = onMoveEnd
  })

  useEffect(() => {
    board.current = new Chessboard({
      id: element.current,
      piecesPath: pieces,
      onMoveEnd: (move) => heard.current?.(move, board.current),
    })
    return () => board.current.destroy()
  }, [])

  useEffect(() => {
    if (board.current.fen() !== position) board.current.setPosition(position)
  }, [position])

  return <div ref={element} />
}
```

</details>

## Copy one file instead

[`core/board.js`](core/board.js) is a second, smaller board in one file with no dependency: rules, pieces, style and board, 10 KB gzipped. It is meant to be copied into a project and edited, by a person or by a coding agent. It is a different board from the package, with an API of its own, and the comment at its top is all of its documentation.

```bash
curl -O https://cdn.jsdelivr.net/npm/@alepot55/chessboardjs@2.5.0/core/board.js
curl -O https://cdn.jsdelivr.net/npm/@alepot55/chessboardjs@2.5.0/core/board.test.js
node --test board.test.js
```

```js
import { Board, chess, square } from "./board.js"

// King of the hill: a king that reaches the centre wins
const rules = {
  ...chess,
  outcome(position, past) {
    const king = ["d4", "e4", "d5", "e5"].map((s) => position.board[square(s)]).find((p) => p === "K" || p === "k")
    return king ? { winner: king === "K" ? "w" : "b", reason: "king of the hill" } : chess.outcome(position, past)
  },
}

const board = new Board(document.querySelector("#board"), { rules })
```

An illegal move throws an error that lists the legal ones, and `String(board)` is the position as text. Take the file for a page that needs its own rules or its own look. Take the package for animations, premoves, arrows, types and updates.

## Variants

```js
import { Atomic } from "@alepot55/chessboardjs/variants"

const board = new Chessboard({ id: "board", piecesPath: pieces, rules: Atomic })

board.game().outcome() // null while the game goes on
```

| | |
| --- | --- |
| `Chess960` | `Chess960.position(518)` is one of the 960 starts. To castle, the king takes its own rook |
| `KingOfTheHill`, `ThreeCheck`, `RacingKings` | A king in the centre, a third check or a king on the last row wins |
| `Antichess` | A capture is a duty, and who has no piece left wins |
| `Atomic` | A capture takes away the pieces around it |
| `Horde` | 36 pawns against an army |
| `Crazyhouse` | A captured piece can be put down again: `board.movePiece("N@f3")`. The board shows no pocket: the page draws it from `board.game().pocket("w")` |

They are classes used like the one of chess.js, so they work without a board too. The tests compare the number of positions they reach with those counted by another implementation. The rules of the variants are a file of their own, 13.4 KB gzipped, and a page that does not import it does not download it.

## Pieces

<p><picture>
  <source media="(min-width: 768px) and (prefers-color-scheme: dark)" srcset=".github/readme/pieces-wide-dark.svg">
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/pieces-narrow-dark.svg">
  <source media="(min-width: 768px)" srcset=".github/readme/pieces-wide-light.svg">
  <img src=".github/readme/pieces-narrow-light.svg" width="100%" alt="The two sets of 12 pieces in the package, default and alepot, over their file names: kw, qw, rw, bw, nw, pw for white and kb, qb, rb, bb, nb, pb for black.">
</picture></p>

`@alepot55/chessboardjs/pieces` is the `default` set inside a script, with no file to serve. Both sets are also files, in `assets/themes/default` and `assets/themes/alepot`: copy a folder where the page can reach it and give its address, `piecesPath: "/pieces"`. A set of your own works too, with the same 12 names.

## What it does, and what it does not

| It does | It does not |
| --- | --- |
| Moves by two clicks or taps, by dragging with a mouse or a finger, from the keyboard, and from code | Play against you: it has the rules, no engine |
| Tells a screen reader what is on each square and each move, in the words you give it | A pocket to drop pieces from, in Crazyhouse |
| Castling, en passant, and a choice of piece on promotion | Boards that are not 8 by 8 |
| Check, checkmate, stalemate and the other draws, and [eight variants](#variants) | Clocks, a list of moves, an evaluation bar |
| Undo, redo, FEN, PGN, and the legal moves of a square | |
| Premoves, arrows and circles, coordinates, the last move and the king in check, when you ask for them | |
| Follows a container that changes size, and a visitor who asks for less motion | |

### Keyboard

Tab reaches the board, the arrows move over it, Enter picks a piece up and puts it down, Escape lets it go. `e` and then `4` goes to e4.

This is on when a hand can move the pieces. If the element has a `role` of its own or is hidden with `aria-hidden`, the page speaks for itself and the board adds nothing. `keyboard: true` or `false` decides in any case.

## Next to other boards

Measured in Chromium 159 on 31 December 2026 by [`bench/run.js`](bench/run.js), which does the same to each board: it drags e2 to e4 with a finger, plays it with the keys the board documents, and tries e2 to e5.

| | Version | Licence | KB | KB with rules | Finger | Keys | Refuses e2 to e5 by itself | Pieces a screen reader is told, of 32 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Chessboard.js** | 2.5.0 | ISC | 31.7 | 31.7 | yes | yes | yes | 32 |
| [gchessboard](https://github.com/mganjoo/gchessboard) | 1.4.0 | MIT | 13.9 | 25.8 | yes | yes | no | 32 |
| [cm-chessboard](https://github.com/shaack/cm-chessboard), with its accessibility extension | 8.15.8 | MIT | 8.4 | 20.3 | yes | yes | no | 32 |
| [chessground](https://github.com/lichess-org/chessground) | 10.5.0 | GPL-3.0 | 12.2 | 24.1 | yes | no | no | 0 |
| [react-chessboard](https://github.com/Clariity/react-chessboard) | 5.12.4 | MIT | 22.1 | 34.0 | yes | yes | no | 0 |

KB are of JavaScript, minified and gzipped, without pieces and styles. "With rules" adds chess.js to the boards that leave the rules to the page. React is not counted.

The others are smaller, and leave the rules to you: a better choice for a position that is only shown, or for a page that already has chess.js. In a React page, react-chessboard is a component and this is not.

## Coming from 2.4.0

Every method and option of 2.4.0 is still there. A page may look different in three ways:

- The last move stays marked after a move from code too. `moveHighlight: false` takes the marks away.
- With `size: "auto"` the board follows its container.
- The squares are inside eight `.board-row` elements, so `#board > .square` in your own styles becomes `#board .square`.

Everything else is in [CHANGELOG.md](CHANGELOG.md).

## Reference

<details>
<summary><b>Methods</b></summary>

Those that move pieces take `{ animate: false }` as last argument.

| Position | |
| --- | --- |
| `fen()`, `getPosition()` | The position as FEN |
| `position()` | The position as an object: `{ e1: "kw", ... }` |
| `setPosition(position)` | `"start"`, `"empty"`, a FEN or its first part, or an object like the one above |
| `reset()` | Back to the `position` of the options |
| `clear()` | Takes every piece off |

| Moves | |
| --- | --- |
| `movePiece("e2e4")` | Plays the move and returns it. `"e7e8q"` promotes, and `"Nf3"` works too. An illegal move throws |
| `isLegal("e2e4")` | `true` or `false` |
| `getLegalMoves("e2")` | The moves of one square: `from`, `to`, `san` and more |
| `undoMove()`, `redoMove()` | The move taken back or played again |
| `getHistory()` | The moves so far: `["e4", "e5"]` |
| `lastMove()` | `{ from: "e2", to: "e4" }`, or `null` |
| `getPremove()`, `cancelPremove()` | The move waiting for its turn |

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
| `pgn()`, `loadPgn(pgn)` | The game as PGN. One that cannot be read throws |
| `game()` | The chess.js object under the board |

| Board | |
| --- | --- |
| `flipBoard()`, `setOrientation("b")`, `getOrientation()` | The side at the bottom |
| `resizeBoard(500)` | Pixels, 50 to 3000, or `"auto"` |
| `highlight("e4")`, `dehighlight("e4")` | Marks a square until the next move or selection |
| `shapes([{ from: "g1", to: "f3" }, { from: "e4", color: "red" }])` | Draws arrows and circles in place of those before. With nothing, returns them |
| `getConfig()`, `setConfig({ hints: false })` | The options, and some of them changed. A wrong value throws and changes nothing |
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
| `id` | The `id` of the element, or the element. Required |
| `position: "start"` | `"start"`, `"empty"`, a FEN or its first part, or `{ e1: "kw", e8: "kb" }` |
| `orientation: "w"` | `"w"` or `"b"`, the side at the bottom |
| `size: "auto"` | Pixels, 50 to 2000, or as large as the container, also when that changes |
| `rules` | A class from `@alepot55/chessboardjs/variants`. Left out, chess |
| `coordinates: false` | Letters and numbers along the edge |
| `piecesPath` | A folder of 12 files. A function or an object that turns `"qw"` into an address works too |
| `ratio: 0.9` | The part of its square a piece fills |

Left out, `piecesPath` is `"../assets/themes/default"`, seen from the page.

| By hand | |
| --- | --- |
| `movableColors: "both"` | `"w"`, `"b"`, `"both"` or `"none"` |
| `mode: "normal"` | `"creative"` lets a hand put any piece on any square, to set up a position. The turn stays as it is |
| `dropOffBoard: "snapback"` | A piece let go outside the board goes back. `"trash"` takes it away |
| `draggable: true` | Moves by dragging |
| `clickable: true` | Moves by two clicks |
| `hints: true` | Legal moves under the pointer. A selected piece shows them in any case |
| `premove: false` | The side of `movableColors` can move before its turn. The move is played when the turn comes, if it is legal then |
| `drawable: false` | Arrows and circles with the right button. Shift makes them red, Alt blue, both yellow |
| `keyboard: "auto"` | `true` or `false` to decide by yourself |
| `labels` | The words for a screen reader: `{ pieces: { p: "pedone" }, empty: "vuota" }`. Those left out stay in English. All of them are in the types |

| Marks | |
| --- | --- |
| `moveHighlight: true` | The two squares of the last move |
| `checkHighlight: false` | The king in check |

| Motion | |
| --- | --- |
| `moveStyle: "slide"` | `slide`, `arc`, `hop`, `teleport`, `fade` |
| `moveTime: "fast"` | Milliseconds up to 10,000, or `veryFast` 100, `fast` 200, `normal` 400, `slow` 600, `verySlow` 1000 |
| `moveEasing: "ease"` | For `slide`: `ease`, `linear`, `ease-in`, `ease-out`, `ease-in-out` |
| `moveArcHeight: 0.3` | For `arc` and `hop`: part of the distance, up to 1 |
| `landingEffect: "none"` | `none`, `bounce`, `pulse`, `settle` |
| `landingDuration: 150` | Milliseconds, up to 2000 |
| `captureStyle: "fade"` | `fade`, `shrink`, `explode`, `instant` |
| `appearanceStyle: "fade"` | `fade`, `pulse`, `pop`, `drop`, `instant`. For pieces that enter the board |
| `captureTime: "fast"` | Like `moveTime`, and so is `appearanceTime` |
| `snapbackTime: "fast"` | An illegal drag on its way back |
| `flipMode: "visual"` | `visual` turns the board at once, `animate` lets the pieces travel, `none` leaves the drawing alone |
| `animationStyle: "simultaneous"` | The rook castles with the king. `sequential`: after it, and a new position moves its pieces one after the other |

When several pieces move from code, each starts `simultaneousAnimationDelay` after the one before: 100 milliseconds.

| Colours | Default |
| --- | --- |
| `whiteSquare`, `blackSquare` | `#f0d9b5`, `#b58863` |
| `selectedSquareWhite`, `selectedSquareBlack` | `#ababaa` |
| `movedSquareWhite`, `movedSquareBlack` | `#f1f1a0`, `#e9e981` |
| `hintColor` | `#ababaa` |
| `highlight`, under a dragged piece | `yellow` |
| `checkedSquare`, `premoveSquare` | `#e0442f`, `#7f9fbf` |
| `choiceSquare`, `coverSquare`, on promotion | `white`, `black` |

They take any CSS colour, `var(--mine)` too.

These are accepted and change nothing: `onlyLegalMoves`, `overHighlight`, `dragStyle`, `dragScale`, `dragOpacity`, `dropCenterTime`, `dropCenterAnimation`, `fadeTime`, `fadeAnimation`, `moveAnimation`.

</details>

<details>
<summary><b>Callbacks</b></summary>

`onChange` hears every new position. The others hear what a hand does, and a move made from code calls none of them.

| Callback | When |
| --- | --- |
| `onMove(move)` | A legal move is about to be played. Return `true` to let it through, `false` to refuse it. The squares are `move.from.id` and `move.to.id` |
| `onMoveEnd(move)` | It has been played: `move.san`, `move.from`, `move.to`. No `san` with `mode: "creative"` |
| `onChange(fen)` | The position is not the one of before, whatever changed it |
| `onDragStart(square, piece)` | A piece leaves its square. Return `false` to keep it there |
| `onDragMove(from, to, piece)` | It moves over the board. `to` is `null` outside it |
| `onDrop(from, to, piece)` | It is let go |
| `onSnapbackEnd(square, piece)` | The move was refused and the piece goes back |
| `onPremove(move)` | A move is waiting for its turn: `move.from`, `move.to` |
| `onShapes(shapes)` | An arrow or a circle was drawn or taken away by hand |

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

`Chessboard.create("board", options)` does it without a name. `Chessboard.getInstance("board")` and `Chessboard.listInstances()` find the boards made in these two ways, `Chessboard.destroyInstance("board")` and `Chessboard.destroyAll()` take them down.

</details>

<details>
<summary><b>Build and test</b></summary>

```bash
git clone https://github.com/alepot55/Chessboard.js
cd Chessboard.js
npm ci
npx playwright install chromium
npm run check
```

`check` runs the lint, the tests, the build, the types and the tests in a browser. `npm test` alone needs no browser. The build writes `dist`. The comparison above is in `bench`: `npm install && npm start` there.

</details>

## Licence

[ISC](LICENSE), by [Alessandro Potenza](https://alepot55.github.io/alepot55/).

The rules are a copy of [chess.js](https://github.com/jhlywa/chess.js) by Jeff Hlywa, under the BSD 2-Clause licence, which stands at the top of `src/utils/chess.js`. The `default` pieces are drawings by [Colin M.L. Burnett](https://en.wikipedia.org/wiki/User:Cburnett) from Wikimedia Commons.

This is not the jQuery library of the same name at chessboardjs.com.
