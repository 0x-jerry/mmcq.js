import { defineConfig } from 'tsdown'
import importBin from 'unplugin-import-bin/rollup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm', 'iife'],
  dts: true,
  clean: true,
  fixedExtension: false,
  globalName: 'MMCQJS',
  define: { 'import.meta.url': 'undefined' },
  plugins: [importBin()],
  treeshake: true,
  outputOptions(options, format) {
    if (format === 'iife') {
      return { ...options, entryFileNames: '[name].global.js' }
    }
    return options
  },
})
