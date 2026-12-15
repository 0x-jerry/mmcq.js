import { defineConfig } from 'tsdown'
import importBin from 'unplugin-import-bin/rollup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'iife'],
  dts: true,
  clean: true,
  exports: true,
  globalName: 'MMCQJS',
  define: { 'import.meta.url': 'undefined' },
  plugins: [importBin()],
  outputOptions(options, format) {
    if (format === 'iife') {
      return { ...options, entryFileNames: '[name].global.js' }
    }
    return options
  },
})
