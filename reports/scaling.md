# scaling: 1.0.0-beta.2 vs 1.0.0-rc.0

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/49231380478), commit `f1708e2ebd1952b2818b463befe34a7a69fe8bac`, attempt 1.

Sources: baseline: **1.0.0-beta.2** (npm); candidate: **1.0.0-rc.0** (npm). Measured 2026-12-14 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

1 warmup(s) and **6 timed runs per supported case**; medians are reported. 6 selected cases. Every candidate percentage is relative to the baseline; negative means less elapsed time.

Sources run sequentially in rotating case/round order. For cases supported by all sources, each source occupies every order position equally often. Node compile cache is disabled. Rstest build and sequencing caches are cleared before each fixture's warmups and retained during measurement. Workload dependency graphs match. Background load and OS page cache are not controlled.

Generated from raw samples. Change = (candidate / baseline − 1) × 100%; negative means faster. The first value column is the baseline. Values display two decimal places; changes use unrounded medians. All repetitions are retained; combined batches use the median of pooled samples, not the median of batch medians.

🏆 marks the lowest comparable median in each row. Percentages show change from the baseline.

### Elapsed time (s)

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 |
| --- | --- | --- |
| files scaling · small | 1.31s | **🏆 1.27s** (-2.89%) |
| files scaling · medium | 3.08s | **🏆 2.72s** (-11.60%) |
| files scaling · large | **🏆 7.25s** | 7.62s (+5.22%) |
| graph scaling · small | **🏆 1.76s** | 1.78s (+1.26%) |
| graph scaling · medium | **🏆 1.81s** | 1.84s (+1.53%) |
| graph scaling · large | **🏆 2.20s** | 2.28s (+3.44%) |

### Memory comparison (MiB, peak process-tree footprint)

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 |
| --- | --- | --- |
| files scaling · small | 136.60 | **🏆 134.89** (-1.25%) |
| files scaling · medium | 147.25 | **🏆 145.77** (-1.01%) |
| files scaling · large | **🏆 167.99** | 169.45 (+0.87%) |
| graph scaling · small | **🏆 137.89** | 140.73 (+2.06%) |
| graph scaling · medium | **🏆 147.32** | 148.50 (+0.80%) |
| graph scaling · large | 192.02 | **🏆 178.83** (-6.87%) |

## Variability

MAD is unscaled. CV uses sample standard deviation (n − 1). Evaluate CV together with absolute SD and range before deciding whether a fluctuation warrants a rerun. Small sample counts do not establish a regression. Failed or incomplete batches never receive a speedup percentage.

| Case | Column | Status | n | Median | Min–max | MAD | SD | CV | Files | Tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| files scaling · small | baseline: 1.0.0-beta.2 | passed | 6 | 1.31s | 1.08s–1.65s | 0.11s | 0.20s | 15.18% | 10 | 20 |
| files scaling · small | candidate: 1.0.0-rc.0 | passed | 6 | 1.27s | 1.01s–1.42s | 0.13s | 0.16s | 12.83% | 10 | 20 |
| files scaling · medium | baseline: 1.0.0-beta.2 | passed | 6 | 3.08s | 2.56s–4.78s | 0.41s | 0.83s | 25.48% | 40 | 80 |
| files scaling · medium | candidate: 1.0.0-rc.0 | passed | 6 | 2.72s | 2.31s–2.92s | 0.19s | 0.24s | 8.92% | 40 | 80 |
| files scaling · large | baseline: 1.0.0-beta.2 | passed | 6 | 7.25s | 5.76s–8.88s | 0.63s | 1.08s | 14.72% | 120 | 240 |
| files scaling · large | candidate: 1.0.0-rc.0 | passed | 6 | 7.62s | 7.10s–8.07s | 0.39s | 0.40s | 5.34% | 120 | 240 |
| graph scaling · small | baseline: 1.0.0-beta.2 | passed | 6 | 1.76s | 1.59s–1.91s | 0.14s | 0.15s | 8.74% | 40 | 80 |
| graph scaling · small | candidate: 1.0.0-rc.0 | passed | 6 | 1.78s | 1.62s–2.06s | 0.13s | 0.18s | 10.04% | 40 | 80 |
| graph scaling · medium | baseline: 1.0.0-beta.2 | passed | 6 | 1.81s | 1.69s–2.23s | 0.09s | 0.19s | 10.36% | 40 | 80 |
| graph scaling · medium | candidate: 1.0.0-rc.0 | passed | 6 | 1.84s | 1.69s–1.98s | 0.05s | 0.10s | 5.32% | 40 | 80 |
| graph scaling · large | baseline: 1.0.0-beta.2 | passed | 6 | 2.20s | 2.11s–2.66s | 0.06s | 0.21s | 9.20% | 40 | 80 |
| graph scaling · large | candidate: 1.0.0-rc.0 | passed | 6 | 2.28s | 2.12s–2.45s | 0.05s | 0.11s | 4.78% | 40 | 80 |

## Memory

Peak process-tree physical footprint in MiB (macOS `phys_footprint`, summed every ~50 ms).

| Case | Column | Status | n | Median MiB | Min–max MiB | CV |
| --- | --- | --- | --- | --- | --- | --- |
| files scaling · small | baseline: 1.0.0-beta.2 | passed | 6 | 136.60 | 131.69–138.55 | 1.76% |
| files scaling · small | candidate: 1.0.0-rc.0 | passed | 6 | 134.89 | 133.77–142.97 | 2.59% |
| files scaling · medium | baseline: 1.0.0-beta.2 | passed | 6 | 147.25 | 144.24–148.25 | 1.00% |
| files scaling · medium | candidate: 1.0.0-rc.0 | passed | 6 | 145.77 | 143.63–149.60 | 1.51% |
| files scaling · large | baseline: 1.0.0-beta.2 | passed | 6 | 167.99 | 162.81–172.76 | 2.16% |
| files scaling · large | candidate: 1.0.0-rc.0 | passed | 6 | 169.45 | 162.88–172.24 | 1.90% |
| graph scaling · small | baseline: 1.0.0-beta.2 | passed | 6 | 137.89 | 136.18–143.82 | 2.05% |
| graph scaling · small | candidate: 1.0.0-rc.0 | passed | 6 | 140.73 | 139.00–141.64 | 0.73% |
| graph scaling · medium | baseline: 1.0.0-beta.2 | passed | 6 | 147.32 | 145.32–148.90 | 0.93% |
| graph scaling · medium | candidate: 1.0.0-rc.0 | passed | 6 | 148.50 | 146.29–152.90 | 1.85% |
| graph scaling · large | baseline: 1.0.0-beta.2 | passed | 6 | 192.02 | 186.62–196.76 | 2.09% |
| graph scaling · large | candidate: 1.0.0-rc.0 | passed | 6 | 178.83 | 177.71–183.04 | 1.24% |

## Inputs and provenance

- `reports/data/ci-versions-merged-2026-12-14T07-39-26-073Z-baseline-scaling.json`: 2026-12-14T07:07:40.851Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 088d4d2fadb0d86c7a45b962a869f89359e6412664c119791d721fd239523ea3. Source: npm / 1.0.0-beta.2; fingerprint: aa8e9947810160e9fc96912bf8ad0af7646f8bd591193a2baef7fc83bc642340.
- `reports/data/ci-versions-merged-2026-12-14T07-39-26-073Z-candidate-scaling.json`: 2026-12-14T07:07:41.328Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 38f0cf00a8fde30839b8a3eb480f5c80cabafb40c71c0a2c6f1f273485373953. Source: npm / 1.0.0-rc.0; fingerprint: bdf91707af9dd9e6197966933abd310a11364697013dd079fec8b762574d0e95.

Published inputs retain every sample, warmup, test count, timestamp and compatibility fingerprint. Full logs, commands and source snapshots are stored separately; meta.publication.sourceSha256 identifies the original result JSON.
Versions are measured in paired case/round order, alternating the first side each round and fixture. No benchmark processes overlap. Workload dependencies, fixtures, configurations, harness and host compatibility are checked before calculating changes.
