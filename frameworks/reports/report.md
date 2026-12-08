# Frameworks benchmark

Status: **completed**. 2026-12-08T03:22:30.011Z. Node v26.13.0; Apple M1 (Virtual); logical CPUs: 3; available parallelism: 3; darwin arm64.

Rstest source: `1.0.0-beta.2`. Resolved versions are listed below; the dependency lockfile is recorded with the run.

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/47978159909), commit `c24ffebf53c45a55a267814d077dd4fb92549578`, attempt 1; runner GitHub Actions 1000253297, GitHub Actions 1000253306, GitHub Actions 1000253314, GitHub Actions 1000253315, GitHub Actions 1000253294, GitHub Actions 1000253295, GitHub Actions 1000253313, GitHub Actions 1000253296, GitHub Actions 1000253312, image 20261130.0572.1.

Published packages: jest 30.5.2, vitest 5.1.0, vitest-vmForks 5.1.0, rstest 1.0.0-beta.2, rstest-vmForks 1.0.0-beta.2.

5 measured runs per framework/case/cache condition; medians. Each sample is a fresh process. Warm cache: one warmup after clearing caches; cold cache: cleared before every measured run. Node compile cache disabled; OS page cache and background load uncontrolled. Framework defaults, except explicitly named variants.

Memory is the peak of the summed macOS physical footprint (`phys_footprint`) over the benchmarked command's process tree, sampled every ~50 ms and excluding the benchmark driver; the table shows the median across runs in MiB. Elapsed time comes from a timing pass with no sampler running; memory comes from a separate pass that reruns the same command under the sampler with the same cache preparation. Installations and generation are outside timing. All samples retained.

🥇 and 🥈 mark the lowest and second-lowest distinct unrounded medians among complete results in each row; exact ties share the marker. They do not indicate statistical significance.

The repetition count does not evenly divide all framework counts; order rotates, but positions are not exactly balanced in those groups.

Jest transformer: @swc/jest 0.2.39; @swc/core 1.16.21. Shared React 19.2.7; jsdom 26.1.0.

| Workload | Test files | Tests |
| --- | --- | --- |
| backend | 16 | 45 |
| barrel | 20 | 40 |
| many-files | 400 | 800 |
| minimal-node | 2 | 2 |
| minimal-react | 2 | 2 |
| module-graph | 40 | 80 |
| react | 30 | 54 |
| startup | 5 | 18 |

## Unsupported combinations

- jest, vitest-vmForks, rstest-vmForks: No corresponding Chromium browser mode in this adapter. Affected: react (browser).

## Observed test workers

Distinct worker slots that executed test setup in each invocation, read from framework-assigned runtime IDs. Ranges span timed runs and cache conditions. These are observed slots, not configured limits or peak simultaneous workers; recycled processes do not add slots. In-process means tests ran in the Jest runner itself. Browser mode does not use Node test workers. Historical runs without observations show Not recorded.

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| backend | 1–2 | 2 | 2 | 2 | 2 |
| barrel | 1–2 | 2 | 2 | 2 | 2 |
| many-files | 2 | 2 | 2 | 2 | 2 |
| minimal-node | 1–2 | 2 | 2 | 2 | 2 |
| minimal-react | 1–2 | 2 | 2 | 2 | 2 |
| module-graph | 2 | 2 | 2 | 2 | 2 |
| react | 2 | 2 | 2 | 2 | 2 |
| react (browser) | — | Browser mode | — | Browser mode | — |
| startup | 1–2 | 2 | 2 | 2 | 2 |

## Cold framework cache

### Elapsed time

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| backend | 1.64s | 2.83s | 🥈 1.46s | 2.03s | 🥇 1.08s |
| barrel | 7.35s | 10.64s | 8.28s | 🥈 1.06s | 🥇 0.45s |
| many-files | 🥈 4.94s | 28.06s | 7.26s | 17.72s | 🥇 4.02s |
| minimal-node | 0.57s | 🥇 0.47s | 0.61s | 🥈 0.51s | 0.56s |
| minimal-react | 1.02s | 🥇 0.93s | 🥈 0.99s | 1.31s | 1.26s |
| module-graph | 2.88s | 6.22s | 3.57s | 🥈 2.47s | 🥇 1.37s |
| react | 🥇 2.01s | 7.88s | 2.48s | 6.10s | 🥈 2.27s |
| react (browser) | — | 🥇 6.01s | — | 🥈 7.33s | — |
| startup | 0.61s | 0.73s | 0.56s | 🥈 0.54s | 🥇 0.44s |

### Memory (MiB, process-tree footprint peak)

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| backend | 381.05 | 🥈 161.44 | 302.15 | 🥇 153.46 | 315.60 |
| barrel | 1101.65 | 582.99 | 1057.65 | 🥇 137.52 | 🥈 162.31 |
| many-files | 457.32 | 🥇 190.52 | 507.42 | 🥈 206.44 | 447.70 |
| minimal-node | 116.15 | 🥈 111.30 | 128.48 | 🥇 110.51 | 132.22 |
| minimal-react | 🥇 234.91 | 🥈 248.31 | 261.90 | 306.15 | 309.56 |
| module-graph | 579.89 | 🥈 292.01 | 642.25 | 🥇 226.15 | 505.14 |
| react | 518.17 | 🥇 269.10 | 476.92 | 🥈 336.32 | 509.95 |
| react (browser) | — | 🥈 916.86 | — | 🥇 401.76 | — |
| startup | 137.08 | 🥇 114.38 | 140.36 | 🥈 121.16 | 138.46 |

## Warm framework cache

### Elapsed time

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| backend | 🥈 1.18s | 1.89s | 1.34s | 1.80s | 🥇 0.94s |
| barrel | 4.03s | 6.39s | 4.01s | 🥈 0.88s | 🥇 0.42s |
| many-files | 🥈 5.68s | 35.40s | 9.17s | 21.82s | 🥇 5.30s |
| minimal-node | 🥇 0.33s | 🥈 0.40s | 0.58s | 0.42s | 0.42s |
| minimal-react | 🥇 0.69s | 🥈 0.86s | 0.90s | 1.17s | 1.14s |
| module-graph | 🥈 1.77s | 5.07s | 2.41s | 2.51s | 🥇 1.40s |
| react | 🥇 1.85s | 7.67s | 🥈 2.17s | 5.70s | 2.48s |
| react (browser) | — | 🥇 5.56s | — | 🥈 7.46s | — |
| startup | 🥇 0.42s | 0.65s | 0.56s | 0.52s | 🥈 0.50s |

### Memory (MiB, process-tree footprint peak)

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| backend | 226.48 | 🥈 153.66 | 294.02 | 🥇 151.65 | 314.25 |
| barrel | 465.83 | 480.89 | 965.74 | 🥇 134.48 | 🥈 161.09 |
| many-files | 454.05 | 🥇 156.03 | 465.75 | 🥈 204.89 | 441.64 |
| minimal-node | 🥇 47.27 | 🥈 107.61 | 126.76 | 110.01 | 128.74 |
| minimal-react | 🥇 134.25 | 🥈 242.49 | 259.96 | 301.57 | 309.42 |
| module-graph | 537.29 | 🥈 235.78 | 568.11 | 🥇 231.59 | 489.66 |
| react | 517.27 | 🥇 254.58 | 453.71 | 🥈 331.82 | 521.41 |
| react (browser) | — | 🥈 798.15 | — | 🥇 402.18 | — |
| startup | 🥇 61.40 | 🥈 112.29 | 130.48 | 117.22 | 139.12 |

## Rstest phase timings

Medians in seconds from the reporter. Build includes run preparation and compilation; runtime includes worker scheduling, module loading, test execution and worker fixture cleanup. Process wall time also includes CLI startup and final teardown. Each column is an independent median and need not add up exactly.

| Cache / case | Pool | n | Build | Runtime | Process wall time |
| --- | --- | --- | --- | --- | --- |
| cold / backend | Rstest | 5 | 0.23 | 1.61 | 2.03 |
| cold / backend | Rstest vmForks | 5 | 0.18 | 0.76 | 1.08 |
| cold / barrel | Rstest | 5 | 0.21 | 0.66 | 1.06 |
| cold / barrel | Rstest vmForks | 5 | 0.14 | 0.19 | 0.45 |
| cold / many-files | Rstest | 5 | 0.71 | 16.45 | 17.72 |
| cold / many-files | Rstest vmForks | 5 | 0.61 | 3.30 | 4.02 |
| cold / minimal-node | Rstest | 5 | 0.15 | 0.12 | 0.51 |
| cold / minimal-node | Rstest vmForks | 5 | 0.12 | 0.18 | 0.56 |
| cold / minimal-react | Rstest | 5 | 0.69 | 0.43 | 1.31 |
| cold / minimal-react | Rstest vmForks | 5 | 0.61 | 0.45 | 1.26 |
| cold / module-graph | Rstest | 5 | 0.23 | 2.13 | 2.47 |
| cold / module-graph | Rstest vmForks | 5 | 0.25 | 1.00 | 1.37 |
| cold / react | Rstest | 5 | 0.71 | 5.12 | 6.10 |
| cold / react | Rstest vmForks | 5 | 0.65 | 1.44 | 2.27 |
| cold / react (browser) | Rstest | 5 | 0.72 | 5.83 | 7.33 |
| cold / startup | Rstest | 5 | 0.13 | 0.27 | 0.54 |
| cold / startup | Rstest vmForks | 5 | 0.10 | 0.19 | 0.44 |
| warm / backend | Rstest | 5 | 0.21 | 1.48 | 1.80 |
| warm / backend | Rstest vmForks | 5 | 0.17 | 0.64 | 0.94 |
| warm / barrel | Rstest | 5 | 0.11 | 0.64 | 0.88 |
| warm / barrel | Rstest vmForks | 5 | 0.11 | 0.19 | 0.42 |
| warm / many-files | Rstest | 5 | 0.85 | 20.83 | 21.82 |
| warm / many-files | Rstest vmForks | 5 | 0.67 | 4.41 | 5.30 |
| warm / minimal-node | Rstest | 5 | 0.14 | 0.12 | 0.42 |
| warm / minimal-node | Rstest vmForks | 5 | 0.11 | 0.17 | 0.42 |
| warm / minimal-react | Rstest | 5 | 0.57 | 0.39 | 1.17 |
| warm / minimal-react | Rstest vmForks | 5 | 0.55 | 0.43 | 1.14 |
| warm / module-graph | Rstest | 5 | 0.20 | 2.17 | 2.51 |
| warm / module-graph | Rstest vmForks | 5 | 0.24 | 1.03 | 1.40 |
| warm / react | Rstest | 5 | 0.80 | 4.86 | 5.70 |
| warm / react | Rstest vmForks | 5 | 0.92 | 1.43 | 2.48 |
| warm / react (browser) | Rstest | 5 | 0.76 | 6.32 | 7.46 |
| warm / startup | Rstest | 5 | 0.11 | 0.28 | 0.52 |
| warm / startup | Rstest vmForks | 5 | 0.13 | 0.20 | 0.50 |

## Samples and provenance

[Full variability](variability.md). See [result.json](result.json) for all samples, warmups, counts, cache actions, fixture/config hashes, resolved dependencies and coverage file inventories. Local commands, executable paths and log paths are omitted; cache paths are workspace-relative. publication.sourceSha256 identifies the original result. Full logs and source snapshots remain in the original run directory or CI artifact.
