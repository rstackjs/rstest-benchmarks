# coverage: 0.12.6 vs 1.0.0-beta.2

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/47978166492), commit `c24ffebf53c45a55a267814d077dd4fb92549578`, attempt 1.

Sources: baseline: **0.12.6** (npm); candidate: **1.0.0-beta.2** (npm). Measured 2026-12-08 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

1 warmup(s) and **6 timed runs per supported case**; medians are reported. 15 selected cases. Every candidate percentage is relative to the baseline; negative means less elapsed time.

Sources run sequentially in rotating case/round order. For cases supported by all sources, each source occupies every order position equally often. Node compile cache is disabled. Rstest build and sequencing caches are cleared before each fixture's warmups and retained during measurement. Workload dependency graphs match. Background load and OS page cache are not controlled.

Generated from raw samples. Change = (candidate / baseline − 1) × 100%; negative means faster. The first value column is the baseline. Values display two decimal places; changes use unrounded medians. All repetitions are retained; combined batches use the median of pooled samples, not the median of batch medians.

🏆 marks the lowest comparable median in each row. Percentages show change from the baseline.

### Elapsed time (s)

| Case | baseline: 0.12.6 | candidate: 1.0.0-beta.2 |
| --- | --- | --- |
| Node module graph / none | 4.82s | **🏆 3.61s** (-25.06%) |
| Node module graph / v8 | 7.24s | **🏆 6.15s** (-15.01%) |
| Node module graph / istanbul | 5.19s | **🏆 4.61s** (-11.29%) |
| Node dependencies and service logic / none | 2.49s | **🏆 2.05s** (-17.86%) |
| Node dependencies and service logic / v8 | 3.00s | **🏆 2.88s** (-4.07%) |
| Node dependencies and service logic / istanbul | 2.48s | **🏆 2.32s** (-6.15%) |
| React + jsdom / none | 10.63s | **🏆 9.63s** (-9.44%) |
| React + jsdom / v8 | **🏆 10.50s** | 10.51s (+0.14%) |
| React + jsdom / istanbul | **🏆 9.86s** | 9.90s (+0.35%) |
| barrel graph · medium / none | 1.33s | **🏆 1.24s** (-7.00%) |
| barrel graph · medium / v8 | **🏆 1.75s** | 1.79s (+2.15%) |
| barrel graph · medium / istanbul | 1.48s | **🏆 1.36s** (-7.88%) |
| barrel graph · large / none | 1.26s | **🏆 1.15s** (-8.90%) |
| barrel graph · large / v8 | 1.78s | **🏆 1.71s** (-4.27%) |
| barrel graph · large / istanbul | 1.45s | **🏆 1.20s** (-16.74%) |

### Memory comparison (MiB, peak process-tree footprint)

| Case | baseline: 0.12.6 | candidate: 1.0.0-beta.2 |
| --- | --- | --- |
| Node module graph / none | 155.21 | **🏆 152.68** (-1.63%) |
| Node module graph / v8 | 213.54 | **🏆 210.95** (-1.21%) |
| Node module graph / istanbul | 244.12 | **🏆 200.91** (-17.70%) |
| Node dependencies and service logic / none | 166.08 | **🏆 157.85** (-4.96%) |
| Node dependencies and service logic / v8 | 179.15 | **🏆 176.13** (-1.69%) |
| Node dependencies and service logic / istanbul | 194.64 | **🏆 190.64** (-2.05%) |
| React + jsdom / none | 596.85 | **🏆 412.24** (-30.93%) |
| React + jsdom / v8 | 602.03 | **🏆 421.31** (-30.02%) |
| React + jsdom / istanbul | 618.40 | **🏆 441.48** (-28.61%) |
| barrel graph · medium / none | 137.97 | **🏆 131.10** (-4.98%) |
| barrel graph · medium / v8 | **🏆 147.81** | 148.18 (+0.25%) |
| barrel graph · medium / istanbul | 169.80 | **🏆 163.84** (-3.50%) |
| barrel graph · large / none | 144.27 | **🏆 143.32** (-0.66%) |
| barrel graph · large / v8 | **🏆 156.74** | 160.40 (+2.34%) |
| barrel graph · large / istanbul | **🏆 177.89** | 179.02 (+0.64%) |

## Variability

MAD is unscaled. CV uses sample standard deviation (n − 1). Evaluate CV together with absolute SD and range before deciding whether a fluctuation warrants a rerun. Small sample counts do not establish a regression. Failed or incomplete batches never receive a speedup percentage.

| Case | Column | Status | n | Median | Min–max | MAD | SD | CV | Files | Tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Node module graph / none | baseline: 0.12.6 | passed | 6 | 4.82s | 4.33s–5.64s | 0.43s | 0.53s | 10.93% | 40 | 122 |
| Node module graph / none | candidate: 1.0.0-beta.2 | passed | 6 | 3.61s | 3.36s–4.05s | 0.18s | 0.25s | 6.99% | 40 | 122 |
| Node module graph / v8 | baseline: 0.12.6 | passed | 6 | 7.24s | 5.24s–7.88s | 0.46s | 1.04s | 15.26% | 40 | 122 |
| Node module graph / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 6.15s | 5.50s–6.75s | 0.44s | 0.50s | 8.22% | 40 | 122 |
| Node module graph / istanbul | baseline: 0.12.6 | passed | 6 | 5.19s | 4.54s–5.58s | 0.24s | 0.38s | 7.24% | 40 | 122 |
| Node module graph / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 4.61s | 4.00s–5.21s | 0.30s | 0.44s | 9.73% | 40 | 122 |
| Node dependencies and service logic / none | baseline: 0.12.6 | passed | 6 | 2.49s | 1.82s–2.67s | 0.15s | 0.36s | 15.57% | 16 | 45 |
| Node dependencies and service logic / none | candidate: 1.0.0-beta.2 | passed | 6 | 2.05s | 1.87s–3.66s | 0.14s | 0.68s | 29.38% | 16 | 45 |
| Node dependencies and service logic / v8 | baseline: 0.12.6 | passed | 6 | 3.00s | 2.65s–3.33s | 0.16s | 0.25s | 8.44% | 16 | 45 |
| Node dependencies and service logic / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 2.88s | 2.41s–3.16s | 0.14s | 0.26s | 9.10% | 16 | 45 |
| Node dependencies and service logic / istanbul | baseline: 0.12.6 | passed | 6 | 2.48s | 2.21s–3.15s | 0.11s | 0.32s | 12.77% | 16 | 45 |
| Node dependencies and service logic / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 2.32s | 1.74s–2.48s | 0.08s | 0.27s | 12.15% | 16 | 45 |
| React + jsdom / none | baseline: 0.12.6 | passed | 6 | 10.63s | 8.21s–12.87s | 0.96s | 1.62s | 15.10% | 30 | 54 |
| React + jsdom / none | candidate: 1.0.0-beta.2 | passed | 6 | 9.63s | 8.42s–11.81s | 0.60s | 1.21s | 12.59% | 30 | 54 |
| React + jsdom / v8 | baseline: 0.12.6 | passed | 6 | 10.50s | 9.30s–11.67s | 0.89s | 1.00s | 9.45% | 30 | 54 |
| React + jsdom / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 10.51s | 8.66s–11.36s | 0.77s | 1.20s | 11.86% | 30 | 54 |
| React + jsdom / istanbul | baseline: 0.12.6 | passed | 6 | 9.86s | 8.63s–11.72s | 0.39s | 1.02s | 10.16% | 30 | 54 |
| React + jsdom / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 9.90s | 7.34s–11.19s | 1.02s | 1.52s | 15.79% | 30 | 54 |
| barrel graph · medium / none | baseline: 0.12.6 | passed | 6 | 1.33s | 1.29s–1.71s | 0.04s | 0.16s | 11.47% | 20 | 40 |
| barrel graph · medium / none | candidate: 1.0.0-beta.2 | passed | 6 | 1.24s | 1.00s–1.46s | 0.04s | 0.15s | 11.77% | 20 | 40 |
| barrel graph · medium / v8 | baseline: 0.12.6 | passed | 6 | 1.75s | 1.59s–2.07s | 0.06s | 0.16s | 9.07% | 20 | 40 |
| barrel graph · medium / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 1.79s | 1.51s–2.10s | 0.16s | 0.22s | 12.42% | 20 | 40 |
| barrel graph · medium / istanbul | baseline: 0.12.6 | passed | 6 | 1.48s | 1.28s–2.46s | 0.04s | 0.43s | 26.54% | 20 | 40 |
| barrel graph · medium / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 1.36s | 1.20s–1.99s | 0.11s | 0.30s | 20.16% | 20 | 40 |
| barrel graph · large / none | baseline: 0.12.6 | passed | 6 | 1.26s | 1.11s–1.63s | 0.14s | 0.20s | 15.44% | 20 | 40 |
| barrel graph · large / none | candidate: 1.0.0-beta.2 | passed | 6 | 1.15s | 1.06s–1.29s | 0.08s | 0.10s | 8.42% | 20 | 40 |
| barrel graph · large / v8 | baseline: 0.12.6 | passed | 6 | 1.78s | 1.49s–1.99s | 0.09s | 0.17s | 9.81% | 20 | 40 |
| barrel graph · large / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 1.71s | 1.40s–2.23s | 0.11s | 0.28s | 16.02% | 20 | 40 |
| barrel graph · large / istanbul | baseline: 0.12.6 | passed | 6 | 1.45s | 1.20s–1.75s | 0.16s | 0.20s | 14.14% | 20 | 40 |
| barrel graph · large / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 1.20s | 1.16s–1.65s | 0.04s | 0.19s | 14.74% | 20 | 40 |

## Memory

Peak process-tree physical footprint in MiB (macOS `phys_footprint`, summed every ~50 ms).

| Case | Column | Status | n | Median MiB | Min–max MiB | CV |
| --- | --- | --- | --- | --- | --- | --- |
| Node module graph / none | baseline: 0.12.6 | passed | 6 | 155.21 | 151.01–157.49 | 1.44% |
| Node module graph / none | candidate: 1.0.0-beta.2 | passed | 6 | 152.68 | 147.99–156.24 | 1.93% |
| Node module graph / v8 | baseline: 0.12.6 | passed | 6 | 213.54 | 194.91–228.22 | 6.37% |
| Node module graph / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 210.95 | 206.15–229.70 | 4.08% |
| Node module graph / istanbul | baseline: 0.12.6 | passed | 6 | 244.12 | 238.20–249.61 | 1.54% |
| Node module graph / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 200.91 | 196.40–205.34 | 1.51% |
| Node dependencies and service logic / none | baseline: 0.12.6 | passed | 6 | 166.08 | 159.23–169.47 | 2.27% |
| Node dependencies and service logic / none | candidate: 1.0.0-beta.2 | passed | 6 | 157.85 | 153.37–164.97 | 2.79% |
| Node dependencies and service logic / v8 | baseline: 0.12.6 | passed | 6 | 179.15 | 175.66–184.49 | 1.91% |
| Node dependencies and service logic / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 176.13 | 170.95–181.80 | 2.61% |
| Node dependencies and service logic / istanbul | baseline: 0.12.6 | passed | 6 | 194.64 | 187.34–202.46 | 2.85% |
| Node dependencies and service logic / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 190.64 | 186.14–193.93 | 1.70% |
| React + jsdom / none | baseline: 0.12.6 | passed | 6 | 596.85 | 577.24–617.21 | 2.25% |
| React + jsdom / none | candidate: 1.0.0-beta.2 | passed | 6 | 412.24 | 406.55–422.09 | 1.49% |
| React + jsdom / v8 | baseline: 0.12.6 | passed | 6 | 602.03 | 599.28–613.05 | 0.96% |
| React + jsdom / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 421.31 | 413.23–459.25 | 4.06% |
| React + jsdom / istanbul | baseline: 0.12.6 | passed | 6 | 618.40 | 587.43–652.54 | 3.67% |
| React + jsdom / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 441.48 | 431.29–456.09 | 2.11% |
| barrel graph · medium / none | baseline: 0.12.6 | passed | 6 | 137.97 | 135.16–140.49 | 1.31% |
| barrel graph · medium / none | candidate: 1.0.0-beta.2 | passed | 6 | 131.10 | 130.63–133.42 | 0.93% |
| barrel graph · medium / v8 | baseline: 0.12.6 | passed | 6 | 147.81 | 145.77–150.06 | 1.11% |
| barrel graph · medium / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 148.18 | 144.46–152.12 | 2.08% |
| barrel graph · medium / istanbul | baseline: 0.12.6 | passed | 6 | 169.80 | 166.60–171.62 | 1.18% |
| barrel graph · medium / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 163.84 | 160.52–168.44 | 1.56% |
| barrel graph · large / none | baseline: 0.12.6 | passed | 6 | 144.27 | 138.39–146.46 | 2.09% |
| barrel graph · large / none | candidate: 1.0.0-beta.2 | passed | 6 | 143.32 | 141.67–146.02 | 1.06% |
| barrel graph · large / v8 | baseline: 0.12.6 | passed | 6 | 156.74 | 153.30–162.93 | 2.09% |
| barrel graph · large / v8 | candidate: 1.0.0-beta.2 | passed | 6 | 160.40 | 153.83–165.49 | 2.47% |
| barrel graph · large / istanbul | baseline: 0.12.6 | passed | 6 | 177.89 | 176.55–179.35 | 0.58% |
| barrel graph · large / istanbul | candidate: 1.0.0-beta.2 | passed | 6 | 179.02 | 174.25–182.41 | 1.76% |

## Inputs and provenance

- `reports/data/ci-version-coverage-merged-2026-12-08T03-48-18-660Z-baseline-coverage.json`: 2026-12-08T03:29:30.195Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 8722348e06dfa304a3ea169466ead2bed078c32636e30639ec0881a9381bd83f. Source: npm / 0.12.6; fingerprint: 7d901a930ef93f885c74f9d3e8ab22dbdaef06698b4f32a0611c98105e956bde.
- `reports/data/ci-version-coverage-merged-2026-12-08T03-48-18-660Z-candidate-coverage.json`: 2026-12-08T03:29:30.641Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: b4fac88db17f83ad070665cac7d3e54a428d5b795d43dba7dc0a674f06d85e2d. Source: npm / 1.0.0-beta.2; fingerprint: aa8e9947810160e9fc96912bf8ad0af7646f8bd591193a2baef7fc83bc642340.

Published inputs retain every sample, warmup, test count, timestamp and compatibility fingerprint. Full logs, commands and source snapshots are stored separately; meta.publication.sourceSha256 identifies the original result JSON.
Versions are measured in paired case/round order, alternating the first side each round and fixture. No benchmark processes overlap. Workload dependencies, fixtures, configurations, harness and host compatibility are checked before calculating changes.
