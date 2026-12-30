/**
 * What was there in 2.4.0 is still there, and what is there has its types
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as library from '../../src/index.js';

const before = JSON.parse(readFileSync(join(__dirname, 'api-2.4.json'), 'utf8'));
const types = readFileSync(join(__dirname, '../../src/types/chessboard.d.ts'), 'utf8');
const { Chessboard } = library;

const board = types.slice(types.indexOf('export class ChessboardClass'), types.indexOf('export type Chessboard ='));
const typed = new Set([...board.matchAll(/^ {4}(\w+)\(/gm)].map(([, name]) => name));

test('no export of 2.4.0 is gone', () => {
    expect(before.exports.filter((name) => !(name in library))).toEqual([]);
    expect(before.statics.filter((name) => !(name in Chessboard))).toEqual([]);
});

test('no method of 2.4.0 is gone', () => {
    expect(before.methods.filter((name) => typeof Chessboard.Class.prototype[name] !== 'function')).toEqual([]);
});

test('every method has its type, and every type its method', () => {
    const { prototype } = Object.getPrototypeOf(Chessboard.Class);
    const real = Object.getOwnPropertyNames(prototype).filter((name) => !name.startsWith('_') && name !== 'constructor');
    expect(real.filter((name) => !typed.has(name))).toEqual([]);
    expect([...typed].filter((name) => name !== 'constructor' && !real.includes(name))).toEqual([]);
});

test('every option has its type', () => {
    const options = types.slice(types.indexOf('export interface ChessboardOptions'), types.indexOf('export interface Animate'));
    const named = new Set([...options.matchAll(/^ {4}(\w+)\??:/gm)].map(([, name]) => name));
    const source = readFileSync(join(__dirname, '../../src/core/ChessboardConfig.js'), 'utf8');
    const read = new Set([...source.matchAll(/\bconfig\.(\w+)/g)].map(([, name]) => name));
    expect([...read].filter((name) => !named.has(name))).toEqual([]);
});
