import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import resolve from '@rollup/plugin-node-resolve';
import replace from '@rollup/plugin-replace';
import terser from '@rollup/plugin-terser';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

/** A drawing as an address that carries it, readable enough to stay short once compressed */
const inline = (svg) => `data:image/svg+xml,${svg.trim().replace(/\s+/g, ' ').replace(/> </g, '><').replace(/"/g, "'")
    .replace(/[%#<>{}]/g, encodeURIComponent)}`;

/** What is written next to the scripts: the stylesheet, the types, and the default pieces as a module */
const files = {
    name: 'files',
    writeBundle({ format }) {
        if (format !== 'es') return;
        const write = (name, text) => writeFileSync(new URL(`../dist/${name}`, import.meta.url), text);
        mkdirSync(new URL('../dist', import.meta.url), { recursive: true });
        write('chessboard.css', ['board', 'pieces'].map((name) => read(`src/styles/${name}.css`)).join('\n'));

        const folder = 'assets/themes/default';
        const pieces = Object.fromEntries(readdirSync(new URL(`../${folder}`, import.meta.url))
            .filter((name) => name.endsWith('.svg'))
            .map((name) => [name.slice(0, 2), inline(read(`${folder}/${name}`))]));
        const text = JSON.stringify(pieces, null, 2);
        const credit = '/** The default pieces, drawn by Colin M.L. Burnett, with no file to serve: new Chessboard({ piecesPath: pieces }) */\n';
        write('pieces.js', `${credit}const pieces = ${text};\nexport default pieces;\n`);
        write('pieces.cjs', `${credit}module.exports = ${text};\n`);

        const types = read('src/types/chessboard.d.ts');
        write('chessboard.d.ts', types);
        write('chessboard.d.cts', types);
        write('pieces.d.ts', read('src/types/pieces.d.ts'));
        const rules = read('src/types/variants.d.ts');
        write('variants.d.ts', rules);
        write('variants.d.cts', rules.replaceAll("'./chessboard.js'", "'./chessboard.cjs'"));
        write('pieces.d.cts', read('src/types/pieces.d.ts').replace('export default pieces', 'export = pieces'));
    }
};

const GLOBAL = 'var Chessboard = ChessboardLib.default; if (typeof window !== "undefined") { window.Chessboard = Chessboard; '
    + 'Object.keys(ChessboardLib).forEach(function (key) { if (key !== "default") Chessboard[key] = ChessboardLib[key]; }); }';

/** For the pages that load the file as it is. The two for bundlers stay readable, and are made small there */
const small = terser({ format: { comments: /@license/ }, mangle: { keep_classnames: true } });

export default [{
    input: 'src/index.js',
    output: [
        { file: 'dist/chessboard.esm.js', format: 'es' },
        { file: 'dist/chessboard.cjs', format: 'cjs', exports: 'named' },
        { file: 'dist/chessboard.umd.js', format: 'umd', exports: 'named', name: 'Chessboard', plugins: [small] },
        { file: 'dist/chessboard.iife.js', format: 'iife', exports: 'named', name: 'ChessboardLib', footer: GLOBAL, plugins: [small] }
    ],
    plugins: [
        replace({
            'process.env.NODE_ENV': JSON.stringify('production'),
            'process.env.BUILD_NUMBER': JSON.stringify(''),
            'process.env.BUILD_DATE': JSON.stringify(''),
            preventAssignment: true
        }),
        resolve(),
        files
    ]
}, {
    input: 'src/variants/index.js',
    output: [
        { file: 'dist/variants.js', format: 'es' },
        { file: 'dist/variants.cjs', format: 'cjs', exports: 'named' }
    ]
}];
