// Use a dedicated loopback development process for the ignored editorial input.
import { existsSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { spawn } from 'node:child_process'

const fixture = process.argv.includes('--fixture')
const file = resolve(
  fixture ? 'tests/fixtures/story-gallery.json' : 'private/planning/story-review.json',
)
if (!existsSync(file)) throw Error('Provide the ignored Phase 06 review data first.')
const tsconfig = 'private/tsconfig.review.json'
if (!existsSync(tsconfig))
  writeFileSync(
    tsconfig,
    JSON.stringify({
      extends: '../tsconfig.json',
      compilerOptions: { paths: { '@/*': ['../src/*'] } },
      include: ['../src/**/*.ts', '../src/**/*.tsx'],
    }),
  )

const port = fixture ? '4187' : '4186'
const child = spawn(
  process.execPath,
  ['node_modules/next/dist/bin/next', 'dev', '--hostname', '127.0.0.1', '--port', port],
  {
    env: { ...process.env, DIGITAL_MIND_REVIEW_FILE: '', DIGITAL_MIND_STORY_REVIEW_FILE: file },
    stdio: 'inherit',
    windowsHide: true,
  },
)
child.on('error', (error) => {
  throw error
})
child.on('exit', (code) => {
  process.exitCode = code ?? 1
})
