# CI benchmarks and report publication

The workflows follow the run-summary and artifact approach used by [build-tools-performance](https://github.com/rstackjs/build-tools-performance/blob/main/.github/workflows/benchmark.yml). Its [README sync skill](https://github.com/rstackjs/build-tools-performance/blob/main/.agents/skills/benchmark-readme-sync/SKILL.md) also informed the provenance and completeness checks implemented here.

## Run benchmarks

The comparisons have separate workflows, inputs and concurrency groups:

| Workflow | Trigger | Default workload |
| --- | --- | --- |
| [Frameworks benchmark](../.github/workflows/benchmark-frameworks.yml) | Pushes to `main`, merge queue, or manual dispatch | Jest + SWC, Vitest, Vitest vmForks, Rstest and Rstest vmForks; all eight main cases and browser mode; 5 timed runs per runner/case/cache condition, cold and warm caches |
| [Rstest version benchmark](../.github/workflows/benchmark-versions.yml) | Manual dispatch | Rstest 1.0.0-beta.2 vs 1.0.0-rc.0; `main,scaling,pools` (main aligned with the frameworks workloads plus Vue/happy-dom); 1 warmup, 6 timed runs and process-tree memory per supported case |
| [Rstest coverage benchmark](../.github/workflows/benchmark-version-coverage.yml) | Manual dispatch | Rstest 1.0.0-beta.2 vs 1.0.0-rc.0; coverage only, with none/V8/Istanbul controls and process-tree memory; 1 warmup and 6 timed runs per case |

All three benchmark workflows are matrix workflows: a `Plan matrix` job turns the `suites`, `cases` and `exclude_cases` inputs into parallel units, every `Benchmark (<unit>)` job runs on its own `macos-15` runner, and a final `Merge results` job combines the per-unit results (see [Matrix jobs and merging](#matrix-jobs-and-merging)).

The push trigger skips changes limited to Markdown and published reports. All workflows run on `macos-15` only; memory is measured with the macOS physical-footprint sampler (see [Memory methodology](../README.md#methodology)). Choose the workflow under **Actions**, then **Run workflow**:

| Input | Framework workflow | Both Rstest version workflows |
| --- | --- | --- |
| `runs` | Defaults to `5`; `10` is optional for forward/reverse and browser order balancing | Defaults to `6`; use a multiple of the number of versions |
| `suites` | Fixed main/browser | Performance defaults to `main,scaling,pools`; optionally include `barrel`. Coverage stays separate |
| `cases` | Optional comma-separated case IDs; empty selects all eight | App names or full case IDs; empty selects all cases in the workflow |
| `exclude_cases` | Comma-separated case IDs to skip | App names or full case IDs to skip |
| `memory` | Always on | Version performance enables the peak process-tree footprint pass by default (`true`). Coverage always measures footprint. |
| `rstest_version` | Exact npm version or commit-addressed pkg.pr.new core URL; empty uses the lockfile | — |
| `baseline` | — | Exact npm version or commit-addressed pkg.pr.new Rstest link, default `1.0.0-beta.2` |
| `candidate` | — | Npm versions or pkg.pr.new Rstest links, comma-separated, default `1.0.0-rc.0` |

Selection is applied before exclusion (in matrix workflows, by the planning job); exclusions win if both match. Whitespace around commas is ignored. Unknown IDs, duplicate entries and an empty final selection fail before benchmark preparation. Empty suites are skipped and progress totals reflect the remaining cases. Both versions and all selected frameworks use the same filtered workload.

Examples in **Run workflow**:

- Frameworks: leave `cases` empty and set `exclude_cases` to `many-files,module-graph` to skip those workloads. Set `cases` to `backend,react` for a focused comparison. Excluding `react` removes both jsdom and browser cases; use `browser/react/none` to exclude only browser mode.
- Rstest versions: set `cases` to `node-backend` to compare only the backend workload, or leave it empty and set `exclude_cases` to `vue-spa` to skip all Vue environments.
- Rstest coverage: set `cases` to `node-backend` to retain its none/V8/Istanbul comparison. To exclude one provider, use its full case ID, for example `coverage:node-backend:default:default:node:forks:istanbul:default`.

The local CLIs accept `--cases` and `--exclude-cases` with the same values. Preview the final selection without installing or running tests:

```sh
pnpm compare:frameworks --cases backend,react --exclude-cases browser/react/none --dry-run
pnpm compare --baseline 0.11.0 --candidate 0.12.6 --suites all --exclude-cases vue-spa --dry-run
```

The version performance workflow defaults to the README’s `main` suite (10 cases; Vue browser mode is unsupported in 0.11.0). Scaling, barrel optimization and pool sweeps run only when requested through `suites`; coverage remains in its own workflow. Version dry-run output includes full case IDs. Framework full IDs use `suite/case/provider`, such as `main/react/none`. Partial framework runs cannot replace the full published homepage.

Cross-framework coverage is available through the local CLI with `--suites coverage`, but is not run in CI. The Rstest coverage workflow compares releases using the coverage suite: Node module graph, backend, React + jsdom, and medium/large barrel graphs. It does not install Chromium. Each version gets its own no-coverage, V8 and Istanbul measurements on the same host; controls are not reused from the performance workflow.

With the default selections, the framework workflow has 420 timed invocations and 42 warmups across its nine matrix jobs. Rstest version performance has 114 timed invocations and 19 warmups in one job; version coverage has 180 timed invocations and 30 warmups across its four matrix jobs. Unsupported 0.11.0 VM pools and Vue browser mode are excluded. Counts change with selected versions, cases and repetitions; they are not wall-time estimates.

Five rounds let each of the five Node/DOM runners occupy each order position once. Browser mode has two runners, so an odd repetition count gives one runner one extra first position; reports disclose this imbalance. Ten rounds balance both directions and browser order, but are optional. Each repetition is a separate invocation of every supported runner, not a shared repetition across runners.

To compare a preview, enter `0.12.6` as the baseline and `https://pkg.pr.new/@rstest/core@bbf2195` as the candidate. A pnpm install spec such as `@rstest/coverage-istanbul@https://pkg.pr.new/@rstest/coverage-istanbul@bbf2195` selects the same preview. One link selects core, browser, coverage-v8 and coverage-istanbul, each at its own package URL for that commit. All four must be available. Local checkout paths are available through the CLI.

Node is pinned to 26.13.0 and pnpm comes from `package.json`. Node 24.11.1 reproduced a Jest worker SIGSEGV in V8 GC on macOS arm64, matching the stack in [nodejs/node#62393](https://github.com/nodejs/node/issues/62393). The Node 26 pin keeps every runner on the same runtime without disabling JIT or changing concurrency. Results collected on different Node versions must be reported separately.

The framework workflow installs its frozen lockfile and Chromium before measurement. An optional `rstest_version` installs all four Rstest packages into an isolated dependency directory before measurement; the result records the source URL/version, resolved package versions and effective lockfile. See [Select a Rstest version](../README.md#select-a-rstest-version) for local usage and preview requirements. The version performance workflow lets `compare` install each Rstest version and Chromium in its isolated workspace. The coverage workflow installs only the selected Rstest versions and workload dependencies. Neither version workflow installs the framework-comparison dependency set.

Node compile cache is disabled by default. Select `compile_cache` on a manual version, coverage or framework run to let each tool manage its own Node compile cache. CI still sets `CI=true`. The runner clears inherited cache settings and never shares a cache directory across tools. The option allows caching where the tool supports it. Some versions may leave it off. Within each job, all compared tools/versions run sequentially on one host, with their default concurrency; different matrix jobs run in parallel on different hosted runners. CI does not restore framework transformation, build or sequencing caches. Cache resets, warmups and rotating order remain controlled by the existing runners.

Both runners print a `[host]` line before measurement and include the CPU information in result JSON and generated reports (also shown in the CI job summary). It distinguishes the CPU model, logical CPUs reported by `os.cpus().length`, and available parallelism reported by `os.availableParallelism()`. Available parallelism is what the frameworks use to calculate their default worker limits; it is not the resolved worker count. A processor model containing “80-Core” does not mean the runner has 80 CPUs. Historical results without an explicit count show `not recorded` rather than inferring it from the model.

Framework summaries also show observed test workers per case. A shared test setup probe records `JEST_WORKER_ID`, `VITEST_POOL_ID` or `RSTEST_WORKER_ID` from the executing worker, alongside its process and thread IDs. Counts represent distinct slots that executed setup, not configured limits or peak simultaneous concurrency. Recycled processes do not inflate the count. Ranges span timed repetitions and cache conditions; Jest execution in the runner process is labeled `in-process`. Browser mode is marked separately. Missing observations fail new Node runs; historical data shows `Not recorded` without estimating from CPU counts. The probe's filesystem overhead is included in the measurement.

Hosted runners can vary in CPU model, load and available parallelism. Use each run's host information and variability report when interpreting differences; do not pool local and CI samples or different workflow runs. There is no automatic performance regression threshold.

Before measurement, runners print the planned execution count, split into timed runs and warmups. Each execution logs `[current/total]` when it starts and finishes, including the case, framework or version, and phase. The counter spans all selected suites and versions; dependency installation, fixture generation, and unsupported combinations are excluded. The number counts executions, not individual tests or elapsed-time percentage. An interrupted or failed run may stop short of the total.

## Matrix jobs and merging

Hosted runners (Apple M1, 3 CPUs, 7 GiB) can be lost during very long jobs, and a single 80-minute job loses every case when that happens. As in [build-tools-performance](https://github.com/rstackjs/build-tools-performance/blob/main/.github/workflows/benchmark.yml), each case therefore runs in its own job with `fail-fast: false`: a failure loses one case and the others still upload their data.

| Workflow | Matrix unit | Jobs with default inputs | Job timeout |
| --- | --- | --- | --- |
| Frameworks benchmark | One case: `minimal-node`, `minimal-react`, `startup`, `many-files`, `module-graph`, `backend`, `barrel`, `react` (main suite), plus `react-browser` (browser suite, only job that installs Chromium) | 9 | 60 min: the slowest case (`barrel`) is estimated at about 35 minutes with 5 runs and five runners |
| Rstest coverage benchmark | One app: `node-library`, `node-backend`, `react-spa`, `barrel-clean` (each with its none/V8/Istanbul controls and both versions on the same host) | 4 | 45 min: the whole suite took 34 minutes in one job |
| Rstest version benchmark | Split by suite and heavy/browser workloads (`main-node`, `main-many-files`, `main-module-graph`, `main-react`, `main-vue`, `scaling-files`, `scaling-graph`, `pools-small-medium`, `pools-large`) | 9 | 45 min |

`node scripts/ci-matrix.mjs frameworks|versions|coverage [--suites ...] --cases ... --exclude-cases ...` builds the matrix with the same selection rules as the local CLIs (`--cases react` gives `react` and `react-browser`; excluding `react` removes both; `browser/react/none` targets only browser mode). It writes the `matrix` output that the jobs consume through `fromJSON`. Unknown IDs or an empty selection fail in the planning job.

Every matrix job uploads its full diagnostic artifact, `benchmark-frameworks-case-<case>-<run ID>-<attempt>` or `benchmark-version-coverage-case-<app>-<run ID>-<attempt>`.

Successful framework jobs additionally verify and upload `benchmark-frameworks-result-<case>-<run ID>-<attempt>`. This compact artifact contains one `case.tar.gz`: the result JSON and only the source trees needed to verify fixture fingerprints. The merge job runs after all framework jobs succeed. It downloads these compact inputs sequentially, verifies their SHA-256 digests, and retries listing/downloading/extraction up to three times with a fresh staging directory. Full logs and dependency/harness snapshots stay in the per-case diagnostic artifacts.

For each expected matrix case, the downloader selects the most recent successful artifact from the same workflow run, up to the current attempt. This lets a merge-only retry reuse existing inputs, and a partial case retry combine rerun cases with earlier successful cases. Missing or expired inputs fail explicitly. Artifact attempt numbers are retained per input; a failed current benchmark job prevents merging older samples. The coverage workflow retains its existing download behavior and runs its merge job even when a case failed.

The mergers then build and verify the combined results:

- `frameworks/merge-results.mjs` builds one `result.json` and runs the repository's verification on it, then renders the reports. `scripts/merge-comparisons.mjs` builds one `comparison.json` with one baseline and one candidate result document for the coverage workflow, which `pnpm report:versions` publishes like a single run.
- Merging refuses inputs that are not `completed`, whose lockfile, harness, dependencies, installed versions, requested Rstest source, host (CPU, Node, platform) or options differ, or that contain the same case twice. A failed case job therefore fails the merge instead of producing a partial result; the other cases remain available in their own artifacts.
- The merged record keeps every sample unchanged and adds `mergedFrom` (artifact name, cases, runner, attempt and timestamps of each input). Samples of the framework result carry a `mergeSource` tag, because jobs run in parallel and `verify.mjs` checks that benchmark processes do not overlap only within one source. Nothing else in verification changes.
- The merge job summary, the merged artifact (`benchmark-frameworks-merged-<OS>-<run ID>-<attempt>`, `benchmark-version-coverage-merged-...`) and the final `Check published reports` step (`if: always()`, so it reports even when the merge failed) follow the merge.

## Inspect results

The framework summary (per case job, and the merged one) shows environment information and elapsed-time/memory comparisons. Rstest phase timings remain in the artifact’s full `report.md`; `summary.md` omits those diagnostic tables. Version jobs use the same compact elapsed-time and memory tables as the README, with environment information and repetition counts. Their `summary.md` excludes Variability and detailed Memory tables; complete reports remain under `reports/` in the artifact. Each matrix job's artifact is named as described in [Matrix jobs and merging](#matrix-jobs-and-merging); the merged artifacts are `benchmark-frameworks-merged-<OS>-<run ID>-<attempt>` and `benchmark-version-coverage-merged-<OS>-<run ID>-<attempt>`, and the single-job version workflow produces `benchmark-versions-<OS>-<run ID>-<attempt>`. Artifacts are retained for 30 days. The full per-case diagnostic artifact includes result JSON, reports, logs, generated source/configs, dependency lockfiles and harness snapshots. The merged framework artifact contains the combined JSON, reports and selected source trees; use its `mergedFrom` entries to locate full diagnostics. Installed `node_modules` and framework caches are excluded. Hidden configuration files are included.

Artifacts are uploaded even after failure when a result directory exists. Failed or partial runs are diagnostic evidence, not publishable benchmark results. Full raw samples retain the run URL, commit, attempt and runner information. Download artifacts you need before retention expires.

The benchmark workflows do not write to Git or open PRs; only [Publish results](#publish-a-finished-run) does (manual dispatch only). They need read access to repository contents; the framework downloader also needs `actions: read` to retrieve artifacts from the current workflow run.

## Publish a finished run

The **Publish results** workflow ([publish-results.yml](../.github/workflows/publish-results.yml)) updates the README, reports and charts on `main` from a finished run, without downloading artifacts by hand. Use **Actions → Publish results → Run workflow** and enter `run_id`: the ID of a successful **Frameworks benchmark**, **Rstest coverage benchmark** or **Rstest version benchmark** run (the number at the end of the run URL). Check the run's merge job summary first. Validation and the checks abort before anything is committed, and a bad publication is one revert on `main`.

The same logic runs locally with a token that can read Actions artifacts:

```sh
GITHUB_TOKEN=$(gh auth token) node scripts/publish-run.mjs --run <run id>          # update the working tree only
GITHUB_TOKEN=$(gh auth token) node scripts/publish-run.mjs --run <run id> --push   # commit and push to main (the workflow does this)
```

The script detects the benchmark from the run's workflow, then:

1. Refuses runs that are not completed, did not conclude with `success`, belong to another workflow, or whose artifacts are missing or expired (artifacts are kept for 30 days).
2. Downloads the artifacts with their SHA-256 digests checked. The GitHub token is sent to the GitHub API only. Framework runs use the compact per-case `benchmark-frameworks-result-*` artifacts, which the CI merge job also uses; the script merges them in the same order and verifies the merged record. Coverage and version runs use `benchmark-version-coverage-merged-*` or `benchmark-versions-*`.
3. Publishes with the same code as `pnpm report:frameworks --input …` or `pnpm report:versions --input …`. Partial selections (for example a run with fewer than all eight cases) are rejected by that code.
4. Runs the checks (`report:frameworks:check`, `report:check`).
5. With `--push` (what the workflow uses), commits `docs: publish <framework|version coverage|version> results from run <id>` and pushes it to `main`. If `main` moved, it rebases once and pushes again. If nothing changed, it says so and exits successfully. It also writes a short job summary: run ID, what was published and the commit SHA, or "already up to date".

The workflow needs the job permissions `contents: write` and `actions: read`. The repository default token permission is read, so these are granted in the job. It pushes directly to `main` as a fast-forward and does not open a PR, because opening PRs from Actions is disabled in this repository. Pushes made with `GITHUB_TOKEN` do not start other workflows. The framework workflows also ignore `**/*.md`, `reports/**` and `frameworks/reports/**` (which includes the charts). The publication paths must be clean before the script starts.

## Structured results

Every run produces structured JSON:

- Framework runs: `result.json` (all samples, verified; the input for publication) and `summary.json` next to it in the merged artifact. The published copy is `frameworks/reports/summary.json`, regenerated and checked by `pnpm report:frameworks`.
- Coverage and version runs: `comparison.json` with one `result.json` per side.

`summary.json` is for readers and tools; publication always verifies the full `result.json`. Schema (`schemaVersion: 1`):

| Field | Meaning |
| --- | --- |
| `run` | `{ url, sha, attempt }` of the CI run, or `null` for a local run |
| `date` | UTC date the run started |
| `host` | `{ cpu, logicalCpuCount, platform, node }` |
| `memoryMetric` | The memory metric, for example `macOS phys_footprint process-tree sum, 50 ms samples` |
| `runsPerCondition` | Timed runs per case and cache condition |
| `versions` | Installed framework versions |
| `results[]` | One entry per `case` (`suite/case/provider`), `condition` (`cold` or `warm`) and `framework`: `elapsedMsMedian`, `memoryBytesMedian` (medians of passed timed samples), `timedSamples`, `passedTimedSamples`, `memorySamples`, `passedMemorySamples` |

## Update the framework homepage

The quickest way is [Publish a finished run](#publish-a-finished-run). To do it by hand:


Download the merged artifact (`benchmark-frameworks-merged-...`) from a successful **Frameworks benchmark** run with all eight cases and browser mode. The default CI selection is sufficient; coverage is not required. Extract its contents into the repository's ignored `results/` directory. The expected layout is `results/ci-frameworks-merged-<run ID>/result.json`, with its reports alongside it.

```sh
pnpm report:frameworks --input results/ci-frameworks-merged-<run ID>/result.json
pnpm report:frameworks:check
```

This verifies every planned sample, repetition, test count and memory value; it requires the complete main/browser matrix, both cache conditions and Jest/Vitest/Rstest. Historical full runs that also contain coverage remain supported; any selected coverage matrix must be complete. Partial case selections remain useful CI diagnostics but cannot replace the full homepage. Different batches cannot be combined for publication; the per-case jobs of one workflow run are one batch and are combined by the merge job.

The updater regenerates the result block in the root README, including the measurement date, machine, actual versions, sample counts and GitHub Actions source link. It replaces the fixed files under `frameworks/reports/`. The published JSON retains samples and comparison evidence while removing local executable, command and log paths. Its SHA-256 identifies the original artifact input. No benchmark rerun is needed, and the Rstest version page is not changed.

To regenerate from already-published samples, use `pnpm report:frameworks` without `--input`. `--check` performs no writes and fails if either the README or detailed reports are stale. Review the diff before committing; the command does not commit or push.

## Update Rstest version results

Extract a successful version performance artifact, or the merged version coverage artifact (`benchmark-version-coverage-merged-...`), under `results/` without renaming its comparison directory: the generated manifest contains repository-relative paths into that directory.

```sh
pnpm report:versions --input results/ci-versions-<timestamp>-<id>/comparison.json
pnpm report:versions --input results/ci-version-coverage-merged-<run ID>/comparison.json
pnpm report:check
```

Import performance and coverage artifacts separately with the same command, pointing `--input` at each `comparison.json`. Only the selected suites are updated; other results remain intact. Each report retains its own host and run provenance, without merging samples across workflows.

This reuses the version publisher's sample and compatibility checks, backups and rollback behavior. It updates `versions/README.md`, `reports.config.json`, the selected version reports and their compact inputs. The main framework README stays unchanged. Existing publication input names cannot be reused; regenerate an already-published comparison with `pnpm report --readme` instead of importing it again.
