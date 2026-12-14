import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { configure } from '../../frameworks/configs.mjs'
import { selectedFor, orderFor } from '../../frameworks/order.mjs'
import { frameworkFamily } from '../../frameworks/fixtures.mjs'

for (const pool of ['vmForks', 'vmThreads']) test(`${pool} changes only the pool and cannot be mislabeled as browser mode`, (t) => {
  const directory = mkdtempSync(join(tmpdir(), 'framework-pools-'))
  t.after(() => rmSync(directory, { recursive: true, force: true }))
  const item = { id: 'react' }
  configure(join(directory, 'default'), 'rstest', item)
  configure(join(directory, 'vm'), `rstest-${pool}`, item)
  const normal = readFileSync(join(directory, 'default/rstest.config.mjs'), 'utf8')
  const vm = readFileSync(join(directory, 'vm/rstest.config.mjs'), 'utf8')
  assert(vm.includes(`pool: '${pool}',`))
  assert.equal(vm.replace(`pool: '${pool}',`, ''), normal)
  const requested = ['rstest', `rstest-${pool}`]
  assert.deepEqual(selectedFor({ suite: 'main', item }, requested), requested)
  assert.deepEqual(selectedFor({ suite: 'browser', item }, requested), ['rstest'])
})

test('Vitest vmForks changes only the pool and uses the Vitest CLI and test adaptation', (t) => {
  const directory = mkdtempSync(join(tmpdir(), 'vitest-vmforks-'))
  t.after(() => rmSync(directory, { recursive: true, force: true }))
  const item = { id: 'react' }
  configure(join(directory, 'default'), 'vitest', item)
  configure(join(directory, 'vm'), 'vitest-vmForks', item)
  const normal = readFileSync(join(directory, 'default/vitest.config.mjs'), 'utf8')
  const vm = readFileSync(join(directory, 'vm/vitest.config.mjs'), 'utf8')
  assert(vm.includes("pool: 'vmForks',"))
  assert.equal(vm.replace("pool: 'vmForks',", ''), normal)
  assert.equal(frameworkFamily('vitest-vmForks'), 'vitest')
  const requested = ['jest', 'vitest', 'vitest-vmForks', 'rstest', 'rstest-vmForks']
  assert.deepEqual(selectedFor({ suite: 'main', item }, requested), requested)
  assert.deepEqual(selectedFor({ suite: 'coverage', item }, requested), requested)
  assert.deepEqual(selectedFor({ suite: 'browser', item }, requested), ['vitest', 'rstest'])
})

test('five runners rotate in both directions and occupy each position twice in ten rounds', () => {
  const selected = ['jest', 'vitest', 'vitest-vmForks', 'rstest', 'rstest-vmForks']
  const rounds = Array.from({ length: 10 }, (_, round) => orderFor(selected, round))
  for (const order of rounds) assert.deepEqual([...order].sort(), [...selected].sort())
  for (const framework of selected)
    for (let position = 0; position < selected.length; position++)
      assert.equal(rounds.filter((order) => order[position] === framework).length, 2)
  assert.deepEqual(rounds[0], selected)
  assert.deepEqual(rounds[5], [...selected].reverse())
})

test('Rstest browser configs use browser.instances and reporter records both 0.12 and 1.0 failure statuses', async (t) => {
  const directory = mkdtempSync(join(tmpdir(), 'rstest-rc0-compat-'))
  t.after(() => rmSync(directory, { recursive: true, force: true }))
  configure(directory, 'rstest', { id: 'react' })
  const config = readFileSync(join(directory, 'rstest.config.mjs'), 'utf8')
  assert(config.includes("instances: [{ browserName: 'chromium' }]"))
  assert(!config.includes("browser: 'chromium'"))

  const { benchBrowser } = await import('../../tools/config/rstest-config.js')
  const previousBrowser = process.env.BENCH_BROWSER
  try {
    process.env.BENCH_BROWSER = 'true'
    assert.deepEqual(benchBrowser(), {
      browser: {
        enabled: true,
        provider: 'playwright',
        instances: [{ browserName: 'chromium' }],
        headless: true,
      },
    })
  } finally {
    if (previousBrowser === undefined) delete process.env.BENCH_BROWSER
    else process.env.BENCH_BROWSER = previousBrowser
  }

  const { default: RstestReporter } = await import('../../frameworks/reporters/rstest.mjs')
  const reportFile = join(directory, 'report.json')
  const previousReport = process.env.FRAMEWORK_REPORT
  try {
    process.env.FRAMEWORK_REPORT = reportFile
    new RstestReporter().onTestRunEnd({
      summary: {
        files: { total: 2, failed: 1 },
        tests: { total: 3, passed: 1, failed: 2, skipped: 0, todo: 0 },
      },
      unhandledErrors: [],
      testResults: [
        { name: 'ok', status: 'passed' },
        { name: 'legacy-fail', status: 'fail' },
        { name: 'v1-fail', status: 'failed' },
      ],
      duration: { totalTime: 10 },
    })
    const parsed = JSON.parse(readFileSync(reportFile, 'utf8'))
    assert.deepEqual(
      parsed.failures.map((item) => item.name),
      ['legacy-fail', 'v1-fail'],
    )
  } finally {
    if (previousReport === undefined) delete process.env.FRAMEWORK_REPORT
    else process.env.FRAMEWORK_REPORT = previousReport
  }
})
