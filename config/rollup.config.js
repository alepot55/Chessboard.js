import { readFileSync } from 'node:fs';
import resolve from '@rollup/plugin-node-resolve';
import replace from '@rollup/plugin-replace';

/** dist/chessboard.css: the three stylesheets, one after the other */
const styles = {
  name: 'styles',
  generateBundle({ format }) {
    if (format !== 'es') return;
    const source = ['board', 'pieces', 'animations']
      .map((name) => readFileSync(new URL(`../src/styles/${name}.css`, import.meta.url), 'utf8'))
      .join('');
    this.emitFile({ type: 'asset', fileName: 'chessboard.css', source });
  }
};

export default {
  input: 'src/index.js',
  output: [
    {
      file: 'dist/chessboard.esm.js', // ES modules
      format: 'esm'
    },
    {
      file: 'dist/chessboard.cjs', // CommonJS
      format: 'cjs',
      exports: 'named'
    },
    {
      file: 'dist/chessboard.umd.js', // UMD
      format: 'umd',
      exports: 'named',
      name: 'Chessboard'
    },
    {
      file: 'dist/chessboard.iife.js', // IIFE per browser
      format: 'iife',
      exports: 'named',
      name: 'ChessboardLib',
      footer: 'var Chessboard = ChessboardLib.default; if (typeof window !== "undefined") { window.Chessboard = Chessboard; Object.keys(ChessboardLib).forEach(key => { if (key !== "default") Chessboard[key] = ChessboardLib[key]; }); }'
    }
  ],
  plugins: [
    replace({
      'process.env.NODE_ENV': JSON.stringify('production'),
      'process.env.BUILD_NUMBER': JSON.stringify(''),
      'process.env.BUILD_DATE': JSON.stringify(''),
      preventAssignment: true
    }),
    resolve(),
    styles
  ]
};
