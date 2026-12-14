# barrel: 1.0.0-beta.2 vs 1.0.0-rc.0

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/49231380478), commit `f1708e2ebd1952b2818b463befe34a7a69fe8bac`, attempt 1.

Sources: baseline: **1.0.0-beta.2** (npm); candidate: **1.0.0-rc.0** (npm). Measured 2026-12-14 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

1 warmup(s) and **6 timed runs per supported case**; medians are reported. 6 selected cases. Every candidate percentage is relative to the baseline; negative means less elapsed time.

Sources run sequentially in rotating case/round order. For cases supported by all sources, each source occupies every order position equally often. Node compile cache is disabled. Rstest build and sequencing caches are cleared before each fixture's warmups and retained during measurement. Workload dependency graphs match. Background load and OS page cache are not controlled.

Generated from raw samples. Change = (candidate / baseline − 1) × 100%; negative means faster. The first value column is the baseline. Values display two decimal places; changes use unrounded medians. All repetitions are retained; combined batches use the median of pooled samples, not the median of batch medians.

🏆 marks the lowest comparable median in each row. Percentages show change from the baseline.

### Elapsed time (s)

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 |
| --- | --- | --- |
| barrel graph · small / default | **🏆 0.98s** | 0.99s (+1.65%) |
| barrel graph · small / lazy-barrel disabled | 1.10s | **🏆 1.00s** (-9.15%) |
| barrel graph · medium / default | **🏆 0.97s** | 1.09s (+12.74%) |
| barrel graph · medium / lazy-barrel disabled | **🏆 1.46s** | 1.59s (+8.23%) |
| barrel graph · large / default | 0.95s | **🏆 0.94s** (-1.13%) |
| barrel graph · large / lazy-barrel disabled | 2.89s | **🏆 2.83s** (-2.28%) |

### Memory comparison (MiB, peak process-tree footprint)

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 |
| --- | --- | --- |
| barrel graph · small / default | **🏆 130.63** | 132.79 (+1.66%) |
| barrel graph · small / lazy-barrel disabled | **🏆 139.37** | 139.84 (+0.34%) |
| barrel graph · medium / default | **🏆 131.18** | 132.70 (+1.16%) |
| barrel graph · medium / lazy-barrel disabled | 218.43 | **🏆 209.77** (-3.96%) |
| barrel graph · large / default | **🏆 141.26** | 144.70 (+2.43%) |
| barrel graph · large / lazy-barrel disabled | 435.97 | **🏆 423.74** (-2.80%) |

## Variability

MAD is unscaled. CV uses sample standard deviation (n − 1). Evaluate CV together with absolute SD and range before deciding whether a fluctuation warrants a rerun. Small sample counts do not establish a regression. Failed or incomplete batches never receive a speedup percentage.

| Case | Column | Status | n | Median | Min–max | MAD | SD | CV | Files | Tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| barrel graph · small / default | baseline: 1.0.0-beta.2 | passed | 6 | 0.98s | 0.91s–1.15s | 0.06s | 0.10s | 10.33% | 20 | 40 |
| barrel graph · small / default | candidate: 1.0.0-rc.0 | passed | 6 | 0.99s | 0.93s–1.08s | 0.05s | 0.07s | 6.82% | 20 | 40 |
| barrel graph · small / lazy-barrel disabled | baseline: 1.0.0-beta.2 | passed | 6 | 1.10s | 0.95s–1.29s | 0.08s | 0.12s | 11.45% | 20 | 40 |
| barrel graph · small / lazy-barrel disabled | candidate: 1.0.0-rc.0 | passed | 6 | 1.00s | 0.96s–1.18s | 0.04s | 0.09s | 8.72% | 20 | 40 |
| barrel graph · medium / default | baseline: 1.0.0-beta.2 | passed | 6 | 0.97s | 0.89s–1.10s | 0.07s | 0.09s | 8.86% | 20 | 40 |
| barrel graph · medium / default | candidate: 1.0.0-rc.0 | passed | 6 | 1.09s | 0.89s–1.45s | 0.10s | 0.19s | 17.31% | 20 | 40 |
| barrel graph · medium / lazy-barrel disabled | baseline: 1.0.0-beta.2 | passed | 6 | 1.46s | 1.36s–1.53s | 0.04s | 0.06s | 4.21% | 20 | 40 |
| barrel graph · medium / lazy-barrel disabled | candidate: 1.0.0-rc.0 | passed | 6 | 1.59s | 1.38s–1.73s | 0.06s | 0.12s | 7.63% | 20 | 40 |
| barrel graph · large / default | baseline: 1.0.0-beta.2 | passed | 6 | 0.95s | 0.89s–1.19s | 0.05s | 0.11s | 11.03% | 20 | 40 |
| barrel graph · large / default | candidate: 1.0.0-rc.0 | passed | 6 | 0.94s | 0.90s–1.03s | 0.04s | 0.06s | 5.83% | 20 | 40 |
| barrel graph · large / lazy-barrel disabled | baseline: 1.0.0-beta.2 | passed | 6 | 2.89s | 2.72s–3.27s | 0.10s | 0.20s | 6.80% | 20 | 40 |
| barrel graph · large / lazy-barrel disabled | candidate: 1.0.0-rc.0 | passed | 6 | 2.83s | 2.61s–3.20s | 0.05s | 0.19s | 6.78% | 20 | 40 |

## Memory

Peak process-tree physical footprint in MiB (macOS `phys_footprint`, summed every ~50 ms).

| Case | Column | Status | n | Median MiB | Min–max MiB | CV |
| --- | --- | --- | --- | --- | --- | --- |
| barrel graph · small / default | baseline: 1.0.0-beta.2 | passed | 6 | 130.63 | 128.35–131.70 | 1.10% |
| barrel graph · small / default | candidate: 1.0.0-rc.0 | passed | 6 | 132.79 | 128.55–134.69 | 1.56% |
| barrel graph · small / lazy-barrel disabled | baseline: 1.0.0-beta.2 | passed | 6 | 139.37 | 137.17–141.49 | 1.11% |
| barrel graph · small / lazy-barrel disabled | candidate: 1.0.0-rc.0 | passed | 6 | 139.84 | 136.58–142.50 | 1.74% |
| barrel graph · medium / default | baseline: 1.0.0-beta.2 | passed | 6 | 131.18 | 129.84–132.77 | 0.75% |
| barrel graph · medium / default | candidate: 1.0.0-rc.0 | passed | 6 | 132.70 | 131.72–135.81 | 1.27% |
| barrel graph · medium / lazy-barrel disabled | baseline: 1.0.0-beta.2 | passed | 6 | 218.43 | 214.81–243.14 | 5.13% |
| barrel graph · medium / lazy-barrel disabled | candidate: 1.0.0-rc.0 | passed | 6 | 209.77 | 203.50–219.87 | 2.54% |
| barrel graph · large / default | baseline: 1.0.0-beta.2 | passed | 6 | 141.26 | 136.28–146.74 | 3.02% |
| barrel graph · large / default | candidate: 1.0.0-rc.0 | passed | 6 | 144.70 | 140.09–147.71 | 1.75% |
| barrel graph · large / lazy-barrel disabled | baseline: 1.0.0-beta.2 | passed | 6 | 435.97 | 424.48–459.23 | 2.92% |
| barrel graph · large / lazy-barrel disabled | candidate: 1.0.0-rc.0 | passed | 6 | 423.74 | 409.60–436.88 | 2.24% |

## Inputs and provenance

- `reports/data/ci-versions-merged-2026-12-14T07-39-26-073Z-baseline-barrel.json`: 2026-12-14T07:14:53.776Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 088d4d2fadb0d86c7a45b962a869f89359e6412664c119791d721fd239523ea3. Source: npm / 1.0.0-beta.2; fingerprint: aa8e9947810160e9fc96912bf8ad0af7646f8bd591193a2baef7fc83bc642340.
- `reports/data/ci-versions-merged-2026-12-14T07-39-26-073Z-candidate-barrel.json`: 2026-12-14T07:14:54.157Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 38f0cf00a8fde30839b8a3eb480f5c80cabafb40c71c0a2c6f1f273485373953. Source: npm / 1.0.0-rc.0; fingerprint: bdf91707af9dd9e6197966933abd310a11364697013dd079fec8b762574d0e95.

Published inputs retain every sample, warmup, test count, timestamp and compatibility fingerprint. Full logs, commands and source snapshots are stored separately; meta.publication.sourceSha256 identifies the original result JSON.
Versions are measured in paired case/round order, alternating the first side each round and fixture. No benchmark processes overlap. Workload dependencies, fixtures, configurations, harness and host compatibility are checked before calculating changes.
