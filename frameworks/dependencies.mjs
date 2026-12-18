import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { exactVersion, parsePreview, rstestPackages, rstestSpecs } from '../scripts/lib/sources.mjs'

export function parseRstestVersion(value) {
  if (value === undefined || value === '') return undefined
  if (exactVersion.test(value)) return { kind: 'npm', requested: value }
  const preview = parsePreview(value)
  if (preview?.requested === value) return preview
  throw new Error('--rstest-version requires an exact npm version (including prereleases) or a commit-addressed https://pkg.pr.new/@rstest/core@<sha> URL')
}

export { rstestSpecs }

const companions = {
  vitest: ['vitest', '@vitest/browser-playwright', '@vitest/coverage-v8', '@vitest/coverage-istanbul'],
  jest: ['jest', '@jest/globals', 'jest-environment-jsdom'],
}

export function parseVersionOptions(values) {
  const options = {}
  for (const name of Object.keys(companions)) {
    const value = values[`${name}-version`]
    if (value === undefined || value === '') continue
    if (!exactVersion.test(value))
      throw new Error(`--${name}-version requires an exact npm version (including prereleases)`)
    options[`${name}Version`] = value
  }
  return options
}

export function frameworkSpecs(source, options) {
  const specs = source ? rstestSpecs(source) : {}
  for (const [name, packages] of Object.entries(companions)) {
    const version = options[`${name}Version`]
    if (version) for (const id of packages) specs[id] = version
  }
  return specs
}

export function prepareDependencies(root, source, options, reinstall = false) {
  const pinned = join(root, 'frameworks')
  const specs = frameworkSpecs(source, options)
  if (!Object.keys(specs).length) return { directory: pinned }
  const manifest = JSON.parse(readFileSync(join(pinned, 'package.json'), 'utf8'))
  const lock = readFileSync(join(pinned, 'pnpm-lock.yaml'))
  const workspace = readFileSync(join(pinned, 'pnpm-workspace.yaml'), 'utf8')
  const identity = createHash('sha256').update(JSON.stringify({ specs, manifest, workspace })).update(lock).digest('hex').slice(0, 20)
  const directory = join(root, 'results', 'framework-dependencies', identity)
  const wanted = { ...manifest, dependencies: { ...manifest.dependencies, ...specs } }
  const ready = join(directory, 'installed.json')
  const install = reinstall || !existsSync(ready) || !existsSync(join(directory, 'node_modules'))
  if (install) {
    mkdirSync(directory, { recursive: true })
    rmSync(ready, { force: true })
    writeFileSync(join(directory, 'package.json'), JSON.stringify(wanted, null, 2) + '\n')
    cpSync(join(pinned, 'pnpm-lock.yaml'), join(directory, 'pnpm-lock.yaml'))
    // A standalone workspace also prevents pnpm finding the parent apps workspace.
    // Preserve the repository's native build allowlist and pinned exceptions.
    // JSON flow values are valid YAML, including URL-valued overrides.
    const exclusions = Object.keys(specs).map(name => `  - ${JSON.stringify(name)}\n`).join('')
    const config = workspace.includes('minimumReleaseAgeExclude:\n')
      ? workspace.replace('minimumReleaseAgeExclude:\n', `minimumReleaseAgeExclude:\n${exclusions}`)
      : `${workspace}\nminimumReleaseAgeExclude:\n${exclusions}`
    writeFileSync(join(directory, 'pnpm-workspace.yaml'), `${config}\noverrides: ${JSON.stringify(specs)}\n`)
    console.log(`[dependencies] Installing ${JSON.stringify(specs)} in ${directory}`)
    const installed = spawnSync('pnpm', ['install', '--no-frozen-lockfile'], { cwd: directory, stdio: 'inherit' })
    if (installed.status !== 0) throw new Error('Failed to install framework versions. Check that all companion packages exist at the requested versions.')
  }
  const versions = source ? verifyRstestDependencies(directory, source) : {}
  for (const [id, version] of Object.entries(specs)) {
    if (id in versions) continue
    const pkg = JSON.parse(readFileSync(join(directory, 'node_modules', id, 'package.json')))
    if (pkg.name !== id || pkg.version !== version)
      throw new Error(`Expected ${id}@${version}, got ${pkg.name}@${pkg.version}`)
  }
  if (install) writeFileSync(ready, JSON.stringify(specs, null, 2))
  return { directory, source: source && { ...source, packages: rstestSpecs(source), versions } }
}

export function verifyRstestDependencies(directory, source) {
  const versions = {}
  for (const name of rstestPackages) {
    const id = `@rstest/${name}`
    const path = join(directory, 'node_modules', id, 'package.json')
    const pkg = JSON.parse(readFileSync(path, 'utf8'))
    if (pkg.name !== id || (source.kind === 'npm' && pkg.version !== source.requested))
      throw new Error(`Expected ${id}@${source.requested}, got ${pkg.name}@${pkg.version}`)
    versions[id] = pkg.version
    if (name !== 'core') {
      const require = createRequire(realpathSync(path))
      const core = JSON.parse(readFileSync(require.resolve('@rstest/core/package.json'), 'utf8'))
      const direct = JSON.parse(readFileSync(join(directory, 'node_modules/@rstest/core/package.json'), 'utf8'))
      if (core.version !== direct.version || require.resolve('@rstest/core/package.json') !== createRequire(join(directory, 'package.json')).resolve('@rstest/core/package.json'))
        throw new Error(`${id} resolves a different @rstest/core installation`)
    }
  }
  return versions
}
