# main: 1.0.0-beta.1 vs 1.0.0-beta.2

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/48008972824), commit `49b8fb63eff9a03e78ab8661aa7115f3a9a285ab`, attempt 1.

Sources: baseline: **1.0.0-beta.1** (npm); candidate: **1.0.0-beta.2** (npm). Measured 2026-12-08 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

1 warmup(s) and **6 timed runs per supported case**; medians are reported. 13 selected cases. Every candidate percentage is relative to the baseline; negative means less elapsed time.

Sources run sequentially in rotating case/round order. For cases supported by all sources, each source occupies every order position equally often. Node compile cache is disabled. Rstest build and sequencing caches are cleared before each fixture's warmups and retained during measurement. Workload dependency graphs match. Background load and OS page cache are not controlled.

Generated from raw samples. Change = (candidate / baseline − 1) × 100%; negative means faster. The first value column is the baseline. Values display two decimal places; changes use unrounded medians. All repetitions are retained; combined batches use the median of pooled samples, not the median of batch medians.

🏆 marks the lowest comparable median in each row. Percentages show change from the baseline.

### Elapsed time (s)

| Case | baseline: 1.0.0-beta.1 | candidate: 1.0.0-beta.2 |
| --- | --- | --- |
| Node · 2 files | 0.42s | **🏆 0.40s** (-3.66%) |
| React · 2 files | **🏆 1.83s** | 2.11s (+15.27%) |
| Node startup and utilities | 0.59s | **🏆 0.58s** (-2.66%) |
| Many files | **🏆 20.69s** | 20.91s (+1.02%) |
| Module graph | **🏆 2.74s** | 2.83s (+3.59%) |
| Node dependencies and service logic | 1.88s | **🏆 1.83s** (-2.71%) |
| React + jsdom | **🏆 10.53s** | 11.34s (+7.69%) |
| React + happy-dom | 5.32s | **🏆 5.24s** (-1.48%) |
| React + browser mode | **🏆 5.05s** | 5.88s (+16.56%) |
| Vue + jsdom | **🏆 8.06s** | 8.37s (+3.85%) |
| Vue + happy-dom | **🏆 3.62s** | 3.93s (+8.57%) |
| Vue + browser mode | 4.94s | **🏆 4.89s** (-0.95%) |
| barrel graph · large | 1.29s | **🏆 1.28s** (-0.85%) |

### Memory comparison (MiB, peak process-tree footprint)

| Case | baseline: 1.0.0-beta.1 | candidate: 1.0.0-beta.2 |
| --- | --- | --- |
| Node · 2 files | **🏆 114.25** | 118.55 (+3.77%) |
| React · 2 files | 414.22 | **🏆 401.34** (-3.11%) |
| Node startup and utilities | **🏆 117.01** | 125.56 (+7.31%) |
| Many files | 208.10 | **🏆 208.08** (-0.01%) |
| Module graph | 261.40 | **🏆 259.32** (-0.80%) |
| Node dependencies and service logic | **🏆 159.31** | 159.96 (+0.41%) |
| React + jsdom | 426.80 | **🏆 421.40** (-1.26%) |
| React + happy-dom | 304.92 | **🏆 283.15** (-7.14%) |
| React + browser mode | **🏆 408.38** | 414.73 (+1.56%) |
| Vue + jsdom | **🏆 410.25** | 422.92 (+3.09%) |
| Vue + happy-dom | **🏆 271.47** | 285.63 (+5.22%) |
| Vue + browser mode | **🏆 388.17** | 390.70 (+0.65%) |
| barrel graph · large | 143.34 | **🏆 139.92** (-2.38%) |

## Variability

MAD is unscaled. CV uses sample standard deviation (n − 1). Evaluate CV together with absolute SD and range before deciding whether a fluctuation warrants a rerun. Small sample counts do not establish a regression. Failed or incomplete batches never receive a speedup percentage.

| Case | Column | Status | n | Median | Min–max | MAD | SD | CV | Files | Tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Node · 2 files | baseline: 1.0.0-beta.1 | passed | 6 | 0.42s | 0.39s–0.50s | 0.02s | 0.04s | 9.06% | 2 | 2 |
| Node · 2 files | candidate: 1.0.0-beta.2 | passed | 6 | 0.40s | 0.37s–0.52s | 0.03s | 0.07s | 15.42% | 2 | 2 |
| React · 2 files | baseline: 1.0.0-beta.1 | passed | 6 | 1.83s | 1.58s–2.30s | 0.17s | 0.26s | 13.71% | 2 | 2 |
| React · 2 files | candidate: 1.0.0-beta.2 | passed | 6 | 2.11s | 1.70s–2.30s | 0.15s | 0.23s | 11.49% | 2 | 2 |
| Node startup and utilities | baseline: 1.0.0-beta.1 | passed | 6 | 0.59s | 0.52s–0.66s | 0.02s | 0.05s | 7.87% | 5 | 18 |
| Node startup and utilities | candidate: 1.0.0-beta.2 | passed | 6 | 0.58s | 0.54s–0.70s | 0.03s | 0.06s | 9.79% | 5 | 18 |
| Many files | baseline: 1.0.0-beta.1 | passed | 6 | 20.69s | 17.76s–24.13s | 1.28s | 2.18s | 10.51% | 400 | 800 |
| Many files | candidate: 1.0.0-beta.2 | passed | 6 | 20.91s | 17.34s–25.21s | 3.36s | 3.33s | 15.83% | 400 | 800 |
| Module graph | baseline: 1.0.0-beta.1 | passed | 6 | 2.74s | 2.52s–2.88s | 0.12s | 0.14s | 5.19% | 40 | 80 |
| Module graph | candidate: 1.0.0-beta.2 | passed | 6 | 2.83s | 2.68s–3.00s | 0.12s | 0.14s | 4.90% | 40 | 80 |
| Node dependencies and service logic | baseline: 1.0.0-beta.1 | passed | 6 | 1.88s | 1.70s–2.09s | 0.07s | 0.14s | 7.26% | 16 | 45 |
| Node dependencies and service logic | candidate: 1.0.0-beta.2 | passed | 6 | 1.83s | 1.69s–1.95s | 0.10s | 0.11s | 5.84% | 16 | 45 |
| React + jsdom | baseline: 1.0.0-beta.1 | passed | 6 | 10.53s | 8.87s–12.14s | 0.44s | 1.09s | 10.38% | 30 | 54 |
| React + jsdom | candidate: 1.0.0-beta.2 | passed | 6 | 11.34s | 8.71s–11.53s | 0.17s | 1.13s | 10.45% | 30 | 54 |
| React + happy-dom | baseline: 1.0.0-beta.1 | passed | 6 | 5.32s | 4.04s–5.45s | 0.13s | 0.60s | 12.02% | 30 | 54 |
| React + happy-dom | candidate: 1.0.0-beta.2 | passed | 6 | 5.24s | 4.23s–6.13s | 0.49s | 0.72s | 13.84% | 30 | 54 |
| React + browser mode | baseline: 1.0.0-beta.1 | passed | 6 | 5.05s | 3.84s–7.36s | 0.98s | 1.30s | 24.67% | 30 | 54 |
| React + browser mode | candidate: 1.0.0-beta.2 | passed | 6 | 5.88s | 4.36s–7.49s | 0.77s | 1.16s | 19.90% | 30 | 54 |
| Vue + jsdom | baseline: 1.0.0-beta.1 | passed | 6 | 8.06s | 6.47s–10.28s | 0.94s | 1.38s | 16.46% | 20 | 20 |
| Vue + jsdom | candidate: 1.0.0-beta.2 | passed | 6 | 8.37s | 7.55s–8.98s | 0.53s | 0.58s | 6.90% | 20 | 20 |
| Vue + happy-dom | baseline: 1.0.0-beta.1 | passed | 6 | 3.62s | 3.35s–4.78s | 0.22s | 0.59s | 15.21% | 20 | 20 |
| Vue + happy-dom | candidate: 1.0.0-beta.2 | passed | 6 | 3.93s | 3.52s–5.09s | 0.19s | 0.55s | 13.68% | 20 | 20 |
| Vue + browser mode | baseline: 1.0.0-beta.1 | passed | 6 | 4.94s | 4.36s–5.16s | 0.15s | 0.30s | 6.07% | 20 | 20 |
| Vue + browser mode | candidate: 1.0.0-beta.2 | passed | 6 | 4.89s | 4.46s–5.66s | 0.28s | 0.45s | 9.09% | 20 | 20 |
| barrel graph · large | baseline: 1.0.0-beta.1 | passed | 6 | 1.29s | 1.20s–1.40s | 0.08s | 0.08s | 6.32% | 20 | 40 |
| barrel graph · large | candidate: 1.0.0-beta.2 | passed | 6 | 1.28s | 1.20s–1.33s | 0.02s | 0.05s | 3.68% | 20 | 40 |

## Memory

Peak process-tree physical footprint in MiB (macOS `phys_footprint`, summed every ~50 ms).

| Case | Column | Status | n | Median MiB | Min–max MiB | CV |
| --- | --- | --- | --- | --- | --- | --- |
| Node · 2 files | baseline: 1.0.0-beta.1 | passed | 6 | 114.25 | 109.54–122.73 | 4.38% |
| Node · 2 files | candidate: 1.0.0-beta.2 | passed | 6 | 118.55 | 109.82–123.12 | 3.81% |
| React · 2 files | baseline: 1.0.0-beta.1 | passed | 6 | 414.22 | 387.37–418.78 | 2.83% |
| React · 2 files | candidate: 1.0.0-beta.2 | passed | 6 | 401.34 | 385.85–412.95 | 2.69% |
| Node startup and utilities | baseline: 1.0.0-beta.1 | passed | 6 | 117.01 | 113.83–123.89 | 3.58% |
| Node startup and utilities | candidate: 1.0.0-beta.2 | passed | 6 | 125.56 | 119.83–127.44 | 2.12% |
| Many files | baseline: 1.0.0-beta.1 | passed | 6 | 208.10 | 202.30–218.12 | 2.47% |
| Many files | candidate: 1.0.0-beta.2 | passed | 6 | 208.08 | 203.30–216.93 | 2.23% |
| Module graph | baseline: 1.0.0-beta.1 | passed | 6 | 261.40 | 250.87–275.64 | 3.67% |
| Module graph | candidate: 1.0.0-beta.2 | passed | 6 | 259.32 | 249.51–272.72 | 3.13% |
| Node dependencies and service logic | baseline: 1.0.0-beta.1 | passed | 6 | 159.31 | 153.32–164.78 | 2.64% |
| Node dependencies and service logic | candidate: 1.0.0-beta.2 | passed | 6 | 159.96 | 152.76–169.73 | 4.04% |
| React + jsdom | baseline: 1.0.0-beta.1 | passed | 6 | 426.80 | 418.05–435.87 | 1.84% |
| React + jsdom | candidate: 1.0.0-beta.2 | passed | 6 | 421.40 | 395.83–450.03 | 4.50% |
| React + happy-dom | baseline: 1.0.0-beta.1 | passed | 6 | 304.92 | 287.40–311.99 | 3.53% |
| React + happy-dom | candidate: 1.0.0-beta.2 | passed | 6 | 283.15 | 268.08–317.57 | 5.93% |
| React + browser mode | baseline: 1.0.0-beta.1 | passed | 6 | 408.38 | 404.62–418.07 | 1.15% |
| React + browser mode | candidate: 1.0.0-beta.2 | passed | 6 | 414.73 | 410.26–422.04 | 1.24% |
| Vue + jsdom | baseline: 1.0.0-beta.1 | passed | 6 | 410.25 | 386.15–418.28 | 2.99% |
| Vue + jsdom | candidate: 1.0.0-beta.2 | passed | 6 | 422.92 | 413.28–426.68 | 1.29% |
| Vue + happy-dom | baseline: 1.0.0-beta.1 | passed | 6 | 271.47 | 254.09–289.39 | 4.39% |
| Vue + happy-dom | candidate: 1.0.0-beta.2 | passed | 6 | 285.63 | 279.84–299.86 | 3.02% |
| Vue + browser mode | baseline: 1.0.0-beta.1 | passed | 6 | 388.17 | 385.09–394.64 | 0.87% |
| Vue + browser mode | candidate: 1.0.0-beta.2 | passed | 6 | 390.70 | 376.65–395.17 | 1.64% |
| barrel graph · large | baseline: 1.0.0-beta.1 | passed | 6 | 143.34 | 140.33–146.55 | 1.61% |
| barrel graph · large | candidate: 1.0.0-beta.2 | passed | 6 | 139.92 | 132.42–148.41 | 3.79% |

## Inputs and provenance

- `reports/data/ci-versions-merged-2026-12-08T07-36-36-651Z-baseline-main.json`: 2026-12-08T07:16:25.883Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 762a8d5e2b8c644cc4db9ca94ce863d4988c575c7e9ec92f430c47a7ffd5261f. Source: npm / 1.0.0-beta.1; fingerprint: 6c8a5570844a831c12d348525d36e692ca85b2ac0922f6cddc08d8d8f5b528aa.
- `reports/data/ci-versions-merged-2026-12-08T07-36-36-651Z-candidate-main.json`: 2026-12-08T07:16:26.575Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: b4fac88db17f83ad070665cac7d3e54a428d5b795d43dba7dc0a674f06d85e2d. Source: npm / 1.0.0-beta.2; fingerprint: aa8e9947810160e9fc96912bf8ad0af7646f8bd591193a2baef7fc83bc642340.

Published inputs retain every sample, warmup, test count, timestamp and compatibility fingerprint. Full logs, commands and source snapshots are stored separately; meta.publication.sourceSha256 identifies the original result JSON.
Versions are measured in paired case/round order, alternating the first side each round and fixture. No benchmark processes overlap. Workload dependencies, fixtures, configurations, harness and host compatibility are checked before calculating changes.
