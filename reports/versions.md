# main: 1.0.0-beta.2 vs 1.0.0-rc.0

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/49231380478), commit `f1708e2ebd1952b2818b463befe34a7a69fe8bac`, attempt 1.

Sources: baseline: **1.0.0-beta.2** (npm); candidate: **1.0.0-rc.0** (npm). Measured 2026-12-14 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

1 warmup(s) and **6 timed runs per supported case**; medians are reported. 13 selected cases. Every candidate percentage is relative to the baseline; negative means less elapsed time.

Sources run sequentially in rotating case/round order. For cases supported by all sources, each source occupies every order position equally often. Node compile cache is disabled. Rstest build and sequencing caches are cleared before each fixture's warmups and retained during measurement. Workload dependency graphs match. Background load and OS page cache are not controlled.

Generated from raw samples. Change = (candidate / baseline − 1) × 100%; negative means faster. The first value column is the baseline. Values display two decimal places; changes use unrounded medians. All repetitions are retained; combined batches use the median of pooled samples, not the median of batch medians.

🏆 marks the lowest comparable median in each row. Percentages show change from the baseline.

### Elapsed time (s)

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 |
| --- | --- | --- |
| Node · 2 files | **🏆 0.41s** | 0.41s (+0.16%) |
| React · 2 files | 1.30s | **🏆 1.29s** (-0.84%) |
| Node startup and utilities | **🏆 0.60s** | 0.61s (+1.51%) |
| Many files | **🏆 17.76s** | 18.30s (+3.07%) |
| Module graph | **🏆 3.61s** | 3.86s (+6.84%) |
| Node dependencies and service logic | 1.64s | **🏆 1.51s** (-7.55%) |
| React + jsdom | **🏆 6.75s** | 6.94s (+2.82%) |
| React + happy-dom | 3.39s | **🏆 3.33s** (-1.71%) |
| React + browser mode | **🏆 3.61s** | 3.94s (+9.26%) |
| Vue + jsdom | 7.67s | **🏆 7.09s** (-7.60%) |
| Vue + happy-dom | **🏆 3.15s** | 3.20s (+1.51%) |
| Vue + browser mode | **🏆 3.48s** | 4.05s (+16.28%) |
| barrel graph · large | 1.14s | **🏆 1.14s** (-0.36%) |

### Memory comparison (MiB, peak process-tree footprint)

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 |
| --- | --- | --- |
| Node · 2 files | 118.84 | **🏆 118.59** (-0.20%) |
| React · 2 files | **🏆 404.82** | 407.04 (+0.55%) |
| Node startup and utilities | **🏆 126.06** | 127.52 (+1.15%) |
| Many files | **🏆 210.32** | 211.71 (+0.66%) |
| Module graph | 255.92 | **🏆 254.87** (-0.41%) |
| Node dependencies and service logic | **🏆 155.83** | 159.51 (+2.36%) |
| React + jsdom | 421.48 | **🏆 419.83** (-0.39%) |
| React + happy-dom | **🏆 294.06** | 299.36 (+1.80%) |
| React + browser mode | **🏆 405.03** | 408.94 (+0.97%) |
| Vue + jsdom | **🏆 415.01** | 415.36 (+0.09%) |
| Vue + happy-dom | 290.16 | **🏆 283.77** (-2.20%) |
| Vue + browser mode | 389.21 | **🏆 388.02** (-0.31%) |
| barrel graph · large | **🏆 142.23** | 145.53 (+2.32%) |

## Variability

MAD is unscaled. CV uses sample standard deviation (n − 1). Evaluate CV together with absolute SD and range before deciding whether a fluctuation warrants a rerun. Small sample counts do not establish a regression. Failed or incomplete batches never receive a speedup percentage.

| Case | Column | Status | n | Median | Min–max | MAD | SD | CV | Files | Tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Node · 2 files | baseline: 1.0.0-beta.2 | passed | 6 | 0.41s | 0.38s–0.54s | 0.03s | 0.06s | 13.79% | 2 | 2 |
| Node · 2 files | candidate: 1.0.0-rc.0 | passed | 6 | 0.41s | 0.35s–0.56s | 0.04s | 0.08s | 17.82% | 2 | 2 |
| React · 2 files | baseline: 1.0.0-beta.2 | passed | 6 | 1.30s | 1.25s–1.64s | 0.05s | 0.16s | 11.56% | 2 | 2 |
| React · 2 files | candidate: 1.0.0-rc.0 | passed | 6 | 1.29s | 1.23s–1.47s | 0.05s | 0.09s | 7.12% | 2 | 2 |
| Node startup and utilities | baseline: 1.0.0-beta.2 | passed | 6 | 0.60s | 0.57s–0.79s | 0.01s | 0.08s | 13.03% | 5 | 18 |
| Node startup and utilities | candidate: 1.0.0-rc.0 | passed | 6 | 0.61s | 0.54s–0.68s | 0.05s | 0.06s | 9.32% | 5 | 18 |
| Many files | baseline: 1.0.0-beta.2 | passed | 6 | 17.76s | 16.57s–19.56s | 0.59s | 1.03s | 5.74% | 400 | 800 |
| Many files | candidate: 1.0.0-rc.0 | passed | 6 | 18.30s | 17.87s–18.72s | 0.35s | 0.35s | 1.92% | 400 | 800 |
| Module graph | baseline: 1.0.0-beta.2 | passed | 6 | 3.61s | 3.29s–3.82s | 0.02s | 0.17s | 4.74% | 40 | 80 |
| Module graph | candidate: 1.0.0-rc.0 | passed | 6 | 3.86s | 2.95s–4.56s | 0.65s | 0.72s | 18.86% | 40 | 80 |
| Node dependencies and service logic | baseline: 1.0.0-beta.2 | passed | 6 | 1.64s | 1.37s–1.98s | 0.07s | 0.20s | 12.12% | 16 | 45 |
| Node dependencies and service logic | candidate: 1.0.0-rc.0 | passed | 6 | 1.51s | 1.31s–2.77s | 0.09s | 0.53s | 31.43% | 16 | 45 |
| React + jsdom | baseline: 1.0.0-beta.2 | passed | 6 | 6.75s | 6.57s–7.28s | 0.13s | 0.26s | 3.83% | 30 | 54 |
| React + jsdom | candidate: 1.0.0-rc.0 | passed | 6 | 6.94s | 6.51s–7.43s | 0.40s | 0.40s | 5.77% | 30 | 54 |
| React + happy-dom | baseline: 1.0.0-beta.2 | passed | 6 | 3.39s | 3.24s–3.55s | 0.09s | 0.12s | 3.55% | 30 | 54 |
| React + happy-dom | candidate: 1.0.0-rc.0 | passed | 6 | 3.33s | 3.20s–3.46s | 0.02s | 0.08s | 2.50% | 30 | 54 |
| React + browser mode | baseline: 1.0.0-beta.2 | passed | 6 | 3.61s | 3.55s–4.41s | 0.05s | 0.34s | 9.06% | 30 | 54 |
| React + browser mode | candidate: 1.0.0-rc.0 | passed | 6 | 3.94s | 3.54s–4.33s | 0.14s | 0.27s | 6.81% | 30 | 54 |
| Vue + jsdom | baseline: 1.0.0-beta.2 | passed | 6 | 7.67s | 6.97s–9.62s | 0.67s | 1.05s | 13.24% | 20 | 20 |
| Vue + jsdom | candidate: 1.0.0-rc.0 | passed | 6 | 7.09s | 6.15s–8.66s | 0.79s | 1.00s | 13.72% | 20 | 20 |
| Vue + happy-dom | baseline: 1.0.0-beta.2 | passed | 6 | 3.15s | 2.86s–3.74s | 0.23s | 0.34s | 10.66% | 20 | 20 |
| Vue + happy-dom | candidate: 1.0.0-rc.0 | passed | 6 | 3.20s | 2.62s–4.02s | 0.30s | 0.55s | 16.29% | 20 | 20 |
| Vue + browser mode | baseline: 1.0.0-beta.2 | passed | 6 | 3.48s | 2.50s–5.56s | 0.44s | 1.04s | 28.06% | 20 | 20 |
| Vue + browser mode | candidate: 1.0.0-rc.0 | passed | 6 | 4.05s | 3.33s–5.26s | 0.26s | 0.66s | 16.14% | 20 | 20 |
| barrel graph · large | baseline: 1.0.0-beta.2 | passed | 6 | 1.14s | 0.99s–1.34s | 0.05s | 0.12s | 10.44% | 20 | 40 |
| barrel graph · large | candidate: 1.0.0-rc.0 | passed | 6 | 1.14s | 0.99s–1.33s | 0.03s | 0.11s | 9.59% | 20 | 40 |

## Memory

Peak process-tree physical footprint in MiB (macOS `phys_footprint`, summed every ~50 ms).

| Case | Column | Status | n | Median MiB | Min–max MiB | CV |
| --- | --- | --- | --- | --- | --- | --- |
| Node · 2 files | baseline: 1.0.0-beta.2 | passed | 6 | 118.84 | 99.71–122.58 | 7.28% |
| Node · 2 files | candidate: 1.0.0-rc.0 | passed | 6 | 118.59 | 95.77–127.94 | 10.08% |
| React · 2 files | baseline: 1.0.0-beta.2 | passed | 6 | 404.82 | 398.51–418.17 | 1.87% |
| React · 2 files | candidate: 1.0.0-rc.0 | passed | 6 | 407.04 | 393.86–411.37 | 1.57% |
| Node startup and utilities | baseline: 1.0.0-beta.2 | passed | 6 | 126.06 | 118.72–132.27 | 3.69% |
| Node startup and utilities | candidate: 1.0.0-rc.0 | passed | 6 | 127.52 | 126.16–130.22 | 1.10% |
| Many files | baseline: 1.0.0-beta.2 | passed | 6 | 210.32 | 208.17–216.99 | 1.45% |
| Many files | candidate: 1.0.0-rc.0 | passed | 6 | 211.71 | 206.63–212.97 | 1.05% |
| Module graph | baseline: 1.0.0-beta.2 | passed | 6 | 255.92 | 249.60–269.06 | 2.75% |
| Module graph | candidate: 1.0.0-rc.0 | passed | 6 | 254.87 | 243.07–259.22 | 2.58% |
| Node dependencies and service logic | baseline: 1.0.0-beta.2 | passed | 6 | 155.83 | 150.69–160.26 | 2.74% |
| Node dependencies and service logic | candidate: 1.0.0-rc.0 | passed | 6 | 159.51 | 152.71–165.93 | 3.54% |
| React + jsdom | baseline: 1.0.0-beta.2 | passed | 6 | 421.48 | 418.98–426.53 | 0.69% |
| React + jsdom | candidate: 1.0.0-rc.0 | passed | 6 | 419.83 | 403.60–438.85 | 2.75% |
| React + happy-dom | baseline: 1.0.0-beta.2 | passed | 6 | 294.06 | 267.27–325.59 | 6.51% |
| React + happy-dom | candidate: 1.0.0-rc.0 | passed | 6 | 299.36 | 284.46–314.82 | 4.26% |
| React + browser mode | baseline: 1.0.0-beta.2 | passed | 6 | 405.03 | 400.46–416.40 | 1.68% |
| React + browser mode | candidate: 1.0.0-rc.0 | passed | 6 | 408.94 | 402.12–418.38 | 1.47% |
| Vue + jsdom | baseline: 1.0.0-beta.2 | passed | 6 | 415.01 | 411.28–435.01 | 2.10% |
| Vue + jsdom | candidate: 1.0.0-rc.0 | passed | 6 | 415.36 | 407.57–427.11 | 1.84% |
| Vue + happy-dom | baseline: 1.0.0-beta.2 | passed | 6 | 290.16 | 280.95–297.21 | 2.24% |
| Vue + happy-dom | candidate: 1.0.0-rc.0 | passed | 6 | 283.77 | 273.95–285.70 | 1.51% |
| Vue + browser mode | baseline: 1.0.0-beta.2 | passed | 6 | 389.21 | 384.01–397.01 | 1.26% |
| Vue + browser mode | candidate: 1.0.0-rc.0 | passed | 6 | 388.02 | 384.50–390.06 | 0.49% |
| barrel graph · large | baseline: 1.0.0-beta.2 | passed | 6 | 142.23 | 138.95–143.64 | 1.19% |
| barrel graph · large | candidate: 1.0.0-rc.0 | passed | 6 | 145.53 | 139.20–148.32 | 2.49% |

## Inputs and provenance

- `reports/data/ci-versions-merged-2026-12-14T07-39-26-073Z-baseline-main.json`: 2026-12-14T07:10:47.100Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 088d4d2fadb0d86c7a45b962a869f89359e6412664c119791d721fd239523ea3. Source: npm / 1.0.0-beta.2; fingerprint: aa8e9947810160e9fc96912bf8ad0af7646f8bd591193a2baef7fc83bc642340.
- `reports/data/ci-versions-merged-2026-12-14T07-39-26-073Z-candidate-main.json`: 2026-12-14T07:10:47.473Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 38f0cf00a8fde30839b8a3eb480f5c80cabafb40c71c0a2c6f1f273485373953. Source: npm / 1.0.0-rc.0; fingerprint: bdf91707af9dd9e6197966933abd310a11364697013dd079fec8b762574d0e95.

Published inputs retain every sample, warmup, test count, timestamp and compatibility fingerprint. Full logs, commands and source snapshots are stored separately; meta.publication.sourceSha256 identifies the original result JSON.
Versions are measured in paired case/round order, alternating the first side each round and fixture. No benchmark processes overlap. Workload dependencies, fixtures, configurations, harness and host compatibility are checked before calculating changes.
