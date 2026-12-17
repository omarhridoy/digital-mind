import { spawn } from 'node:child_process'
import { existsSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const draft = resolve('private/planning/project-review.json')
if (!existsSync(draft)) throw Error('Provide the ignored Phase 07 case study input first.')
const mind = process.argv.includes('--mind')
const graph = resolve('private/planning/mind-review.json')
if (mind && !existsSync(graph)) throw Error('Provide the ignored Phase 08 graph input first.')

const tsconfig = 'private/tsconfig.review.json'
if (!existsSync(tsconfig)) {
  writeFileSync(
    tsconfig,
    JSON.stringify({
      extends: '../tsconfig.json',
      compilerOptions: { paths: { '@/*': ['../src/*'] } },
      include: ['../src/**/*.ts', '../src/**/*.tsx'],
    }),
  )
}

function optionalDraft(name) {
  const file = resolve('private/planning', name)
  return existsSync(file) ? file : ''
}

const child = spawn(
  process.execPath,
  [
    'node_modules/next/dist/bin/next',
    'dev',
    '--hostname',
    '127.0.0.1',
    '--port',
    mind ? '4189' : '4188',
  ],
  {
    env: {
      ...process.env,
      DIGITAL_MIND_PROJECT_REVIEW_FILE: draft,
      DIGITAL_MIND_GRAPH_REVIEW_FILE: mind ? graph : '',
      DIGITAL_MIND_REVIEW_FILE: optionalDraft('career-review.json'),
      DIGITAL_MIND_STORY_REVIEW_FILE: optionalDraft('story-review.json'),
    },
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
