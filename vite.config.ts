import { defineConfig } from 'vite'
import path from 'path'
import tsConfig from './tsconfig.json'

// --- FIX ---
// Explicitly type the paths parameter
function formatPaths(paths: Record<string, string[]>)  {
  let obj: Record<string, string> = {}
  for (const pathKey of Object.keys(paths)) {
    // Handling the array of paths typically found in tsconfig
    obj[pathKey.split('/*')[0]] = path.resolve(__dirname, './' + paths[pathKey][0].slice(2, paths[pathKey].includes('/*') ? -2 : -1))
  }
  return obj
}
// -----------

export default defineConfig({
  server: {
    fs: {
      allow: ['..']
    }
  },
  resolve: {
    // Only call formatPaths if paths actually exist in tsconfig
    alias: formatPaths(tsConfig.compilerOptions.paths || {})
  }
})
