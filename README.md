# Rstest benchmarks

Median elapsed time and memory of Jest + SWC, Vitest and Rstest on shared Node and React workloads. The `vitest-vmForks` and `rstest-vmForks` runners add VM forks pools to the comparison. Each run reports whole-process elapsed time and process-tree memory for cold and warm framework caches.

For comparisons between Rstest releases or a local checkout, see [Rstest version benchmark](versions/README.md).

## Results

In each row the best (lowest) result is marked 🏆. Cell color follows the factor to the best result in the row, using the [js-framework-benchmark](https://github.com/krausest/js-framework-benchmark) scale: green at 1x, yellow at 2x, red at 4x or more. Gaps do not indicate statistical significance. This publication covers the main and browser suites; cross-framework coverage is not included.

<!-- framework-results:start -->

Run [49231355588](https://github.com/rstackjs/rstest-benchmarks/actions/runs/49231355588) (attempt 1), commit `f1708e2` · 2026-12-14 · Apple M1 (Virtual), 3 CPUs, GitHub-hosted macOS runner image 20261207.0585.1 · Node v26.13.0 · jest **30.5.2**, vitest **5.1.0**, vitest-vmForks **5.1.0**, rstest **1.0.0-rc.0**, rstest-vmForks **1.0.0-rc.0**, @swc/jest **0.2.39**

### Elapsed time, cold cache

<picture>
<source media="(prefers-color-scheme: dark)" srcset="frameworks/reports/charts/cold-elapsed-table-dark.svg">
<img alt="Elapsed time table, cold cache" src="frameworks/reports/charts/cold-elapsed-table.svg">
</picture>

<details>
<summary>Table data</summary>

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| Backend | 1.14s (+5%) | 2.07s (+91%) | 1.17s (+9%) | 1.46s (+36%) | **1.08s** |
| Barrel | 10.5s (+1335%) | 16.4s (+2128%) | 12.4s (+1591%) | 1.57s (+113%) | **0.73s** |
| Many files | 5.14s (+46%) | 24.6s (+597%) | 6.77s (+92%) | 16.1s (+357%) | **3.53s** |
| Node · 2 files | 0.58s (+72%) | 0.44s (+30%) | 0.48s (+41%) | **0.34s** | 0.43s (+28%) |
| React · 2 files | 1.37s (+8%) | 1.31s (+3%) | **1.27s** | 1.70s (+34%) | 1.70s (+33%) |
| Module graph | 4.60s (+122%) | 9.85s (+376%) | 5.89s (+184%) | 3.88s (+88%) | **2.07s** |
| React + jsdom | 2.13s (+6%) | 8.68s (+332%) | **2.01s** | 5.27s (+162%) | 2.49s (+24%) |
| Node startup | 0.68s (+24%) | 0.78s (+43%) | 0.77s (+41%) | 0.66s (+20%) | **0.55s** |

</details>

![Elapsed time, cold cache](frameworks/reports/charts/cold-elapsed.svg)

Within a case, bar length is proportional to the value. Across cases, the longest bar grows with the case's largest value on a log scale, so compare lengths only within a case.

### Memory, cold cache (MiB, peak process-tree footprint)

<picture>
<source media="(prefers-color-scheme: dark)" srcset="frameworks/reports/charts/cold-memory-table-dark.svg">
<img alt="Memory (MiB, peak process-tree footprint) table, cold cache" src="frameworks/reports/charts/cold-memory-table.svg">
</picture>

<details>
<summary>Table data</summary>

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| Backend | 374 (+144%) | 162 (+6%) | 303 (+97%) | **153** | 309 (+101%) |
| Barrel | 1102 (+709%) | 585 (+330%) | 1007 (+640%) | **136** | 162 (+19%) |
| Many files | 456 (+138%) | **191** | 508 (+166%) | 209 (+9%) | 547 (+186%) |
| Node · 2 files | 123 (+13%) | **109** | 132 (+21%) | 111 (+2%) | 129 (+19%) |
| React · 2 files | 237 (+<1%) | **236** | 262 (+11%) | 298 (+26%) | 305 (+29%) |
| Module graph | 564 (+134%) | 299 (+24%) | 617 (+156%) | **241** | 483 (+101%) |
| React + jsdom | 518 (+95%) | **266** | 478 (+80%) | 345 (+30%) | 504 (+89%) |
| Node startup | 131 (+15%) | 115 (+1%) | 136 (+20%) | **114** | 134 (+18%) |

</details>

![Memory (MiB, peak process-tree footprint), cold cache](frameworks/reports/charts/cold-memory.svg)

Within a case, bar length is proportional to the value. Across cases, the longest bar grows with the case's largest value on a log scale, so compare lengths only within a case.

<details>
<summary>Warm cache</summary>

**Warm cache · Elapsed time**

<picture>
<source media="(prefers-color-scheme: dark)" srcset="frameworks/reports/charts/warm-elapsed-table-dark.svg">
<img alt="Elapsed time table, warm cache" src="frameworks/reports/charts/warm-elapsed-table.svg">
</picture>

<details>
<summary>Table data</summary>

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| Backend | 1.06s (+20%) | 1.97s (+122%) | 1.02s (+15%) | 1.77s (+100%) | **0.88s** |
| Barrel | 5.18s (+815%) | 10.1s (+1685%) | 6.34s (+1020%) | 1.41s (+149%) | **0.57s** |
| Many files | 5.15s (+15%) | 28.1s (+526%) | 8.46s (+88%) | 20.4s (+354%) | **4.49s** |
| Node · 2 files | **0.31s** | 0.37s (+17%) | 0.43s (+38%) | 0.32s (+3%) | 0.39s (+25%) |
| React · 2 files | **0.75s** | 0.93s (+25%) | 1.09s (+47%) | 1.38s (+85%) | 1.23s (+65%) |
| Module graph | 2.99s (+29%) | 6.73s (+189%) | 3.74s (+61%) | 3.65s (+57%) | **2.33s** |
| React + jsdom | **1.72s** | 8.11s (+371%) | 2.40s (+39%) | 6.05s (+251%) | 2.42s (+41%) |
| Node startup | **0.38s** | 0.65s (+70%) | 0.52s (+35%) | 0.56s (+47%) | 0.42s (+11%) |

</details>

![Elapsed time, warm cache](frameworks/reports/charts/warm-elapsed.svg)

Within a case, bar length is proportional to the value. Across cases, the longest bar grows with the case's largest value on a log scale, so compare lengths only within a case.

**Warm cache · Memory (MiB, peak process-tree footprint)**

<picture>
<source media="(prefers-color-scheme: dark)" srcset="frameworks/reports/charts/warm-memory-table-dark.svg">
<img alt="Memory (MiB, peak process-tree footprint) table, warm cache" src="frameworks/reports/charts/warm-memory-table.svg">
</picture>

<details>
<summary>Table data</summary>

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| Backend | 226 (+47%) | 159 (+3%) | 292 (+90%) | **154** | 306 (+98%) |
| Barrel | 819 (+497%) | 486 (+254%) | 938 (+584%) | **137** | 162 (+18%) |
| Many files | 451 (+190%) | **156** | 472 (+203%) | 212 (+36%) | 444 (+185%) |
| Node · 2 files | **47** | 105 (+124%) | 125 (+168%) | 108 (+131%) | 129 (+175%) |
| React · 2 files | **134** | 233 (+74%) | 261 (+95%) | 300 (+123%) | 303 (+126%) |
| Module graph | 540 (+127%) | 245 (+3%) | 556 (+134%) | **238** | 493 (+107%) |
| React + jsdom | 495 (+100%) | **248** | 456 (+84%) | 328 (+32%) | 505 (+104%) |
| Node startup | **63** | 110 (+74%) | 134 (+111%) | 123 (+94%) | 133 (+111%) |

</details>

![Memory (MiB, peak process-tree footprint), warm cache](frameworks/reports/charts/warm-memory.svg)

Within a case, bar length is proportional to the value. Across cases, the longest bar grows with the case's largest value on a log scale, so compare lengths only within a case.

</details>

<details>
<summary>Browser mode</summary>

**Browser mode · Elapsed time**

<picture>
<source media="(prefers-color-scheme: dark)" srcset="frameworks/reports/charts/browser-elapsed-table-dark.svg">
<img alt="Browser mode Elapsed time table" src="frameworks/reports/charts/browser-elapsed-table.svg">
</picture>

<details>
<summary>Table data</summary>

**cold cache**

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| React + jsdom · browser | — | **5.29s** | — | 5.75s (+9%) | — |

**warm cache**

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| React + jsdom · browser | — | **4.15s** | — | 5.80s (+40%) | — |

</details>

**Browser mode · Memory (MiB, peak process-tree footprint)**

<picture>
<source media="(prefers-color-scheme: dark)" srcset="frameworks/reports/charts/browser-memory-table-dark.svg">
<img alt="Browser mode Memory (MiB, peak process-tree footprint) table" src="frameworks/reports/charts/browser-memory-table.svg">
</picture>

<details>
<summary>Table data</summary>

**cold cache**

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| React + jsdom · browser | — | 928 (+131%) | — | **403** | — |

**warm cache**

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| React + jsdom · browser | — | 805 (+101%) | — | **400** | — |

</details>

</details>

<details>
<summary>Run details and reproduction</summary>

5 timed runs per supported case and cache condition; all **420 timed samples and 42 warmups passed**. Node compile cache is disabled. Default concurrency; named Rstest pool variants change only the pool. Cold and warm framework caches are reported separately; OS page cache and background load are uncontrolled. Browser mode compares Vitest against default Rstest only.

Reproduce this matrix using the matching source checkout and pinned dependencies:

```sh
pnpm compare:frameworks --suites main,browser --cases minimal-node,minimal-react,startup,many-files,module-graph,backend,barrel,react --frameworks jest,vitest,vitest-vmForks,rstest,rstest-vmForks --runs 5
```

The full runner list is in the [complete report](frameworks/reports/report.md).

</details>

<!-- framework-results:end -->

## Methodology

- **Elapsed time:** wall time of the whole process, from start to exit, taken in a timing pass without a memory sampler. The tables show the median of the timed runs.
- **Memory:** the peak of the summed macOS physical footprint (`phys_footprint`) over the benchmarked process tree, sampled every 50 ms (fixed) in a separate memory pass that reruns the same command. The tables show the median of the runs in MiB.
- **Cold and warm cache:** cold clears the framework caches before every run. Warm keeps them after one warmup. Every run starts a new process.
- **Concurrency:** each framework keeps its default scheduling and isolation.
- **Host:** GitHub-hosted macOS runner (`macos-15`). Hardware can vary between runs, so compare frameworks only within one published run. Published numbers come from the run and commit named in the provenance line.
- **Limits:** very short runs (about 0.3 s, such as the `minimal-*` workloads) can miss a brief memory peak in a short-lived worker, so their memory values are noisy and can read low. Compare medians over several runs rather than single samples. OS page cache and background load are not controlled. The memory values are not comparable with the earlier OS maxrss numbers.

## More information

<details>
<summary>Measurement details</summary>

- **Elapsed time:** includes configuration, transformation, workers, tests, reporting and shutdown. Installations, fixture generation and cache cleanup happen outside the timed interval.
- **Cold / warm:** Node compile cache is disabled.
- **Concurrency:** Jest may choose in-band execution for small suites using cached test timings, so warm results include scheduling decisions as well as transform-cache reuse.
- **Observed workers:** reports and CI summaries show the distinct worker slots that executed test setup, collected from Jest, Vitest and Rstest runtime IDs. Counts are not inferred from CPU counts or configured limits. Recycled processes do not add slots; browser mode is marked separately. The shared probe writes once per process/thread per invocation, and its overhead is included in elapsed time. Raw samples retain slot IDs, process IDs and thread IDs.
- **Statistics:** medians and rankings use unrounded samples; tables display two decimal places. Detailed variability includes absolute standard deviation, range and CV. Evaluate both absolute and relative variation before rerunning a case. Rerun all compared runners for that case under the same cache conditions and balanced order, retaining the original batch; do not select only favorable samples.

Test bodies and application sources are shared. Jest uses SWC with CommonJS output; Vitest and Rstest use their built-in pipelines. Vitest's filesystem module cache remains enabled and is scoped to each generated case. React uses the same jsdom 26.1.0 and one cleanup per test. Jest maps CSS to a minimal object because assertions do not inspect styling; browser/bundler configurations process CSS normally.

Coverage verifies matching executable source-file sets. Type declarations and React barrels containing only re-exports are excluded. Matching files do not prove identical statement or branch instrumentation. These are comparisons of runnable test stacks, including their module-loading strategies.

Each result retains installed versions, the lockfile, generated sources, adapted tests, config fingerprints and a measurement-harness snapshot. Unsupported combinations remain explicit in the report.

</details>

<details>
<summary>Memory measurement details</summary>

- The sampler walks the benchmarked command's process tree, excluding the benchmark driver itself, and sums each process's `ri_phys_footprint` from `proc_pid_rusage`. Footprint counts private dirty and compressed memory; shared clean pages and the page cache are not counted, so per-process values can be summed across workers.
- Timing and memory are measured in **separate passes**, as in build-tools-performance. The timing pass runs with no sampler. A memory pass then reruns the same command under the sampler with the same preparation (cold clears the framework caches again; warm reuses the warmed caches). Elapsed time comes only from the timing pass and memory only from the memory pass. A memory run must match its timing run's exit code and test counts or the sample fails. There is one memory run per timed run (warmups get none).
- The sampler is a small C helper compiled once per run with `cc` (Xcode Command Line Tools required). On other platforms memory measurement fails with an error; there is no RSS fallback.
- Each memory run reports the **peak** of the summed footprint.
- The sampler is adapted from [rstackjs/build-tools-performance](https://github.com/rstackjs/build-tools-performance) (MIT, Copyright (c) 2023 farm-fe).

</details>

<details>
<summary>Workloads</summary>

| Case | Test files / tests | Workload |
| --- | ---: | --- |
| `startup` | 5 / 18 | Small Node utility package with 8 source modules |
| `minimal-node` | 2 / 2 | Tiny Node project: two test files sharing one source module |
| `minimal-react` | 2 / 2 | Tiny React project: two component test files using jsdom and Testing Library |
| `many-files` | 400 / 800 | Many isolated test files sharing 127 source modules |
| `module-graph` | 40 / 80 | Eager loading of a 1,000-module graph |
| `backend` | 16 / 45 | Dependency loading and in-memory service operations |
| `barrel` | 20 / 40 | Sparse imports from a barrel exporting 3,200 leaf modules |
| `react` | 30 / 54 | React component tests using jsdom and Testing Library |

Optional cross-framework coverage measurements are available locally with `--suites coverage`; CI does not run them. Browser mode runs the React workload in Chromium with Vitest and the default Rstest runner. The two tiny-project workloads are opt-in and measure startup overhead; they are excluded from the default matrix. Run them with:

```sh
pnpm compare:frameworks --suites main --cases minimal-node,minimal-react --frameworks jest,vitest,vitest-vmForks,rstest,rstest-vmForks --runs 5
```

Each has one source file and two test files, with one test per file. [Node](frameworks/fixtures/minimal-node/tests/add.test.ts) exercises an addition function; [React](frameworks/fixtures/minimal-react/tests/Counter.test.tsx) renders a counter in jsdom. They measure tiny-project startup and file scheduling overhead. Framework defaults determine whether tests execute in workers or in the runner process; observed worker counts are recorded in the report.

</details>

<details>
<summary>Run locally</summary>

Use Node.js 26, the pnpm version pinned in this repository, and macOS for memory collection (Xcode Command Line Tools must provide `cc`; Linux is not supported for memory measurement). Run from the repository root:

```sh
pnpm --dir frameworks install --frozen-lockfile
pnpm --dir frameworks exec playwright install chromium
pnpm compare:frameworks --runs 6
```

Dependencies are pinned in [package.json](frameworks/package.json) and [pnpm-lock.yaml](frameworks/pnpm-lock.yaml). The runner installs missing dependencies automatically; Chromium must be installed before browser measurements.

The default run includes main and browser suites: **240 timed invocations and 20 warmups**. It writes reports, samples, logs and source snapshots to `results/frameworks-*/`. It does not update the repository README or Rstest release reports.

```sh
# One workload, all three frameworks
pnpm compare:frameworks --suites main --cases many-files --runs 6

# Warm framework caches only
pnpm compare:frameworks --suites main --conditions warm --runs 6
```

</details>

<details>
<summary>Select framework versions</summary>

Use any combination of `--vitest-version`, `--jest-version` and `--rstest-version` with exact npm versions, including prereleases. Omit all three to use the checked-in lockfile. Tags such as `latest` and version ranges are rejected.

```sh
pnpm compare:frameworks --vitest-version 5.2.0-beta.3 --jest-version 30.5.2 --rstest-version 1.0.0-rc.1 --runs 5
pnpm compare:frameworks --jest-version 30.4.1 --suites main --cases minimal-node --runs 5
pnpm compare:frameworks --rstest-version 'https://pkg.pr.new/@rstest/core@<commit-sha>' --runs 5
```

Each selected version must exist for the runner and its companion packages.

- Vitest selects `vitest`, `@vitest/browser-playwright`, `@vitest/coverage-v8` and `@vitest/coverage-istanbul`. Vite stays pinned.
- Jest selects `jest`, `@jest/globals` and `jest-environment-jsdom`. SWC stays pinned.
- Rstest selects the core, browser and both coverage packages. It also accepts a commit-addressed pkg.pr.new core URL, including `https://pkg.pr.new/web-infra-dev/rstest/@rstest/core@<commit-sha>`.

The runner installs each combination under `results/framework-dependencies/` and keeps other direct dependencies pinned. All pool variants share their framework's version. Results record the requested versions, resolved dependencies, effective manifest, workspace configuration and lockfile. The separate Rstest version-benchmark apps use `use-version`.

</details>

<details>
<summary>Options</summary>

| Option | Default | Meaning |
| --- | --- | --- |
| `--runs` | `6` | Timed repetitions per framework/case/cache condition |
| `--conditions` | `cold,warm` | Cache conditions, reported separately |
| `--suites` | `main,browser` | Comma-separated suites; coverage is opt-in |
| `--cases` | six main cases | Comma-separated case IDs or full `suite/case/provider` IDs; also accepts `minimal-node,minimal-react` |
| `--exclude-cases` | none | Exclude case IDs after applying `--cases` |
| `--dry-run` | off | Print the selected workload without installing or running tests |
| `--frameworks` | `jest,vitest,rstest` | Select frameworks; optional entries: `vitest-vmForks`, `rstest-vmForks`, `jest-babel` |
| `--vitest-version`, `--jest-version`, `--rstest-version` | pinned | Override framework versions independently (see above) |
| `--install` | off | Reinstall the selected dependencies before measuring |
| `--label` | `frameworks` | Result directory prefix |

With three frameworks, use a multiple of six runs to balance order. For four-framework comparisons including `rstest-vmForks`, use a multiple of eight. With both Vitest and Rstest vmForks variants (five runners), CI defaults to five runs; ten is optional for forward/reverse and browser order balancing. Browser mode compares Vitest and the default Rstest runner.

</details>

<details>
<summary>Run in CI and publish results</summary>

The [Frameworks benchmark workflow](.github/workflows/benchmark-frameworks.yml) runs main and browser suites for merge queue entries and qualifying pushes to `main`. Use **Actions → Frameworks benchmark → Run workflow** to choose the repetition count, cases and optional `vitest_version`, `jest_version` and `rstest_version` inputs. Each case runs in its own matrix job and a final job merges the per-case results into one verified result. Rstest release comparisons have separate manual workflows for [performance](.github/workflows/benchmark-versions.yml) and [coverage](.github/workflows/benchmark-version-coverage.yml) (also one job per app, merged). Within a job, all compared runners execute sequentially on the same host; CI uploads reports and raw execution artifacts without committing results.

To update this page from a successful framework run with all eight cases and browser mode, download its merged artifact (`benchmark-frameworks-merged-...`) and extract it under `results/`, preserving the run directory:

```sh
pnpm report:frameworks --input results/<run>/result.json
pnpm report:frameworks:check
```

To publish without downloading anything, run **Actions → Publish results → Run workflow** with the run ID. It regenerates the README, reports and charts from that run and commits them to `main`.

The updater checks the complete matrix and samples, then updates the tables, versions, machine details and CI source link together. See [CI and report publication](docs/ci.md) for artifact layout, partial runs and version reports.

</details>

<details>
<summary>Full reports and published data</summary>

Memory is the peak sum of physical footprints across the measured process tree. Full browser comparisons are in the [complete report](frameworks/reports/report.md), with [variability](frameworks/reports/variability.md) and [all samples and provenance](frameworks/reports/result.json). The tiny-project rows above are part of the same run and result set. Published framework reports use fixed paths in `frameworks/reports/`; each update replaces the current report and samples. Previous results remain available in Git history. Run `pnpm report:frameworks` to regenerate the reports and README tables from the published samples.

See [workload design](docs/framework-comparison.md) for performance questions and fixture details. The proposed scaling extensions are not part of the implemented default matrix.

</details>
