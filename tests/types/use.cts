import library = require('@alepot55/chessboardjs');
import pieces = require('@alepot55/chessboardjs/pieces');

new library.Chessboard({ id: 'board', piecesPath: pieces }).flip();
new library.default('board').destroy();
