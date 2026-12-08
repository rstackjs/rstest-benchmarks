# coverage: 1.0.0-beta.1 vs 1.0.0-beta.2

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/47762317300), commit `c24ffebf53c45a55a267814d077dd4fb92549578`, attempt 1.

Sources: baseline: **1.0.0-beta.1** (npm); candidate: **1.0.0-beta.2** (npm). Measured 2026-12-07 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

1 warmup(s) and **6 timed runs per supported case**; medians are reported. 15 selected cases. Every candidate percentage is relative to the baseline; negative means less elapsed time.

Sources run sequentially in rotating case/round order. For cases supported by all sources, each source occupies every order position equally often. Node compile cache is disabled. Rstest build and sequencing caches are cleared before each fixture's warmups and retained during measurement. Workload dependency graphs match. Background load and OS page cache are not controlled.

Generated from raw samples. Change = (candidate / baseline − 1) × 100%; negative means faster. The first value column is the baseline. Values display two decimal places; changes use unrounded medians. All repetitions are retained; combined batches use the median of pooled samples, not the median of batch medians.

🏆 marks the lowest comparable median in each row. Percentages show change from the baseline.

### Elapsed time (s)

| Case | baseline: 1.0.0-beta.1 | candidate: 1.0.0-beta.2 |
| --- | --- | --- |
| Node module graph / none | 2.54s | **🏆 2.51s** (-1.33%) |
| Node module graph / v8 | **🏆 3.49s** | 3.85s (+10.47%) |
| Node module graph / istanbul | 3.16s | **🏆 3.08s** (-2.47%) |
| Node dependencies and service logic / none | **🏆 1.62s** | 1.72s (+5.99%) |
| Node dependencies and service logic / v8 | **🏆 2.09s** | 2.36s (+13.02%) |
| Node dependencies and service logic / istanbul | 2.04s | **🏆 1.78s** (-12.68%) |
| React + jsdom / none | **🏆 9.66s** | 9.69s (+0.36%) |
| React + jsdom / v8 | **🏆 12.13s** | 13.06s (+7.61%) |
| React + jsdom / istanbul | 9.61s | **🏆 9.38s** (-2.34%) |
| barrel graph · medium / none | **🏆 1.72s** | 2.01s (+16.99%) |
| barrel graph · medium / v8 | **🏆 2.64s** | 2.66s (+0.78%) |
| barrel graph · medium / istanbul | **🏆 1.90s** | 1.96s (+2.88%) |
| barrel graph · large / none | 1.43s | **🏆 1.40s** (-2.71%) |
| barrel graph · large / v8 | **🏆 1.86s** | 2.06s (+10.68%) |
| barrel graph · large / istanbul | **🏆 1.51s** | 1.61s (+6.40%) |

### Memory comparison (MiB, peak process-tree footprint)

| Case | baseline: 1.0.0-beta.1 | candidate: 1.0.0-beta.2 |
| --- | --- | --- |
| Node module graph / none | 153.61 | **🏆 151.64** (-1.28%) |
| Node module graph / v8 | 222.65 | **🏆 205.54** (-7.69%) |
| Node module graph / istanbul | 224.04 | **🏆 198.73** (-11.30%) |
| Node dependencies and service logic / none | 164.97 | **🏆 158.70** (-3.80%) |
| Node dependencies and service logic / v8 | **🏆 175.03** | 176.27 (+0.71%) |
| Node dependencies and service logic / istanbul | 196.95 | **🏆 190.18** (-3.44%) |
| React + jsdom / none | 431.26 | **🏆 424.39** (-1.59%) |
| React + jsdom / v8 | **🏆 415.63** | 421.46 (+1.40%) |
| React + jsdom / istanbul | **🏆 446.58** | 454.87 (+1.86%) |
| barrel graph · medium / none | 137.08 | **🏆 133.09** (-2.91%) |
| barrel graph · medium / v8 | 147.91 | **🏆 146.75** (-0.79%) |
| barrel graph · medium / istanbul | 170.26 | **🏆 166.63** (-2.13%) |
| barrel graph · large / none | **🏆 143.83** | 145.73 (+1.32%) |
| barrel graph · large / v8 | **🏆 153.83** | 158.45 (+3.00%) |
| barrel graph · large / istanbul | **🏆 173.62** | 176.11 (+1.44%) |

## Variability

MAD is unscaled. CV uses sample standard deviation (n − 1). Evaluate CV together with absolute SD and range before deciding whether a fluctuation warrants a rerun. Small sample counts do not establish a regression. Failed or incomplete batches never receive a speedup percentage.

| Case | Column | Status | n | Median | Min–max | MAD | SD | CV | Files | Tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Node module graph / none | baseline: 1.0.0-beta.1 | passed | 6 | 2.54s | 2.21s–2.83s | 0.02s | 0.20s | 7.80% | 40 | 122 |
| Node module graph / none | candidate: 1.0.0-beta.2 | passed | 6 | 2.51s | 2.19s–2.87s | 0.11s | 0.23s | 8.97% | 40 | 122 |
| Node module graph / v8 | baseline: 1.0.0-beta.1 | passed | 6 | 3.49s | 3.06s–4.30s | 0.18s | 0.42s | 11.78% | 40 | 122 |
| Node module graph / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 3.85s | 3.44s–5.01s | 0.33s | 0.60s | 15.15% | 40 | 122 |
| Node module graph / istanbul | baseline: 1.0.0-beta.1 | passed | 6 | 3.16s | 2.79s–3.92s | 0.10s | 0.38s | 11.93% | 40 | 122 |
| Node module graph / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 3.08s | 2.50s–3.48s | 0.26s | 0.36s | 12.05% | 40 | 122 |
| Node dependencies and service logic / none | baseline: 1.0.0-beta.1 | passed | 6 | 1.62s | 1.34s–2.15s | 0.16s | 0.29s | 17.48% | 16 | 45 |
| Node dependencies and service logic / none | candidate: 1.0.0-beta.2 | passed | 6 | 1.72s | 1.43s–2.01s | 0.16s | 0.22s | 12.76% | 16 | 45 |
| Node dependencies and service logic / v8 | baseline: 1.0.0-beta.1 | passed | 6 | 2.09s | 2.01s–3.28s | 0.06s | 0.50s | 21.25% | 16 | 45 |
| Node dependencies and service logic / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 2.36s | 2.06s–3.43s | 0.26s | 0.53s | 20.75% | 16 | 45 |
| Node dependencies and service logic / istanbul | baseline: 1.0.0-beta.1 | passed | 6 | 2.04s | 1.65s–2.70s | 0.33s | 0.42s | 19.75% | 16 | 45 |
| Node dependencies and service logic / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 1.78s | 1.42s–3.13s | 0.35s | 0.65s | 33.02% | 16 | 45 |
| React + jsdom / none | baseline: 1.0.0-beta.1 | passed | 6 | 9.66s | 8.00s–10.56s | 0.69s | 1.02s | 10.90% | 30 | 54 |
| React + jsdom / none | candidate: 1.0.0-beta.2 | passed | 6 | 9.69s | 7.50s–10.56s | 0.54s | 1.21s | 13.13% | 30 | 54 |
| React + jsdom / v8 | baseline: 1.0.0-beta.1 | passed | 6 | 12.13s | 10.27s–14.26s | 1.34s | 1.57s | 12.84% | 30 | 54 |
| React + jsdom / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 13.06s | 10.63s–15.67s | 0.90s | 1.73s | 13.48% | 30 | 54 |
| React + jsdom / istanbul | baseline: 1.0.0-beta.1 | passed | 6 | 9.61s | 8.85s–10.64s | 0.60s | 0.72s | 7.39% | 30 | 54 |
| React + jsdom / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 9.38s | 8.23s–12.44s | 0.47s | 1.43s | 14.66% | 30 | 54 |
| barrel graph · medium / none | baseline: 1.0.0-beta.1 | passed | 6 | 1.72s | 1.34s–2.22s | 0.24s | 0.34s | 19.02% | 20 | 40 |
| barrel graph · medium / none | candidate: 1.0.0-beta.2 | passed | 6 | 2.01s | 1.53s–2.26s | 0.18s | 0.28s | 14.32% | 20 | 40 |
| barrel graph · medium / v8 | baseline: 1.0.0-beta.1 | passed | 6 | 2.64s | 1.82s–2.75s | 0.09s | 0.36s | 14.73% | 20 | 40 |
| barrel graph · medium / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 2.66s | 2.05s–3.42s | 0.42s | 0.52s | 19.44% | 20 | 40 |
| barrel graph · medium / istanbul | baseline: 1.0.0-beta.1 | passed | 6 | 1.90s | 1.30s–2.77s | 0.43s | 0.55s | 28.16% | 20 | 40 |
| barrel graph · medium / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 1.96s | 1.27s–2.40s | 0.16s | 0.39s | 20.00% | 20 | 40 |
| barrel graph · large / none | baseline: 1.0.0-beta.1 | passed | 6 | 1.43s | 1.22s–2.23s | 0.11s | 0.37s | 24.52% | 20 | 40 |
| barrel graph · large / none | candidate: 1.0.0-beta.2 | passed | 6 | 1.40s | 1.16s–1.73s | 0.08s | 0.19s | 13.16% | 20 | 40 |
| barrel graph · large / v8 | baseline: 1.0.0-beta.1 | passed | 6 | 1.86s | 1.83s–2.13s | 0.03s | 0.12s | 6.27% | 20 | 40 |
| barrel graph · large / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 2.06s | 1.92s–2.38s | 0.08s | 0.18s | 8.63% | 20 | 40 |
| barrel graph · large / istanbul | baseline: 1.0.0-beta.1 | passed | 6 | 1.51s | 1.29s–1.59s | 0.06s | 0.11s | 7.37% | 20 | 40 |
| barrel graph · large / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 1.61s | 1.29s–2.11s | 0.20s | 0.31s | 18.92% | 20 | 40 |

## Memory

Peak process-tree physical footprint in MiB (macOS `phys_footprint`, summed every ~50 ms).

| Case | Column | Status | n | Median MiB | Min–max MiB | CV |
| --- | --- | --- | --- | --- | --- | --- |
| Node module graph / none | baseline: 1.0.0-beta.1 | passed | 6 | 153.61 | 151.19–156.07 | 1.20% |
| Node module graph / none | candidate: 1.0.0-beta.2 | passed | 6 | 151.64 | 147.00–157.27 | 2.63% |
| Node module graph / v8 | baseline: 1.0.0-beta.1 | passed | 6 | 222.65 | 217.51–224.81 | 1.43% |
| Node module graph / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 205.54 | 203.04–228.19 | 4.60% |
| Node module graph / istanbul | baseline: 1.0.0-beta.1 | passed | 6 | 224.04 | 217.36–226.92 | 1.48% |
| Node module graph / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 198.73 | 194.24–203.45 | 1.73% |
| Node dependencies and service logic / none | baseline: 1.0.0-beta.1 | passed | 6 | 164.97 | 155.01–169.25 | 3.31% |
| Node dependencies and service logic / none | candidate: 1.0.0-beta.2 | passed | 6 | 158.70 | 150.56–165.36 | 3.17% |
| Node dependencies and service logic / v8 | baseline: 1.0.0-beta.1 | passed | 6 | 175.03 | 167.62–181.35 | 2.90% |
| Node dependencies and service logic / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 176.27 | 172.23–185.57 | 3.16% |
| Node dependencies and service logic / istanbul | baseline: 1.0.0-beta.1 | passed | 6 | 196.95 | 191.46–202.50 | 2.32% |
| Node dependencies and service logic / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 190.18 | 186.46–200.05 | 2.67% |
| React + jsdom / none | baseline: 1.0.0-beta.1 | passed | 6 | 431.26 | 418.19–444.99 | 2.33% |
| React + jsdom / none | candidate: 1.0.0-beta.2 | passed | 6 | 424.39 | 410.79–458.20 | 4.21% |
| React + jsdom / v8 | baseline: 1.0.0-beta.1 | passed | 6 | 415.63 | 397.67–434.08 | 3.06% |
| React + jsdom / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 421.46 | 409.34–432.50 | 2.11% |
| React + jsdom / istanbul | baseline: 1.0.0-beta.1 | passed | 6 | 446.58 | 436.93–454.87 | 1.44% |
| React + jsdom / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 454.87 | 434.98–463.40 | 2.26% |
| barrel graph · medium / none | baseline: 1.0.0-beta.1 | passed | 6 | 137.08 | 129.27–138.69 | 2.58% |
| barrel graph · medium / none | candidate: 1.0.0-beta.2 | passed | 6 | 133.09 | 129.66–134.31 | 1.31% |
| barrel graph · medium / v8 | baseline: 1.0.0-beta.1 | passed | 6 | 147.91 | 144.80–149.82 | 1.36% |
| barrel graph · medium / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 146.75 | 145.97–151.59 | 1.54% |
| barrel graph · medium / istanbul | baseline: 1.0.0-beta.1 | passed | 6 | 170.26 | 167.11–171.19 | 0.87% |
| barrel graph · medium / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 166.63 | 162.89–168.25 | 1.35% |
| barrel graph · large / none | baseline: 1.0.0-beta.1 | passed | 6 | 143.83 | 140.84–146.77 | 1.60% |
| barrel graph · large / none | candidate: 1.0.0-beta.2 | passed | 6 | 145.73 | 142.66–148.61 | 1.43% |
| barrel graph · large / v8 | baseline: 1.0.0-beta.1 | passed | 6 | 153.83 | 152.38–157.44 | 1.40% |
| barrel graph · large / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 158.45 | 152.40–160.54 | 1.81% |
| barrel graph · large / istanbul | baseline: 1.0.0-beta.1 | passed | 6 | 173.62 | 170.99–178.57 | 1.54% |
| barrel graph · large / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 176.11 | 171.46–180.22 | 1.76% |

## Inputs and provenance

- `reports/data/ci-version-coverage-merged-2026-12-07T06-30-31-363Z-baseline-coverage.json`: 2026-12-07T06:16:20.594Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 762a8d5e2b8c644cc4db9ca94ce863d4988c575c7e9ec92f430c47a7ffd5261f. Source: npm / 1.0.0-beta.1; fingerprint: 6c8a5570844a831c12d348525d36e692ca85b2ac0922f6cddc08d8d8f5b528aa.
- `reports/data/ci-version-coverage-merged-2026-12-07T06-30-31-363Z-candidate-coverage.json`: 2026-12-07T06:16:21.055Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: b4fac88db17f83ad070665cac7d3e54a428d5b795d43dba7dc0a674f06d85e2d. Source: npm / 1.0.0-beta.2; fingerprint: aa8e9947810160e9fc96912bf8ad0af7646f8bd591193a2baef7fc83bc642340.

Published inputs retain every sample, warmup, test count, timestamp and compatibility fingerprint. Full logs, commands and source snapshots are stored separately; meta.publication.sourceSha256 identifies the original result JSON.
Versions are measured in paired case/round order, alternating the first side each round and fixture. No benchmark processes overlap. Workload dependencies, fixtures, configurations, harness and host compatibility are checked before calculating changes.
