import assert from 'node:assert/strict'
import { test } from 'node:test'
import { frameworkSpecs, parseRstestVersion, parseVersionOptions, prepareDependencies, rstestSpecs } from '../../frameworks/dependencies.mjs'
import { join } from 'node:path'

test('empty version options keep the pinned framework workspace', () => {
  const options = parseVersionOptions({ 'vitest-version': '', 'jest-version': '' })
  assert.deepEqual(options, {})
  assert.deepEqual(prepareDependencies('repo', undefined, options), { directory: join('repo', 'frameworks') })
})

test('Vitest and Jest overrides select their companions independently or alongside Rstest', () => {
  const vitestVersion = '5.2.0-beta.3'
  const jestVersion = '30.5.2'
  const vitest = parseVersionOptions({ 'vitest-version': vitestVersion })
  const jest = parseVersionOptions({ 'jest-version': jestVersion })
  assert.deepEqual(frameworkSpecs(undefined, vitest), {
    vitest: vitestVersion,
    '@vitest/browser-playwright': vitestVersion,
    '@vitest/coverage-v8': vitestVersion,
    '@vitest/coverage-istanbul': vitestVersion,
  })
  assert.deepEqual(frameworkSpecs(undefined, jest), {
    jest: jestVersion, '@jest/globals': jestVersion, 'jest-environment-jsdom': jestVersion,
  })
  const preview = parseRstestVersion('https://pkg.pr.new/@rstest/core@abcdef0')
  const combined = parseVersionOptions({ 'vitest-version': vitestVersion, 'jest-version': jestVersion })
  assert.deepEqual(combined, { vitestVersion, jestVersion })
  assert.deepEqual(frameworkSpecs(preview, combined), {
    ...rstestSpecs(preview), ...frameworkSpecs(undefined, vitest), ...frameworkSpecs(undefined, jest),
  })
})

test('Vitest and Jest reject mutable and non-registry inputs', () => {
  for (const flag of ['vitest-version', 'jest-version'])
    for (const value of ['latest', 'beta', '5.2', '^30.1.0', 'file:./pkg', 'https://pkg.pr.new/@rstest/core@abcdef0'])
      assert.throws(() => parseVersionOptions({ [flag]: value }), new RegExp(flag))
})

test('framework Rstest override accepts exact npm versions and commit-addressed previews', () => {
  assert.equal(parseRstestVersion(undefined), undefined)
  for (const version of ['0.12.5', '0.13.0-beta.1']) {
    const source = parseRstestVersion(version)
    assert.equal(source.kind, 'npm')
    assert.deepEqual(Object.values(rstestSpecs(source)), Array(4).fill(version))
  }
  for (const prefix of ['', 'web-infra-dev/rstest/']) {
    const source = parseRstestVersion(`https://pkg.pr.new/${prefix}@rstest/core@abcdef012345`)
    assert.equal(source.kind, 'preview')
    assert.deepEqual(rstestSpecs(source), Object.fromEntries(['core', 'browser', 'coverage-v8', 'coverage-istanbul'].map(name => [
      `@rstest/${name}`, `https://pkg.pr.new/${prefix}@rstest/${name}@abcdef012345`,
    ])))
  }
  for (const version of ['latest', '^0.12.6', '0.12', 'https://elsewhere.test/pkg', 'https://pkg.pr.new/@rstest/core@main', 'https://pkg.pr.new/@rstest/browser@abcdef0'])
    assert.throws(() => parseRstestVersion(version), /exact npm version/)
})
