// Separate loopback process. Never enable private inputs on the normal dev server.
import { existsSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { spawnSync } from 'node:child_process'

const file = resolve('private/planning/career-review.json')
if (!existsSync(file)) throw Error('Provide the ignored career review data first.')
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
const run = spawnSync(
  process.execPath,
  ['node_modules/next/dist/bin/next', 'dev', '--hostname', '127.0.0.1', '--port', '4185'],
  {
    env: { ...process.env, DIGITAL_MIND_REVIEW_FILE: file },
    stdio: 'inherit',
    windowsHide: true,
  },
)
if (run.error) throw run.error
process.exitCode = run.status ?? 1
