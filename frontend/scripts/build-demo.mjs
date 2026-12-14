import { spawnSync } from 'node:child_process'
import { copyFileSync } from 'node:fs'

const result = spawnSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    VITE_DEMO: 'true',
    VITE_BASE: '/ozon-pricing/',
  },
})

if (result.status !== 0) {
  process.exit(result.status ?? 1)
}

copyFileSync('dist/index.html', 'dist/404.html')
console.log('demo build ready: dist/ and dist/404.html')
