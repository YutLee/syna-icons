const resolve = require('@rollup/plugin-node-resolve');
const commonjs = require('@rollup/plugin-commonjs');
const typescript = require('@rollup/plugin-typescript');
const { terser } = require('rollup-plugin-terser');
const dtsModule = require('rollup-plugin-dts');
const dts = dtsModule && dtsModule.default ? dtsModule.default : dtsModule;

const pkg = require('./package.json');

module.exports = {
  input: 'src/index.tsx',
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  output: [
    { file: pkg.main, format: 'cjs', exports: 'named' },
    { file: pkg.module, format: 'es' },
  ],
  plugins: [
    resolve({ extensions: ['.js', '.jsx', '.ts', '.tsx'] }),
    commonjs(),
    typescript({ tsconfig: './tsconfig.json' }),
    terser(),
  ],
};
