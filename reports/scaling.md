# scaling: 1.0.0-beta.1 vs 1.0.0-beta.2

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/48008972824), commit `49b8fb63eff9a03e78ab8661aa7115f3a9a285ab`, attempt 1.

Sources: baseline: **1.0.0-beta.1** (npm); candidate: **1.0.0-beta.2** (npm). Measured 2026-12-08 (UTC); Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64, Node v26.13.0.

1 warmup(s) and **6 timed runs per supported case**; medians are reported. 6 selected cases. Every candidate percentage is relative to the baseline; negative means less elapsed time.

Sources run sequentially in rotating case/round order. For cases supported by all sources, each source occupies every order position equally often. Node compile cache is disabled. Rstest build and sequencing caches are cleared before each fixture's warmups and retained during measurement. Workload dependency graphs match. Background load and OS page cache are not controlled.

Generated from raw samples. Change = (candidate / baseline − 1) × 100%; negative means faster. The first value column is the baseline. Values display two decimal places; changes use unrounded medians. All repetitions are retained; combined batches use the median of pooled samples, not the median of batch medians.

🏆 marks the lowest comparable median in each row. Percentages show change from the baseline.

### Elapsed time (s)

| Case | baseline: 1.0.0-beta.1 | candidate: 1.0.0-beta.2 |
| --- | --- | --- |
| files scaling · small | **🏆 0.84s** | 0.91s (+8.47%) |
| files scaling · medium | 2.44s | **🏆 2.37s** (-2.97%) |
| files scaling · large | **🏆 6.25s** | 6.62s (+5.82%) |
| graph scaling · small | **🏆 1.73s** | 1.74s (+0.77%) |
| graph scaling · medium | **🏆 1.81s** | 1.85s (+1.79%) |
| graph scaling · large | **🏆 2.17s** | 2.18s (+0.22%) |

### Memory comparison (MiB, peak process-tree footprint)

| Case | baseline: 1.0.0-beta.1 | candidate: 1.0.0-beta.2 |
| --- | --- | --- |
| files scaling · small | 140.68 | **🏆 133.40** (-5.18%) |
| files scaling · medium | **🏆 145.75** | 146.15 (+0.27%) |
| files scaling · large | **🏆 165.36** | 166.00 (+0.39%) |
| graph scaling · small | **🏆 137.57** | 137.82 (+0.18%) |
| graph scaling · medium | 148.22 | **🏆 147.45** (-0.52%) |
| graph scaling · large | **🏆 191.32** | 194.63 (+1.73%) |

## Variability

MAD is unscaled. CV uses sample standard deviation (n − 1). Evaluate CV together with absolute SD and range before deciding whether a fluctuation warrants a rerun. Small sample counts do not establish a regression. Failed or incomplete batches never receive a speedup percentage.

| Case | Column | Status | n | Median | Min–max | MAD | SD | CV | Files | Tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| files scaling · small | baseline: 1.0.0-beta.1 | passed | 6 | 0.84s | 0.75s–1.11s | 0.05s | 0.13s | 14.47% | 10 | 20 |
| files scaling · small | candidate: 1.0.0-beta.2 | passed | 6 | 0.91s | 0.80s–0.97s | 0.05s | 0.07s | 7.31% | 10 | 20 |
| files scaling · medium | baseline: 1.0.0-beta.1 | passed | 6 | 2.44s | 1.90s–2.72s | 0.06s | 0.27s | 11.29% | 40 | 80 |
| files scaling · medium | candidate: 1.0.0-beta.2 | passed | 6 | 2.37s | 1.99s–2.81s | 0.06s | 0.26s | 11.10% | 40 | 80 |
| files scaling · large | baseline: 1.0.0-beta.1 | passed | 6 | 6.25s | 5.39s–6.70s | 0.23s | 0.46s | 7.42% | 120 | 240 |
| files scaling · large | candidate: 1.0.0-beta.2 | passed | 6 | 6.62s | 5.81s–7.47s | 0.19s | 0.54s | 8.10% | 120 | 240 |
| graph scaling · small | baseline: 1.0.0-beta.1 | passed | 6 | 1.73s | 1.69s–1.99s | 0.03s | 0.15s | 8.24% | 40 | 80 |
| graph scaling · small | candidate: 1.0.0-beta.2 | passed | 6 | 1.74s | 1.67s–1.97s | 0.04s | 0.10s | 5.89% | 40 | 80 |
| graph scaling · medium | baseline: 1.0.0-beta.1 | passed | 6 | 1.81s | 1.79s–1.94s | 0.02s | 0.06s | 3.10% | 40 | 80 |
| graph scaling · medium | candidate: 1.0.0-beta.2 | passed | 6 | 1.85s | 1.73s–2.01s | 0.07s | 0.11s | 5.72% | 40 | 80 |
| graph scaling · large | baseline: 1.0.0-beta.1 | passed | 6 | 2.17s | 2.09s–2.25s | 0.02s | 0.05s | 2.48% | 40 | 80 |
| graph scaling · large | candidate: 1.0.0-beta.2 | passed | 6 | 2.18s | 2.07s–2.45s | 0.09s | 0.15s | 6.67% | 40 | 80 |

## Memory

Peak process-tree physical footprint in MiB (macOS `phys_footprint`, summed every ~50 ms).

| Case | Column | Status | n | Median MiB | Min–max MiB | CV |
| --- | --- | --- | --- | --- | --- | --- |
| files scaling · small | baseline: 1.0.0-beta.1 | passed | 6 | 140.68 | 120.25–146.04 | 6.69% |
| files scaling · small | candidate: 1.0.0-beta.2 | passed | 6 | 133.40 | 123.70–140.42 | 4.25% |
| files scaling · medium | baseline: 1.0.0-beta.1 | passed | 6 | 145.75 | 138.75–149.02 | 2.46% |
| files scaling · medium | candidate: 1.0.0-beta.2 | passed | 6 | 146.15 | 143.25–147.38 | 0.99% |
| files scaling · large | baseline: 1.0.0-beta.1 | passed | 6 | 165.36 | 162.73–167.40 | 0.96% |
| files scaling · large | candidate: 1.0.0-beta.2 | passed | 6 | 166.00 | 165.40–168.67 | 0.89% |
| graph scaling · small | baseline: 1.0.0-beta.1 | passed | 6 | 137.57 | 134.30–142.91 | 2.10% |
| graph scaling · small | candidate: 1.0.0-beta.2 | passed | 6 | 137.82 | 135.71–140.44 | 1.22% |
| graph scaling · medium | baseline: 1.0.0-beta.1 | passed | 6 | 148.22 | 143.44–150.63 | 1.85% |
| graph scaling · medium | candidate: 1.0.0-beta.2 | passed | 6 | 147.45 | 141.92–150.96 | 2.09% |
| graph scaling · large | baseline: 1.0.0-beta.1 | passed | 6 | 191.32 | 185.27–196.54 | 2.21% |
| graph scaling · large | candidate: 1.0.0-beta.2 | passed | 6 | 194.63 | 189.32–198.93 | 1.61% |

## Inputs and provenance

- `reports/data/ci-versions-merged-2026-12-08T07-36-36-651Z-baseline-scaling.json`: 2026-12-08T07:16:41.280Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: 762a8d5e2b8c644cc4db9ca94ce863d4988c575c7e9ec92f430c47a7ffd5261f. Source: npm / 1.0.0-beta.1; fingerprint: 6c8a5570844a831c12d348525d36e692ca85b2ac0922f6cddc08d8d8f5b528aa.
- `reports/data/ci-versions-merged-2026-12-08T07-36-36-651Z-candidate-scaling.json`: 2026-12-08T07:16:41.745Z; Node v26.13.0; Apple M1 (Virtual) × 3; logical CPUs: 3; available parallelism: 3; darwin arm64; lockfile SHA-256: b4fac88db17f83ad070665cac7d3e54a428d5b795d43dba7dc0a674f06d85e2d. Source: npm / 1.0.0-beta.2; fingerprint: aa8e9947810160e9fc96912bf8ad0af7646f8bd591193a2baef7fc83bc642340.

Published inputs retain every sample, warmup, test count, timestamp and compatibility fingerprint. Full logs, commands and source snapshots are stored separately; meta.publication.sourceSha256 identifies the original result JSON.
Versions are measured in paired case/round order, alternating the first side each round and fixture. No benchmark processes overlap. Workload dependencies, fixtures, configurations, harness and host compatibility are checked before calculating changes.
