# Rstest version benchmark

Reproducible workloads for comparing Rstest releases and configurations: Node.js, React, Vue, browser mode, worker pools, module graphs, barrels, and coverage.

For Jest / Vitest / Rstest comparisons, see the [main README](../README.md).

## Selected results

<!-- benchmark:versions:start -->

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/48008972824), commit `49b8fb63eff9a03e78ab8661aa7115f3a9a285ab`, attempt 1.

Sources: baseline: **1.0.0-beta.1** (npm); candidate: **1.0.0-beta.2** (npm). Measured 2026-12-08 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

1 warmup(s) and **6 timed runs per supported case**; medians are reported. 13 selected cases. Every candidate percentage is relative to the baseline; negative means less elapsed time.

Sources run sequentially in rotating case/round order. For cases supported by all sources, each source occupies every order position equally often. Node compile cache is disabled. Rstest build and sequencing caches are cleared before each fixture's warmups and retained during measurement. Workload dependency graphs match. Background load and OS page cache are not controlled.

Bold marks the lowest comparable median. Candidate Δ shows the change from baseline: red ▲ for higher values and green ▼ for lower values.

### Elapsed time (s)

<picture>
<source media="(prefers-color-scheme: dark)" srcset="../reports/charts/versions-elapsed-dark.svg">
<img alt="Elapsed time (s)" src="../reports/charts/versions-elapsed.svg">
</picture>

<details>
<summary>Table data and comparison notes</summary>

| Case | baseline: 1.0.0-beta.1 | candidate: 1.0.0-beta.2 | Δ |
| --- | --- | --- | --- |
| Node · 2 files | 0.42s | 0.40s | -3.66% |
| React · 2 files | 1.83s | 2.11s | +15.27% |
| Node startup and utilities | 0.59s | 0.58s | -2.66% |
| Many files | 20.69s | 20.91s | +1.02% |
| Module graph | 2.74s | 2.83s | +3.59% |
| Node dependencies and service logic | 1.88s | 1.83s | -2.71% |
| React + jsdom | 10.53s | 11.34s | +7.69% |
| React + happy-dom | 5.32s | 5.24s | -1.48% |
| React + browser mode | 5.05s | 5.88s | +16.56% |
| Vue + jsdom | 8.06s | 8.37s | +3.85% |
| Vue + happy-dom | 3.62s | 3.93s | +8.57% |
| Vue + browser mode | 4.94s | 4.89s | -0.95% |
| barrel graph · large | 1.29s | 1.28s | -0.85% |

</details>

### Memory comparison (MiB, peak process-tree footprint)

<picture>
<source media="(prefers-color-scheme: dark)" srcset="../reports/charts/versions-memory-dark.svg">
<img alt="Memory comparison (MiB, peak process-tree footprint)" src="../reports/charts/versions-memory.svg">
</picture>

<details>
<summary>Table data and comparison notes</summary>

| Case | baseline: 1.0.0-beta.1 | candidate: 1.0.0-beta.2 | Δ |
| --- | --- | --- | --- |
| Node · 2 files | 114.25 | 118.55 | +3.77% |
| React · 2 files | 414.22 | 401.34 | -3.11% |
| Node startup and utilities | 117.01 | 125.56 | +7.31% |
| Many files | 208.10 | 208.08 | -0.01% |
| Module graph | 261.40 | 259.32 | -0.80% |
| Node dependencies and service logic | 159.31 | 159.96 | +0.41% |
| React + jsdom | 426.80 | 421.40 | -1.26% |
| React + happy-dom | 304.92 | 283.15 | -7.14% |
| React + browser mode | 408.38 | 414.73 | +1.56% |
| Vue + jsdom | 410.25 | 422.92 | +3.09% |
| Vue + happy-dom | 271.47 | 285.63 | +5.22% |
| Vue + browser mode | 388.17 | 390.70 | +0.65% |
| barrel graph · large | 143.34 | 139.92 | -2.38% |

</details>

[Full report, variability and inputs](../reports/versions.md). Generated from published samples and compatibility fingerprints; full logs and snapshots are stored separately.

<!-- benchmark:versions:end -->

The [report index](../reports/README.md) links all five comparisons. [Recorded samples](../reports/data/README.md) are included for report verification; full execution artifacts are stored separately.

## Coverage results

<!-- benchmark:coverage:start -->

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/47762317300), commit `c24ffebf53c45a55a267814d077dd4fb92549578`, attempt 1.

Sources: baseline: **1.0.0-beta.1** (npm); candidate: **1.0.0-beta.2** (npm). Measured 2026-12-07 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

1 warmup(s) and **6 timed runs per supported case**; medians are reported. 15 selected cases. Every candidate percentage is relative to the baseline; negative means less elapsed time.

Sources run sequentially in rotating case/round order. For cases supported by all sources, each source occupies every order position equally often. Node compile cache is disabled. Rstest build and sequencing caches are cleared before each fixture's warmups and retained during measurement. Workload dependency graphs match. Background load and OS page cache are not controlled.

Bold marks the lowest comparable median. Candidate Δ shows the change from baseline: red ▲ for higher values and green ▼ for lower values.

### Elapsed time (s)

<picture>
<source media="(prefers-color-scheme: dark)" srcset="../reports/charts/coverage-elapsed-dark.svg">
<img alt="Elapsed time (s)" src="../reports/charts/coverage-elapsed.svg">
</picture>

<details>
<summary>Table data and comparison notes</summary>

| Case | baseline: 1.0.0-beta.1 | candidate: 1.0.0-beta.2 | Δ |
| --- | --- | --- | --- |
| Node module graph / none | 2.54s | 2.51s | -1.33% |
| Node module graph / v8 | 3.49s | 3.85s | +10.47% |
| Node module graph / istanbul | 3.16s | 3.08s | -2.47% |
| Node dependencies and service logic / none | 1.62s | 1.72s | +5.99% |
| Node dependencies and service logic / v8 | 2.09s | 2.36s | +13.02% |
| Node dependencies and service logic / istanbul | 2.04s | 1.78s | -12.68% |
| React + jsdom / none | 9.66s | 9.69s | +0.36% |
| React + jsdom / v8 | 12.13s | 13.06s | +7.61% |
| React + jsdom / istanbul | 9.61s | 9.38s | -2.34% |
| barrel graph · medium / none | 1.72s | 2.01s | +16.99% |
| barrel graph · medium / v8 | 2.64s | 2.66s | +0.78% |
| barrel graph · medium / istanbul | 1.90s | 1.96s | +2.88% |
| barrel graph · large / none | 1.43s | 1.40s | -2.71% |
| barrel graph · large / v8 | 1.86s | 2.06s | +10.68% |
| barrel graph · large / istanbul | 1.51s | 1.61s | +6.40% |

</details>

### Memory comparison (MiB, peak process-tree footprint)

<picture>
<source media="(prefers-color-scheme: dark)" srcset="../reports/charts/coverage-memory-dark.svg">
<img alt="Memory comparison (MiB, peak process-tree footprint)" src="../reports/charts/coverage-memory.svg">
</picture>

<details>
<summary>Table data and comparison notes</summary>

| Case | baseline: 1.0.0-beta.1 | candidate: 1.0.0-beta.2 | Δ |
| --- | --- | --- | --- |
| Node module graph / none | 153.61 | 151.64 | -1.28% |
| Node module graph / v8 | 222.65 | 205.54 | -7.69% |
| Node module graph / istanbul | 224.04 | 198.73 | -11.30% |
| Node dependencies and service logic / none | 164.97 | 158.70 | -3.80% |
| Node dependencies and service logic / v8 | 175.03 | 176.27 | +0.71% |
| Node dependencies and service logic / istanbul | 196.95 | 190.18 | -3.44% |
| React + jsdom / none | 431.26 | 424.39 | -1.59% |
| React + jsdom / v8 | 415.63 | 421.46 | +1.40% |
| React + jsdom / istanbul | 446.58 | 454.87 | +1.86% |
| barrel graph · medium / none | 137.08 | 133.09 | -2.91% |
| barrel graph · medium / v8 | 147.91 | 146.75 | -0.79% |
| barrel graph · medium / istanbul | 170.26 | 166.63 | -2.13% |
| barrel graph · large / none | 143.83 | 145.73 | +1.32% |
| barrel graph · large / v8 | 153.83 | 158.45 | +3.00% |
| barrel graph · large / istanbul | 173.62 | 176.11 | +1.44% |

</details>

[Full report, variability and inputs](../reports/coverage.md). Generated from published samples and compatibility fingerprints; full logs and snapshots are stored separately.

<!-- benchmark:coverage:end -->

## Compare versions

Use Node.js 26 and the pnpm version pinned in `package.json`. Run from the repository root:

```sh
# Two npm releases
pnpm compare --baseline 0.12.5 --candidate 0.12.6

# npm release vs local source (replace the checkout path)
pnpm compare --baseline 0.12.6 --candidate local:../rstest
```

Both sides accept an exact npm version, a commit-addressed pkg.pr.new Rstest link, or `local:<path>`. The command installs dependencies, builds local sources, and installs Chromium when needed. No manual version switching or separate build is required.

By default, it runs the **main suite**, with **1 warmup + 5 timed runs per case**, alternating versions each round. Node compile cache is disabled. Open the printed `results/<comparison>/README.md` for the report; samples and logs are retained alongside it.

| Add to either command | Purpose |
| --- | --- |
| `--cases node-backend` | Compare one workload across selected suites |
| `--exclude-cases vue-spa` | Skip all Vue cases; full case IDs can target individual variants |
| `--suites all` | Include scaling, barrels, worker pools, and coverage/memory |
| `--runs 10` | Collect more samples |

`compare` leaves this page unchanged by default. Add `--update-readme` to publish the selected suites, including their samples, reports, and measurement notes. Failed comparisons do not publish.

```sh
# Compare multiple candidates against one baseline
pnpm compare --baseline 0.12.4 --candidate 0.12.5,0.12.6 --runs 6

# Run all suites and update README/report data
pnpm compare --baseline 0.12.5 --candidate 0.12.6 --suites all --runs 6 --update-readme
```

Repeat `--candidate` to mix npm, preview and local sources. With N total sources, use a multiple of N timed runs to balance order positions. See [all options and publication behavior](../docs/running.md#compare-versions).

## Run in CI

In **Actions**, choose [Rstest version benchmark](../.github/workflows/benchmark-versions.yml) for the main comparison shown below (scaling, barrel and pools are opt-in through `suites`), or [Rstest coverage benchmark](../.github/workflows/benchmark-version-coverage.yml) for coverage and memory. Enable `memory` on the version workflow to measure peak process-tree footprint alongside elapsed time. Coverage measures footprint automatically. Both workflows accept baseline/candidate npm versions or pkg.pr.new Rstest links, and the repetition count (both run on macOS), defaulting to six timed runs per case. Coverage includes fresh no-coverage controls on the same host. To publish either successful run after extracting its artifact under `results/`:

```sh
pnpm report:versions --input results/<comparison>/comparison.json
pnpm report:check
```

This updates only the selected suites on this page and in the version reports. Importing performance and coverage artifacts separately preserves the other tables and each run’s host information; samples from the two hosts are not merged. The framework comparison homepage stays unchanged. See [CI and report publication](../docs/ci.md).

## Suites

| Command | Measures | Results |
| --- | --- | --- |
| `pnpm bench` | Node workloads; React and Vue in jsdom, happy-dom, and browser mode (Chromium); a medium barrel graph | [Main](../reports/versions.md) |
| `pnpm bench:scaling` | File count and module graph size, varied independently | [Scaling](../reports/scaling.md) |
| `pnpm bench:pools` | Node worker pool modes across three suite sizes | [Pools](../reports/pools.md) |
| `pnpm bench:barrel` | Lazy-barrel eligibility across three graph sizes | [Barrels](../reports/barrel.md) |
| `pnpm bench:coverage` | No coverage, V8, and Istanbul overhead, including memory | [Coverage](../reports/coverage.md) |

All commands accept `--list` and `--runs`. See [workload design](../docs/workloads.md) for fixture sizes and controlled variables.

## Measurement

- Whole-process elapsed time, including CLI, build, workers/browser, tests, and reporting. By default, one warmup precedes five timed runs; the median is reported.
- Node compile cache is disabled. Rstest caches are retained between timed runs, so these results do not represent a fresh CI job with no history.
- Default worker concurrency and `forks + isolate:true` for Node/DOM, except in the pool suite. Coverage memory is the peak process-tree physical footprint on macOS (see [Memory methodology](../README.md#methodology)).
- All samples are retained. Reports include variability and unsupported cases; small differences and results from different machines or workloads need separate verification.

See [measurement details and result format](../docs/results.md) for cache policy, comparison checks, and statistics.
