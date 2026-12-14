# Rstest version benchmark

Reproducible workloads for comparing Rstest releases and configurations: Node.js, React, Vue, browser mode, worker pools, module graphs, barrels, and coverage.

For Jest / Vitest / Rstest comparisons, see the [main README](../README.md).

## Selected results

<!-- benchmark:versions:start -->

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/49231380478), commit `f1708e2ebd1952b2818b463befe34a7a69fe8bac`, attempt 1.

Sources: baseline: **1.0.0-beta.2** (npm); candidate: **1.0.0-rc.0** (npm). Measured 2026-12-14 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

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

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 | Δ |
| --- | --- | --- | --- |
| Node · 2 files | 0.41s | 0.41s | +0.16% |
| React · 2 files | 1.30s | 1.29s | -0.84% |
| Node startup and utilities | 0.60s | 0.61s | +1.51% |
| Many files | 17.76s | 18.30s | +3.07% |
| Module graph | 3.61s | 3.86s | +6.84% |
| Node dependencies and service logic | 1.64s | 1.51s | -7.55% |
| React + jsdom | 6.75s | 6.94s | +2.82% |
| React + happy-dom | 3.39s | 3.33s | -1.71% |
| React + browser mode | 3.61s | 3.94s | +9.26% |
| Vue + jsdom | 7.67s | 7.09s | -7.60% |
| Vue + happy-dom | 3.15s | 3.20s | +1.51% |
| Vue + browser mode | 3.48s | 4.05s | +16.28% |
| barrel graph · large | 1.14s | 1.14s | -0.36% |

</details>

### Memory comparison (MiB, peak process-tree footprint)

<picture>
<source media="(prefers-color-scheme: dark)" srcset="../reports/charts/versions-memory-dark.svg">
<img alt="Memory comparison (MiB, peak process-tree footprint)" src="../reports/charts/versions-memory.svg">
</picture>

<details>
<summary>Table data and comparison notes</summary>

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 | Δ |
| --- | --- | --- | --- |
| Node · 2 files | 118.84 | 118.59 | -0.20% |
| React · 2 files | 404.82 | 407.04 | +0.55% |
| Node startup and utilities | 126.06 | 127.52 | +1.15% |
| Many files | 210.32 | 211.71 | +0.66% |
| Module graph | 255.92 | 254.87 | -0.41% |
| Node dependencies and service logic | 155.83 | 159.51 | +2.36% |
| React + jsdom | 421.48 | 419.83 | -0.39% |
| React + happy-dom | 294.06 | 299.36 | +1.80% |
| React + browser mode | 405.03 | 408.94 | +0.97% |
| Vue + jsdom | 415.01 | 415.36 | +0.09% |
| Vue + happy-dom | 290.16 | 283.77 | -2.20% |
| Vue + browser mode | 389.21 | 388.02 | -0.31% |
| barrel graph · large | 142.23 | 145.53 | +2.32% |

</details>

[Full report, variability and inputs](../reports/versions.md). Generated from published samples and compatibility fingerprints; full logs and snapshots are stored separately.

<!-- benchmark:versions:end -->

The [report index](../reports/README.md) links all five comparisons. [Recorded samples](../reports/data/README.md) are included for report verification; full execution artifacts are stored separately.

## Coverage results

<!-- benchmark:coverage:start -->

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/49231386674), commit `f1708e2ebd1952b2818b463befe34a7a69fe8bac`, attempt 1.

Sources: baseline: **1.0.0-beta.2** (npm); candidate: **1.0.0-rc.0** (npm). Measured 2026-12-14 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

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

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 | Δ |
| --- | --- | --- | --- |
| Node module graph / none | 2.11s | 2.01s | -5.04% |
| Node module graph / v8 | 3.24s | 3.31s | +2.12% |
| Node module graph / istanbul | 2.49s | 2.61s | +5.09% |
| Node dependencies and service logic / none | 1.89s | 2.07s | +9.92% |
| Node dependencies and service logic / v8 | 2.49s | 2.38s | -4.23% |
| Node dependencies and service logic / istanbul | 2.20s | 1.76s | -19.69% |
| React + jsdom / none | 11.31s | 11.46s | +1.38% |
| React + jsdom / v8 | 12.98s | 15.22s | +17.21% |
| React + jsdom / istanbul | 12.18s | 12.02s | -1.27% |
| barrel graph · medium / none | 1.06s | 1.12s | +5.81% |
| barrel graph · medium / v8 | 1.59s | 1.64s | +3.37% |
| barrel graph · medium / istanbul | 1.26s | 1.35s | +7.82% |
| barrel graph · large / none | 1.02s | 1.03s | +1.17% |
| barrel graph · large / v8 | 1.67s | 1.59s | -4.50% |
| barrel graph · large / istanbul | 1.34s | 1.25s | -6.57% |

</details>

### Memory comparison (MiB, peak process-tree footprint)

<picture>
<source media="(prefers-color-scheme: dark)" srcset="../reports/charts/coverage-memory-dark.svg">
<img alt="Memory comparison (MiB, peak process-tree footprint)" src="../reports/charts/coverage-memory.svg">
</picture>

<details>
<summary>Table data and comparison notes</summary>

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 | Δ |
| --- | --- | --- | --- |
| Node module graph / none | 153.61 | 154.92 | +0.85% |
| Node module graph / v8 | 216.08 | 190.11 | -12.02% |
| Node module graph / istanbul | 199.61 | 202.06 | +1.22% |
| Node dependencies and service logic / none | 161.62 | 160.14 | -0.92% |
| Node dependencies and service logic / v8 | 174.02 | 175.24 | +0.70% |
| Node dependencies and service logic / istanbul | 186.47 | 189.55 | +1.65% |
| React + jsdom / none | 424.70 | 409.16 | -3.66% |
| React + jsdom / v8 | 421.76 | 416.95 | -1.14% |
| React + jsdom / istanbul | 437.76 | 434.52 | -0.74% |
| barrel graph · medium / none | 130.79 | 134.35 | +2.72% |
| barrel graph · medium / v8 | 150.42 | 147.65 | -1.84% |
| barrel graph · medium / istanbul | 163.84 | 166.90 | +1.87% |
| barrel graph · large / none | 144.24 | 143.58 | -0.46% |
| barrel graph · large / v8 | 156.02 | 157.78 | +1.13% |
| barrel graph · large / istanbul | 179.14 | 179.50 | +0.20% |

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
