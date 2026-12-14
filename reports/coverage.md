# coverage: 1.0.0-beta.2 vs 1.0.0-rc.0

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/49231386674), commit `f1708e2ebd1952b2818b463befe34a7a69fe8bac`, attempt 1.

Sources: baseline: **1.0.0-beta.2** (npm); candidate: **1.0.0-rc.0** (npm). Measured 2026-12-14 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

1 warmup(s) and **6 timed runs per supported case**; medians are reported. 15 selected cases. Every candidate percentage is relative to the baseline; negative means less elapsed time.

Sources run sequentially in rotating case/round order. For cases supported by all sources, each source occupies every order position equally often. Node compile cache is disabled. Rstest build and sequencing caches are cleared before each fixture's warmups and retained during measurement. Workload dependency graphs match. Background load and OS page cache are not controlled.

Generated from raw samples. Change = (candidate / baseline − 1) × 100%; negative means faster. The first value column is the baseline. Values display two decimal places; changes use unrounded medians. All repetitions are retained; combined batches use the median of pooled samples, not the median of batch medians.

🏆 marks the lowest comparable median in each row. Percentages show change from the baseline.

### Elapsed time (s)

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 |
| --- | --- | --- |
| Node module graph / none | 2.11s | **🏆 2.01s** (-5.04%) |
| Node module graph / v8 | **🏆 3.24s** | 3.31s (+2.12%) |
| Node module graph / istanbul | **🏆 2.49s** | 2.61s (+5.09%) |
| Node dependencies and service logic / none | **🏆 1.89s** | 2.07s (+9.92%) |
| Node dependencies and service logic / v8 | 2.49s | **🏆 2.38s** (-4.23%) |
| Node dependencies and service logic / istanbul | 2.20s | **🏆 1.76s** (-19.69%) |
| React + jsdom / none | **🏆 11.31s** | 11.46s (+1.38%) |
| React + jsdom / v8 | **🏆 12.98s** | 15.22s (+17.21%) |
| React + jsdom / istanbul | 12.18s | **🏆 12.02s** (-1.27%) |
| barrel graph · medium / none | **🏆 1.06s** | 1.12s (+5.81%) |
| barrel graph · medium / v8 | **🏆 1.59s** | 1.64s (+3.37%) |
| barrel graph · medium / istanbul | **🏆 1.26s** | 1.35s (+7.82%) |
| barrel graph · large / none | **🏆 1.02s** | 1.03s (+1.17%) |
| barrel graph · large / v8 | 1.67s | **🏆 1.59s** (-4.50%) |
| barrel graph · large / istanbul | 1.34s | **🏆 1.25s** (-6.57%) |

### Memory comparison (MiB, peak process-tree footprint)

| Case | baseline: 1.0.0-beta.2 | candidate: 1.0.0-rc.0 |
| --- | --- | --- |
| Node module graph / none | **🏆 153.61** | 154.92 (+0.85%) |
| Node module graph / v8 | 216.08 | **🏆 190.11** (-12.02%) |
| Node module graph / istanbul | **🏆 199.61** | 202.06 (+1.22%) |
| Node dependencies and service logic / none | 161.62 | **🏆 160.14** (-0.92%) |
| Node dependencies and service logic / v8 | **🏆 174.02** | 175.24 (+0.70%) |
| Node dependencies and service logic / istanbul | **🏆 186.47** | 189.55 (+1.65%) |
| React + jsdom / none | 424.70 | **🏆 409.16** (-3.66%) |
| React + jsdom / v8 | 421.76 | **🏆 416.95** (-1.14%) |
| React + jsdom / istanbul | 437.76 | **🏆 434.52** (-0.74%) |
| barrel graph · medium / none | **🏆 130.79** | 134.35 (+2.72%) |
| barrel graph · medium / v8 | 150.42 | **🏆 147.65** (-1.84%) |
| barrel graph · medium / istanbul | **🏆 163.84** | 166.90 (+1.87%) |
| barrel graph · large / none | 144.24 | **🏆 143.58** (-0.46%) |
| barrel graph · large / v8 | **🏆 156.02** | 157.78 (+1.13%) |
| barrel graph · large / istanbul | **🏆 179.14** | 179.50 (+0.20%) |

## Variability

MAD is unscaled. CV uses sample standard deviation (n − 1). Evaluate CV together with absolute SD and range before deciding whether a fluctuation warrants a rerun. Small sample counts do not establish a regression. Failed or incomplete batches never receive a speedup percentage.

| Case | Column | Status | n | Median | Min–max | MAD | SD | CV | Files | Tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Node module graph / none | baseline: 1.0.0-beta.2 | passed | 6 | 2.11s | 1.92s–2.25s | 0.10s | 0.13s | 6.09% | 40 | 122 |
| Node module graph / none | candidate: 1.0.0-rc.0 | passed | 6 | 2.01s | 1.98s–2.14s | 0.03s | 0.06s | 3.04% | 40 | 122 |
| Node module graph / v8 | baseline: 1.0.0-beta.2 | passed | 6 | 3.24s | 3.09s–3.48s | 0.13s | 0.17s | 5.14% | 40 | 122 |
| Node module graph / v8 | candidate: 1.0.0-rc.0 | passed | 6 | 3.31s | 3.11s–3.36s | 0.05s | 0.10s | 3.01% | 40 | 122 |
| Node module graph / istanbul | baseline: 1.0.0-beta.2 | passed | 6 | 2.49s | 2.34s–3.06s | 0.06s | 0.25s | 9.89% | 40 | 122 |
| Node module graph / istanbul | candidate: 1.0.0-rc.0 | passed | 6 | 2.61s | 2.39s–2.83s | 0.08s | 0.15s | 5.68% | 40 | 122 |
| Node dependencies and service logic / none | baseline: 1.0.0-beta.2 | passed | 6 | 1.89s | 1.64s–2.32s | 0.12s | 0.23s | 12.09% | 16 | 45 |
| Node dependencies and service logic / none | candidate: 1.0.0-rc.0 | passed | 6 | 2.07s | 1.40s–2.45s | 0.35s | 0.46s | 23.13% | 16 | 45 |
| Node dependencies and service logic / v8 | baseline: 1.0.0-beta.2 | passed | 6 | 2.49s | 2.01s–3.68s | 0.34s | 0.64s | 23.85% | 16 | 45 |
| Node dependencies and service logic / v8 | candidate: 1.0.0-rc.0 | passed | 6 | 2.38s | 1.78s–6.90s | 0.53s | 1.93s | 62.24% | 16 | 45 |
| Node dependencies and service logic / istanbul | baseline: 1.0.0-beta.2 | passed | 6 | 2.20s | 1.46s–5.65s | 0.39s | 1.55s | 60.00% | 16 | 45 |
| Node dependencies and service logic / istanbul | candidate: 1.0.0-rc.0 | passed | 6 | 1.76s | 1.58s–2.15s | 0.15s | 0.24s | 13.15% | 16 | 45 |
| React + jsdom / none | baseline: 1.0.0-beta.2 | passed | 6 | 11.31s | 9.34s–12.05s | 0.70s | 1.09s | 9.91% | 30 | 54 |
| React + jsdom / none | candidate: 1.0.0-rc.0 | passed | 6 | 11.46s | 9.73s–13.59s | 1.54s | 1.57s | 13.68% | 30 | 54 |
| React + jsdom / v8 | baseline: 1.0.0-beta.2 | passed | 6 | 12.98s | 11.18s–14.69s | 1.11s | 1.37s | 10.50% | 30 | 54 |
| React + jsdom / v8 | candidate: 1.0.0-rc.0 | passed | 6 | 15.22s | 13.28s–17.47s | 0.52s | 1.37s | 9.03% | 30 | 54 |
| React + jsdom / istanbul | baseline: 1.0.0-beta.2 | passed | 6 | 12.18s | 11.66s–13.68s | 0.40s | 0.75s | 6.12% | 30 | 54 |
| React + jsdom / istanbul | candidate: 1.0.0-rc.0 | passed | 6 | 12.02s | 8.99s–12.61s | 0.41s | 1.35s | 11.57% | 30 | 54 |
| barrel graph · medium / none | baseline: 1.0.0-beta.2 | passed | 6 | 1.06s | 1.01s–1.28s | 0.03s | 0.10s | 9.17% | 20 | 40 |
| barrel graph · medium / none | candidate: 1.0.0-rc.0 | passed | 6 | 1.12s | 1.03s–1.19s | 0.05s | 0.07s | 5.93% | 20 | 40 |
| barrel graph · medium / v8 | baseline: 1.0.0-beta.2 | passed | 6 | 1.59s | 1.49s–1.88s | 0.08s | 0.14s | 8.70% | 20 | 40 |
| barrel graph · medium / v8 | candidate: 1.0.0-rc.0 | passed | 6 | 1.64s | 1.48s–2.37s | 0.12s | 0.32s | 18.39% | 20 | 40 |
| barrel graph · medium / istanbul | baseline: 1.0.0-beta.2 | passed | 6 | 1.26s | 1.10s–1.48s | 0.13s | 0.15s | 11.46% | 20 | 40 |
| barrel graph · medium / istanbul | candidate: 1.0.0-rc.0 | passed | 6 | 1.35s | 1.27s–1.55s | 0.08s | 0.13s | 9.58% | 20 | 40 |
| barrel graph · large / none | baseline: 1.0.0-beta.2 | passed | 6 | 1.02s | 1.00s–1.35s | 0.02s | 0.14s | 12.52% | 20 | 40 |
| barrel graph · large / none | candidate: 1.0.0-rc.0 | passed | 6 | 1.03s | 1.00s–1.14s | 0.03s | 0.07s | 6.21% | 20 | 40 |
| barrel graph · large / v8 | baseline: 1.0.0-beta.2 | passed | 6 | 1.67s | 1.43s–1.85s | 0.13s | 0.17s | 10.11% | 20 | 40 |
| barrel graph · large / v8 | candidate: 1.0.0-rc.0 | passed | 6 | 1.59s | 1.44s–1.93s | 0.09s | 0.18s | 10.84% | 20 | 40 |
| barrel graph · large / istanbul | baseline: 1.0.0-beta.2 | passed | 6 | 1.34s | 1.16s–1.51s | 0.10s | 0.13s | 9.69% | 20 | 40 |
| barrel graph · large / istanbul | candidate: 1.0.0-rc.0 | passed | 6 | 1.25s | 1.13s–1.51s | 0.06s | 0.13s | 10.32% | 20 | 40 |

## Memory

Peak process-tree physical footprint in MiB (macOS `phys_footprint`, summed every ~50 ms).

| Case | Column | Status | n | Median MiB | Min–max MiB | CV |
| --- | --- | --- | --- | --- | --- | --- |
| Node module graph / none | baseline: 1.0.0-beta.2 | passed | 6 | 153.61 | 150.21–157.58 | 1.82% |
| Node module graph / none | candidate: 1.0.0-rc.0 | passed | 6 | 154.92 | 154.16–156.58 | 0.53% |
| Node module graph / v8 | baseline: 1.0.0-beta.2 | passed | 6 | 216.08 | 202.74–230.70 | 5.19% |
| Node module graph / v8 | candidate: 1.0.0-rc.0 | passed | 6 | 190.11 | 179.59–203.58 | 4.76% |
| Node module graph / istanbul | baseline: 1.0.0-beta.2 | passed | 6 | 199.61 | 193.16–205.46 | 2.05% |
| Node module graph / istanbul | candidate: 1.0.0-rc.0 | passed | 6 | 202.06 | 201.40–204.67 | 0.63% |
| Node dependencies and service logic / none | baseline: 1.0.0-beta.2 | passed | 6 | 161.62 | 158.15–163.37 | 1.39% |
| Node dependencies and service logic / none | candidate: 1.0.0-rc.0 | passed | 6 | 160.14 | 155.59–168.33 | 2.65% |
| Node dependencies and service logic / v8 | baseline: 1.0.0-beta.2 | passed | 6 | 174.02 | 169.61–177.34 | 1.63% |
| Node dependencies and service logic / v8 | candidate: 1.0.0-rc.0 | passed | 6 | 175.24 | 169.51–180.70 | 2.48% |
| Node dependencies and service logic / istanbul | baseline: 1.0.0-beta.2 | passed | 6 | 186.47 | 182.45–198.98 | 3.86% |
| Node dependencies and service logic / istanbul | candidate: 1.0.0-rc.0 | passed | 6 | 189.55 | 183.34–193.29 | 2.03% |
| React + jsdom / none | baseline: 1.0.0-beta.2 | passed | 6 | 424.70 | 408.51–445.57 | 3.60% |
| React + jsdom / none | candidate: 1.0.0-rc.0 | passed | 6 | 409.16 | 398.97–419.18 | 2.04% |
| React + jsdom / v8 | baseline: 1.0.0-beta.2 | passed | 6 | 421.76 | 413.23–428.85 | 1.36% |
| React + jsdom / v8 | candidate: 1.0.0-rc.0 | passed | 6 | 416.95 | 410.98–427.47 | 1.52% |
| React + jsdom / istanbul | baseline: 1.0.0-beta.2 | passed | 6 | 437.76 | 430.45–446.92 | 1.37% |
| React + jsdom / istanbul | candidate: 1.0.0-rc.0 | passed | 6 | 434.52 | 423.30–444.39 | 1.95% |
| barrel graph · medium / none | baseline: 1.0.0-beta.2 | passed | 6 | 130.79 | 128.38–133.05 | 1.48% |
| barrel graph · medium / none | candidate: 1.0.0-rc.0 | passed | 6 | 134.35 | 127.25–137.74 | 2.68% |
| barrel graph · medium / v8 | baseline: 1.0.0-beta.2 | passed | 6 | 150.42 | 148.79–153.68 | 1.31% |
| barrel graph · medium / v8 | candidate: 1.0.0-rc.0 | passed | 6 | 147.65 | 145.46–154.13 | 2.18% |
| barrel graph · medium / istanbul | baseline: 1.0.0-beta.2 | passed | 6 | 163.84 | 159.92–166.97 | 1.58% |
| barrel graph · medium / istanbul | candidate: 1.0.0-rc.0 | passed | 6 | 166.90 | 163.00–170.19 | 2.02% |
| barrel graph · large / none | baseline: 1.0.0-beta.2 | passed | 6 | 144.24 | 142.16–145.18 | 0.87% |
| barrel graph · large / none | candidate: 1.0.0-rc.0 | passed | 6 | 143.58 | 137.72–147.35 | 2.76% |
| barrel graph · large / v8 | baseline: 1.0.0-beta.2 | passed | 6 | 156.02 | 152.65–158.38 | 1.26% |
| barrel graph · large / v8 | candidate: 1.0.0-rc.0 | passed | 6 | 157.78 | 155.24–160.98 | 1.21% |
| barrel graph · large / istanbul | baseline: 1.0.0-beta.2 | passed | 6 | 179.14 | 173.61–183.00 | 1.82% |
| barrel graph · large / istanbul | candidate: 1.0.0-rc.0 | passed | 6 | 179.50 | 174.75–182.99 | 1.89% |

## Inputs and provenance

- `reports/data/ci-version-coverage-merged-2026-12-14T07-32-20-759Z-baseline-coverage.json`: 2026-12-14T07:10:04.964Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 088d4d2fadb0d86c7a45b962a869f89359e6412664c119791d721fd239523ea3. Source: npm / 1.0.0-beta.2; fingerprint: aa8e9947810160e9fc96912bf8ad0af7646f8bd591193a2baef7fc83bc642340.
- `reports/data/ci-version-coverage-merged-2026-12-14T07-32-20-759Z-candidate-coverage.json`: 2026-12-14T07:10:05.885Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 38f0cf00a8fde30839b8a3eb480f5c80cabafb40c71c0a2c6f1f273485373953. Source: npm / 1.0.0-rc.0; fingerprint: bdf91707af9dd9e6197966933abd310a11364697013dd079fec8b762574d0e95.

Published inputs retain every sample, warmup, test count, timestamp and compatibility fingerprint. Full logs, commands and source snapshots are stored separately; meta.publication.sourceSha256 identifies the original result JSON.
Versions are measured in paired case/round order, alternating the first side each round and fixture. No benchmark processes overlap. Workload dependencies, fixtures, configurations, harness and host compatibility are checked before calculating changes.
