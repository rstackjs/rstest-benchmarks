# pools: 1.0.0-beta.2 vs 1.0.0-rc.0

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/49231380478), commit `f1708e2ebd1952b2818b463befe34a7a69fe8bac`, attempt 1.

Sources: baseline: **1.0.0-beta.2** (npm); candidate: **1.0.0-rc.0** (npm). Measured 2026-12-14 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

1 warmup(s) and **6 timed runs per supported case**; medians are reported. 12 selected cases. Every candidate percentage is relative to the baseline; negative means less elapsed time.

Sources run sequentially in rotating case/round order. For cases supported by all sources, each source occupies every order position equally often. Node compile cache is disabled. Rstest build and sequencing caches are cleared before each fixture's warmups and retained during measurement. Workload dependency graphs match. Background load and OS page cache are not controlled.

Generated from raw samples. Change = (candidate / baseline − 1) × 100%; negative means faster. The first value column is the baseline. Values display two decimal places; changes use unrounded medians. All repetitions are retained; combined batches use the median of pooled samples, not the median of batch medians.

🏆 marks the lowest comparable median in each row. Percentages show change from the baseline.

### Elapsed time (s)

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 |
| --- | --- | --- |
| small module graph / forks | **🏆 0.63s** | 0.67s (+5.65%) |
| small module graph / threads | **🏆 0.50s** | 0.53s (+7.14%) |
| small module graph / vmForks | 0.49s | **🏆 0.43s** (-13.96%) |
| small module graph / vmThreads | **🏆 0.41s** | 0.44s (+5.27%) |
| medium module graph / forks | **🏆 2.29s** | 2.48s (+8.58%) |
| medium module graph / threads | **🏆 1.52s** | 1.55s (+1.72%) |
| medium module graph / vmForks | 0.87s | **🏆 0.85s** (-2.74%) |
| medium module graph / vmThreads | **🏆 0.77s** | 0.79s (+2.12%) |
| large module graph / forks | **🏆 6.12s** | 6.26s (+2.24%) |
| large module graph / threads | **🏆 4.18s** | 4.55s (+8.86%) |
| large module graph / vmForks | 1.90s | **🏆 1.82s** (-4.58%) |
| large module graph / vmThreads | **🏆 1.73s** | 1.74s (+0.81%) |

### Memory comparison (MiB, peak process-tree footprint)

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 |
| --- | --- | --- |
| small module graph / forks | **🏆 131.03** | 132.99 (+1.49%) |
| small module graph / threads | **🏆 114.81** | 116.41 (+1.40%) |
| small module graph / vmForks | 154.42 | **🏆 153.70** (-0.47%) |
| small module graph / vmThreads | 130.94 | **🏆 128.11** (-2.16%) |
| medium module graph / forks | 155.25 | **🏆 155.21** (-0.03%) |
| medium module graph / threads | 139.37 | **🏆 137.64** (-1.24%) |
| medium module graph / vmForks | 217.57 | **🏆 210.13** (-3.42%) |
| medium module graph / vmThreads | 190.32 | **🏆 189.71** (-0.32%) |
| large module graph / forks | 245.26 | **🏆 232.66** (-5.14%) |
| large module graph / threads | 217.62 | **🏆 213.13** (-2.06%) |
| large module graph / vmForks | 431.14 | **🏆 409.44** (-5.03%) |
| large module graph / vmThreads | 396.09 | **🏆 383.45** (-3.19%) |

## Variability

MAD is unscaled. CV uses sample standard deviation (n − 1). Evaluate CV together with absolute SD and range before deciding whether a fluctuation warrants a rerun. Small sample counts do not establish a regression. Failed or incomplete batches never receive a speedup percentage.

| Case | Column | Status | n | Median | Min–max | MAD | SD | CV | Files | Tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| small module graph / forks | baseline: 1.0.0-beta.2 | passed | 6 | 0.63s | 0.59s–1.15s | 0.04s | 0.22s | 30.25% | 10 | 29 |
| small module graph / forks | candidate: 1.0.0-rc.0 | passed | 6 | 0.67s | 0.61s–1.10s | 0.05s | 0.19s | 25.38% | 10 | 29 |
| small module graph / threads | baseline: 1.0.0-beta.2 | passed | 6 | 0.50s | 0.44s–1.04s | 0.05s | 0.23s | 39.01% | 10 | 29 |
| small module graph / threads | candidate: 1.0.0-rc.0 | passed | 6 | 0.53s | 0.46s–0.86s | 0.05s | 0.15s | 24.79% | 10 | 29 |
| small module graph / vmForks | baseline: 1.0.0-beta.2 | passed | 6 | 0.49s | 0.40s–0.93s | 0.08s | 0.20s | 36.01% | 10 | 29 |
| small module graph / vmForks | candidate: 1.0.0-rc.0 | passed | 6 | 0.43s | 0.40s–0.87s | 0.02s | 0.18s | 35.57% | 10 | 29 |
| small module graph / vmThreads | baseline: 1.0.0-beta.2 | passed | 6 | 0.41s | 0.38s–0.53s | 0.03s | 0.06s | 14.63% | 10 | 29 |
| small module graph / vmThreads | candidate: 1.0.0-rc.0 | passed | 6 | 0.44s | 0.37s–1.10s | 0.06s | 0.29s | 50.33% | 10 | 29 |
| medium module graph / forks | baseline: 1.0.0-beta.2 | passed | 6 | 2.29s | 2.04s–2.49s | 0.15s | 0.18s | 7.91% | 40 | 122 |
| medium module graph / forks | candidate: 1.0.0-rc.0 | passed | 6 | 2.48s | 2.04s–3.18s | 0.40s | 0.45s | 17.60% | 40 | 122 |
| medium module graph / threads | baseline: 1.0.0-beta.2 | passed | 6 | 1.52s | 1.33s–1.71s | 0.05s | 0.12s | 8.17% | 40 | 122 |
| medium module graph / threads | candidate: 1.0.0-rc.0 | passed | 6 | 1.55s | 1.20s–1.79s | 0.14s | 0.21s | 13.78% | 40 | 122 |
| medium module graph / vmForks | baseline: 1.0.0-beta.2 | passed | 6 | 0.87s | 0.70s–1.10s | 0.10s | 0.14s | 16.25% | 40 | 122 |
| medium module graph / vmForks | candidate: 1.0.0-rc.0 | passed | 6 | 0.85s | 0.64s–0.91s | 0.06s | 0.11s | 13.92% | 40 | 122 |
| medium module graph / vmThreads | baseline: 1.0.0-beta.2 | passed | 6 | 0.77s | 0.55s–0.86s | 0.09s | 0.12s | 16.32% | 40 | 122 |
| medium module graph / vmThreads | candidate: 1.0.0-rc.0 | passed | 6 | 0.79s | 0.62s–0.99s | 0.12s | 0.14s | 18.03% | 40 | 122 |
| large module graph / forks | baseline: 1.0.0-beta.2 | passed | 6 | 6.12s | 5.58s–7.25s | 0.53s | 0.71s | 11.32% | 120 | 366 |
| large module graph / forks | candidate: 1.0.0-rc.0 | passed | 6 | 6.26s | 5.61s–8.65s | 0.29s | 1.08s | 16.46% | 120 | 366 |
| large module graph / threads | baseline: 1.0.0-beta.2 | passed | 6 | 4.18s | 3.51s–5.41s | 0.31s | 0.66s | 15.80% | 120 | 366 |
| large module graph / threads | candidate: 1.0.0-rc.0 | passed | 6 | 4.55s | 3.67s–5.50s | 0.59s | 0.70s | 15.08% | 120 | 366 |
| large module graph / vmForks | baseline: 1.0.0-beta.2 | passed | 6 | 1.90s | 1.60s–2.73s | 0.25s | 0.42s | 20.66% | 120 | 366 |
| large module graph / vmForks | candidate: 1.0.0-rc.0 | passed | 6 | 1.82s | 1.53s–2.55s | 0.16s | 0.35s | 18.47% | 120 | 366 |
| large module graph / vmThreads | baseline: 1.0.0-beta.2 | passed | 6 | 1.73s | 1.52s–2.11s | 0.09s | 0.20s | 11.33% | 120 | 366 |
| large module graph / vmThreads | candidate: 1.0.0-rc.0 | passed | 6 | 1.74s | 1.46s–2.18s | 0.15s | 0.25s | 14.00% | 120 | 366 |

## Memory

Peak process-tree physical footprint in MiB (macOS `phys_footprint`, summed every ~50 ms).

| Case | Column | Status | n | Median MiB | Min–max MiB | CV |
| --- | --- | --- | --- | --- | --- | --- |
| small module graph / forks | baseline: 1.0.0-beta.2 | passed | 6 | 131.03 | 130.19–133.44 | 1.14% |
| small module graph / forks | candidate: 1.0.0-rc.0 | passed | 6 | 132.99 | 128.55–135.24 | 1.77% |
| small module graph / threads | baseline: 1.0.0-beta.2 | passed | 6 | 114.81 | 111.48–117.23 | 1.77% |
| small module graph / threads | candidate: 1.0.0-rc.0 | passed | 6 | 116.41 | 113.72–118.47 | 1.47% |
| small module graph / vmForks | baseline: 1.0.0-beta.2 | passed | 6 | 154.42 | 145.26–155.26 | 2.66% |
| small module graph / vmForks | candidate: 1.0.0-rc.0 | passed | 6 | 153.70 | 149.73–157.35 | 1.97% |
| small module graph / vmThreads | baseline: 1.0.0-beta.2 | passed | 6 | 130.94 | 122.49–132.13 | 3.01% |
| small module graph / vmThreads | candidate: 1.0.0-rc.0 | passed | 6 | 128.11 | 120.69–138.55 | 4.79% |
| medium module graph / forks | baseline: 1.0.0-beta.2 | passed | 6 | 155.25 | 151.27–158.99 | 1.67% |
| medium module graph / forks | candidate: 1.0.0-rc.0 | passed | 6 | 155.21 | 154.49–158.15 | 1.00% |
| medium module graph / threads | baseline: 1.0.0-beta.2 | passed | 6 | 139.37 | 136.90–139.95 | 0.83% |
| medium module graph / threads | candidate: 1.0.0-rc.0 | passed | 6 | 137.64 | 136.20–139.76 | 1.01% |
| medium module graph / vmForks | baseline: 1.0.0-beta.2 | passed | 6 | 217.57 | 215.72–219.82 | 0.68% |
| medium module graph / vmForks | candidate: 1.0.0-rc.0 | passed | 6 | 210.13 | 203.68–217.47 | 2.13% |
| medium module graph / vmThreads | baseline: 1.0.0-beta.2 | passed | 6 | 190.32 | 184.60–192.86 | 1.80% |
| medium module graph / vmThreads | candidate: 1.0.0-rc.0 | passed | 6 | 189.71 | 185.89–194.85 | 1.62% |
| large module graph / forks | baseline: 1.0.0-beta.2 | passed | 6 | 245.26 | 236.24–250.61 | 2.13% |
| large module graph / forks | candidate: 1.0.0-rc.0 | passed | 6 | 232.66 | 226.42–239.83 | 2.00% |
| large module graph / threads | baseline: 1.0.0-beta.2 | passed | 6 | 217.62 | 210.70–219.79 | 1.55% |
| large module graph / threads | candidate: 1.0.0-rc.0 | passed | 6 | 213.13 | 209.74–219.46 | 1.72% |
| large module graph / vmForks | baseline: 1.0.0-beta.2 | passed | 6 | 431.14 | 425.68–473.20 | 4.05% |
| large module graph / vmForks | candidate: 1.0.0-rc.0 | passed | 6 | 409.44 | 400.95–416.93 | 1.37% |
| large module graph / vmThreads | baseline: 1.0.0-beta.2 | passed | 6 | 396.09 | 369.47–409.34 | 4.35% |
| large module graph / vmThreads | candidate: 1.0.0-rc.0 | passed | 6 | 383.45 | 376.09–401.55 | 2.39% |

## Inputs and provenance

- `reports/data/ci-versions-merged-2026-12-14T07-39-26-073Z-baseline-pools.json`: 2026-12-14T07:00:27.310Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 088d4d2fadb0d86c7a45b962a869f89359e6412664c119791d721fd239523ea3. Source: npm / 1.0.0-beta.2; fingerprint: aa8e9947810160e9fc96912bf8ad0af7646f8bd591193a2baef7fc83bc642340.
- `reports/data/ci-versions-merged-2026-12-14T07-39-26-073Z-candidate-pools.json`: 2026-12-14T07:00:27.853Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 38f0cf00a8fde30839b8a3eb480f5c80cabafb40c71c0a2c6f1f273485373953. Source: npm / 1.0.0-rc.0; fingerprint: bdf91707af9dd9e6197966933abd310a11364697013dd079fec8b762574d0e95.

Published inputs retain every sample, warmup, test count, timestamp and compatibility fingerprint. Full logs, commands and source snapshots are stored separately; meta.publication.sourceSha256 identifies the original result JSON.
Versions are measured in paired case/round order, alternating the first side each round and fixture. No benchmark processes overlap. Workload dependencies, fixtures, configurations, harness and host compatibility are checked before calculating changes.
