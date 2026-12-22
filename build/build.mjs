// Bundles lib/yves.mjs into dist/yves.js as a UMD file (CommonJS, AMD or window.yves).
// The export shape matches the old browserify --standalone build: { default: yves }.
import { build } from 'esbuild'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))

await build({
  absWorkingDir: root,
  entryPoints: ['lib/yves.mjs'],
  outfile: 'dist/yves.js',
  bundle: true,
  platform: 'browser',
  format: 'iife',
  globalName: '__yves',
  inject: ['build/shims.mjs'],
  logLevel: 'warning',
  banner: {
    js: '(function (root, factory) {\n' +
      '  if (typeof exports === "object" && typeof module !== "undefined") module.exports = factory()\n' +
      '  else if (typeof define === "function" && define.amd) define([], factory)\n' +
      '  else root.yves = factory()\n' +
      '})(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : this, function () {',
  },
  footer: { js: 'return __yves\n});' },
})
