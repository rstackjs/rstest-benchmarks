# pools: 1.0.0-beta.1 vs 1.0.0-beta.2

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/48008972824), commit `49b8fb63eff9a03e78ab8661aa7115f3a9a285ab`, attempt 1.

Sources: baseline: **1.0.0-beta.1** (npm); candidate: **1.0.0-beta.2** (npm). Measured 2026-12-08 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

1 warmup(s) and **6 timed runs per supported case**; medians are reported. 12 selected cases. Every candidate percentage is relative to the baseline; negative means less elapsed time.

Sources run sequentially in rotating case/round order. For cases supported by all sources, each source occupies every order position equally often. Node compile cache is disabled. Rstest build and sequencing caches are cleared before each fixture's warmups and retained during measurement. Workload dependency graphs match. Background load and OS page cache are not controlled.

Generated from raw samples. Change = (candidate / baseline − 1) × 100%; negative means faster. The first value column is the baseline. Values display two decimal places; changes use unrounded medians. All repetitions are retained; combined batches use the median of pooled samples, not the median of batch medians.

🏆 marks the lowest comparable median in each row. Percentages show change from the baseline.

### Elapsed time (s)

| Case | baseline: 1.0.0-beta.1 | candidate: 1.0.0-beta.2 |
| --- | --- | --- |
| small module graph / forks | 0.70s | **🏆 0.65s** (-7.63%) |
| small module graph / threads | **🏆 0.51s** | 0.54s (+6.05%) |
| small module graph / vmForks | **🏆 0.43s** | 0.49s (+16.04%) |
| small module graph / vmThreads | 0.44s | **🏆 0.42s** (-5.17%) |
| medium module graph / forks | **🏆 1.74s** | 1.89s (+8.64%) |
| medium module graph / threads | 1.22s | **🏆 1.21s** (-0.45%) |
| medium module graph / vmForks | **🏆 0.69s** | 0.69s (+0.69%) |
| medium module graph / vmThreads | **🏆 0.58s** | 0.65s (+11.27%) |
| large module graph / forks | **🏆 7.60s** | 8.08s (+6.40%) |
| large module graph / threads | 6.01s | **🏆 5.91s** (-1.72%) |
| large module graph / vmForks | 2.66s | **🏆 2.48s** (-6.91%) |
| large module graph / vmThreads | **🏆 2.40s** | 2.59s (+7.75%) |

### Memory comparison (MiB, peak process-tree footprint)

| Case | baseline: 1.0.0-beta.1 | candidate: 1.0.0-beta.2 |
| --- | --- | --- |
| small module graph / forks | 134.20 | **🏆 129.38** (-3.59%) |
| small module graph / threads | 117.28 | **🏆 115.60** (-1.43%) |
| small module graph / vmForks | 157.61 | **🏆 155.78** (-1.17%) |
| small module graph / vmThreads | 135.21 | **🏆 128.85** (-4.70%) |
| medium module graph / forks | **🏆 151.67** | 154.03 (+1.56%) |
| medium module graph / threads | **🏆 137.38** | 139.86 (+1.81%) |
| medium module graph / vmForks | **🏆 213.49** | 213.65 (+0.08%) |
| medium module graph / vmThreads | **🏆 187.83** | 190.86 (+1.61%) |
| large module graph / forks | **🏆 239.34** | 246.44 (+2.97%) |
| large module graph / threads | **🏆 215.93** | 218.93 (+1.39%) |
| large module graph / vmForks | **🏆 412.01** | 430.11 (+4.39%) |
| large module graph / vmThreads | **🏆 378.12** | 386.36 (+2.18%) |

## Variability

MAD is unscaled. CV uses sample standard deviation (n − 1). Evaluate CV together with absolute SD and range before deciding whether a fluctuation warrants a rerun. Small sample counts do not establish a regression. Failed or incomplete batches never receive a speedup percentage.

| Case | Column | Status | n | Median | Min–max | MAD | SD | CV | Files | Tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| small module graph / forks | baseline: 1.0.0-beta.1 | passed | 6 | 0.70s | 0.61s–0.84s | 0.08s | 0.10s | 13.63% | 10 | 29 |
| small module graph / forks | candidate: 1.0.0-beta.2 | passed | 6 | 0.65s | 0.58s–0.70s | 0.04s | 0.05s | 7.47% | 10 | 29 |
| small module graph / threads | baseline: 1.0.0-beta.1 | passed | 6 | 0.51s | 0.43s–0.62s | 0.06s | 0.07s | 13.94% | 10 | 29 |
| small module graph / threads | candidate: 1.0.0-beta.2 | passed | 6 | 0.54s | 0.45s–0.59s | 0.02s | 0.05s | 9.27% | 10 | 29 |
| small module graph / vmForks | baseline: 1.0.0-beta.1 | passed | 6 | 0.43s | 0.41s–0.68s | 0.02s | 0.10s | 22.39% | 10 | 29 |
| small module graph / vmForks | candidate: 1.0.0-beta.2 | passed | 6 | 0.49s | 0.41s–0.56s | 0.05s | 0.06s | 12.12% | 10 | 29 |
| small module graph / vmThreads | baseline: 1.0.0-beta.1 | passed | 6 | 0.44s | 0.38s–0.51s | 0.04s | 0.05s | 11.71% | 10 | 29 |
| small module graph / vmThreads | candidate: 1.0.0-beta.2 | passed | 6 | 0.42s | 0.40s–0.56s | 0.02s | 0.06s | 14.22% | 10 | 29 |
| medium module graph / forks | baseline: 1.0.0-beta.1 | passed | 6 | 1.74s | 1.65s–2.16s | 0.07s | 0.19s | 10.34% | 40 | 122 |
| medium module graph / forks | candidate: 1.0.0-beta.2 | passed | 6 | 1.89s | 1.79s–2.16s | 0.08s | 0.15s | 7.68% | 40 | 122 |
| medium module graph / threads | baseline: 1.0.0-beta.1 | passed | 6 | 1.22s | 1.14s–1.35s | 0.06s | 0.08s | 6.49% | 40 | 122 |
| medium module graph / threads | candidate: 1.0.0-beta.2 | passed | 6 | 1.21s | 1.15s–1.36s | 0.06s | 0.08s | 6.85% | 40 | 122 |
| medium module graph / vmForks | baseline: 1.0.0-beta.1 | passed | 6 | 0.69s | 0.62s–0.90s | 0.04s | 0.10s | 14.41% | 40 | 122 |
| medium module graph / vmForks | candidate: 1.0.0-beta.2 | passed | 6 | 0.69s | 0.61s–1.03s | 0.05s | 0.16s | 21.29% | 40 | 122 |
| medium module graph / vmThreads | baseline: 1.0.0-beta.1 | passed | 6 | 0.58s | 0.57s–0.66s | 0.01s | 0.04s | 5.98% | 40 | 122 |
| medium module graph / vmThreads | candidate: 1.0.0-beta.2 | passed | 6 | 0.65s | 0.55s–0.82s | 0.07s | 0.10s | 15.04% | 40 | 122 |
| large module graph / forks | baseline: 1.0.0-beta.1 | passed | 6 | 7.60s | 7.19s–10.39s | 0.25s | 1.18s | 14.60% | 120 | 366 |
| large module graph / forks | candidate: 1.0.0-beta.2 | passed | 6 | 8.08s | 7.57s–9.57s | 0.43s | 0.82s | 9.76% | 120 | 366 |
| large module graph / threads | baseline: 1.0.0-beta.1 | passed | 6 | 6.01s | 4.88s–8.35s | 0.90s | 1.31s | 21.00% | 120 | 366 |
| large module graph / threads | candidate: 1.0.0-beta.2 | passed | 6 | 5.91s | 4.74s–6.78s | 0.55s | 0.75s | 12.72% | 120 | 366 |
| large module graph / vmForks | baseline: 1.0.0-beta.1 | passed | 6 | 2.66s | 2.03s–2.97s | 0.21s | 0.37s | 14.55% | 120 | 366 |
| large module graph / vmForks | candidate: 1.0.0-beta.2 | passed | 6 | 2.48s | 2.25s–2.69s | 0.09s | 0.15s | 6.16% | 120 | 366 |
| large module graph / vmThreads | baseline: 1.0.0-beta.1 | passed | 6 | 2.40s | 1.91s–3.15s | 0.27s | 0.44s | 18.20% | 120 | 366 |
| large module graph / vmThreads | candidate: 1.0.0-beta.2 | passed | 6 | 2.59s | 2.20s–3.45s | 0.32s | 0.47s | 17.48% | 120 | 366 |

## Memory

Peak process-tree physical footprint in MiB (macOS `phys_footprint`, summed every ~50 ms).

| Case | Column | Status | n | Median MiB | Min–max MiB | CV |
| --- | --- | --- | --- | --- | --- | --- |
| small module graph / forks | baseline: 1.0.0-beta.1 | passed | 6 | 134.20 | 130.39–136.99 | 1.90% |
| small module graph / forks | candidate: 1.0.0-beta.2 | passed | 6 | 129.38 | 126.34–133.14 | 1.85% |
| small module graph / threads | baseline: 1.0.0-beta.1 | passed | 6 | 117.28 | 114.83–119.14 | 1.28% |
| small module graph / threads | candidate: 1.0.0-beta.2 | passed | 6 | 115.60 | 112.39–118.50 | 1.75% |
| small module graph / vmForks | baseline: 1.0.0-beta.1 | passed | 6 | 157.61 | 150.54–164.75 | 3.87% |
| small module graph / vmForks | candidate: 1.0.0-beta.2 | passed | 6 | 155.78 | 148.90–158.42 | 2.15% |
| small module graph / vmThreads | baseline: 1.0.0-beta.1 | passed | 6 | 135.21 | 129.52–138.33 | 2.59% |
| small module graph / vmThreads | candidate: 1.0.0-beta.2 | passed | 6 | 128.85 | 120.89–133.43 | 3.31% |
| medium module graph / forks | baseline: 1.0.0-beta.1 | passed | 6 | 151.67 | 150.29–153.22 | 0.74% |
| medium module graph / forks | candidate: 1.0.0-beta.2 | passed | 6 | 154.03 | 152.00–156.47 | 1.13% |
| medium module graph / threads | baseline: 1.0.0-beta.1 | passed | 6 | 137.38 | 136.17–139.22 | 0.81% |
| medium module graph / threads | candidate: 1.0.0-beta.2 | passed | 6 | 139.86 | 135.32–141.17 | 1.58% |
| medium module graph / vmForks | baseline: 1.0.0-beta.1 | passed | 6 | 213.49 | 210.95–216.59 | 0.98% |
| medium module graph / vmForks | candidate: 1.0.0-beta.2 | passed | 6 | 213.65 | 211.51–219.09 | 1.27% |
| medium module graph / vmThreads | baseline: 1.0.0-beta.1 | passed | 6 | 187.83 | 186.35–191.72 | 1.19% |
| medium module graph / vmThreads | candidate: 1.0.0-beta.2 | passed | 6 | 190.86 | 186.38–193.68 | 1.26% |
| large module graph / forks | baseline: 1.0.0-beta.1 | passed | 6 | 239.34 | 233.27–244.76 | 1.80% |
| large module graph / forks | candidate: 1.0.0-beta.2 | passed | 6 | 246.44 | 238.22–252.52 | 1.98% |
| large module graph / threads | baseline: 1.0.0-beta.1 | passed | 6 | 215.93 | 214.12–224.04 | 1.68% |
| large module graph / threads | candidate: 1.0.0-beta.2 | passed | 6 | 218.93 | 215.11–222.46 | 1.11% |
| large module graph / vmForks | baseline: 1.0.0-beta.1 | passed | 6 | 412.01 | 407.50–419.93 | 1.26% |
| large module graph / vmForks | candidate: 1.0.0-beta.2 | passed | 6 | 430.11 | 405.33–433.95 | 2.49% |
| large module graph / vmThreads | baseline: 1.0.0-beta.1 | passed | 6 | 378.12 | 375.74–382.47 | 0.69% |
| large module graph / vmThreads | candidate: 1.0.0-beta.2 | passed | 6 | 386.36 | 376.06–429.53 | 5.14% |

## Inputs and provenance

- `reports/data/ci-versions-merged-2026-12-08T07-36-36-651Z-baseline-pools.json`: 2026-12-08T07:16:10.174Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 762a8d5e2b8c644cc4db9ca94ce863d4988c575c7e9ec92f430c47a7ffd5261f. Source: npm / 1.0.0-beta.1; fingerprint: 6c8a5570844a831c12d348525d36e692ca85b2ac0922f6cddc08d8d8f5b528aa.
- `reports/data/ci-versions-merged-2026-12-08T07-36-36-651Z-candidate-pools.json`: 2026-12-08T07:16:10.589Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: b4fac88db17f83ad070665cac7d3e54a428d5b795d43dba7dc0a674f06d85e2d. Source: npm / 1.0.0-beta.2; fingerprint: aa8e9947810160e9fc96912bf8ad0af7646f8bd591193a2baef7fc83bc642340.

Published inputs retain every sample, warmup, test count, timestamp and compatibility fingerprint. Full logs, commands and source snapshots are stored separately; meta.publication.sourceSha256 identifies the original result JSON.
Versions are measured in paired case/round order, alternating the first side each round and fixture. No benchmark processes overlap. Workload dependencies, fixtures, configurations, harness and host compatibility are checked before calculating changes.
