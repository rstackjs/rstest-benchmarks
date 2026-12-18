# Frameworks benchmark

Status: **completed**. 2026-12-18T06:10:57.360Z. Node v26.13.0; Apple M1 (Virtual); logical CPUs: 3; available parallelism: 3; darwin arm64.

Rstest source: `1.0.0-rc.1`. Resolved versions are listed below; the dependency lockfile is recorded with the run.

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/50234185076), commit `86dc4354feeeaf6d4f8c09b8095b0d46d4620543`, attempt 1; runner GitHub Actions 1000264638, GitHub Actions 1000264451, GitHub Actions 1000264530, GitHub Actions 1000264619, GitHub Actions 1000264522, GitHub Actions 1000264590, GitHub Actions 1000264632, GitHub Actions 1000264637, GitHub Actions 1000264580, image 20261215.0602.1, 20261207.0585.1.

Published packages: jest 30.5.2, vitest 5.2.0-beta.3, vitest-vmForks 5.2.0-beta.3, rstest 1.0.0-rc.1, rstest-vmForks 1.0.0-rc.1.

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
| barrel | 2 | 2 | 2 | 2 | 2 |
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
| backend | 🥈 1.12s | 2.51s | 1.50s | 1.57s | 🥇 0.82s |
| barrel | 12.15s | 11.39s | 14.91s | 🥈 1.19s | 🥇 0.58s |
| many-files | 🥈 6.94s | 37.47s | 10.78s | 20.85s | 🥇 4.36s |
| minimal-node | 0.58s | 0.50s | 0.56s | 🥈 0.42s | 🥇 0.42s |
| minimal-react | 🥈 0.96s | 0.97s | 🥇 0.85s | 1.09s | 1.02s |
| module-graph | 4.96s | 8.07s | 6.54s | 🥈 3.74s | 🥇 1.93s |
| react | 🥇 2.45s | 9.75s | 2.74s | 7.32s | 🥈 2.63s |
| react (browser) | — | 🥇 4.56s | — | 🥈 5.46s | — |
| startup | 0.55s | 0.63s | 0.63s | 🥇 0.47s | 🥈 0.50s |

### Memory (MiB, process-tree footprint peak)

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| backend | 376.78 | 🥈 182.15 | 326.78 | 🥇 149.24 | 315.44 |
| barrel | 1097.12 | 736.00 | 1094.72 | 🥇 130.03 | 🥈 157.93 |
| many-files | 460.50 | 🥈 215.09 | 500.79 | 🥇 201.20 | 429.19 |
| minimal-node | 🥈 119.23 | 130.79 | 151.78 | 🥇 90.49 | 123.17 |
| minimal-react | 🥇 237.78 | 🥈 258.62 | 274.31 | 305.01 | 311.57 |
| module-graph | 578.32 | 🥈 424.25 | 628.13 | 🥇 230.76 | 464.78 |
| react | 522.31 | 🥇 287.47 | 570.76 | 🥈 378.50 | 507.03 |
| react (browser) | — | 🥈 835.56 | — | 🥇 355.53 | — |
| startup | 134.11 | 135.48 | 159.66 | 🥇 116.69 | 🥈 129.55 |

## Warm framework cache

### Elapsed time

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| backend | 🥈 0.94s | 2.13s | 1.20s | 1.51s | 🥇 0.88s |
| barrel | 4.73s | 7.81s | 6.36s | 🥈 1.33s | 🥇 0.72s |
| many-files | 🥈 5.43s | 35.94s | 8.58s | 22.99s | 🥇 4.85s |
| minimal-node | 🥇 0.26s | 0.36s | 0.45s | 🥈 0.32s | 0.39s |
| minimal-react | 🥇 0.80s | 🥈 0.90s | 1.09s | 1.35s | 1.58s |
| module-graph | 🥈 2.91s | 6.83s | 3.42s | 3.93s | 🥇 2.09s |
| react | 🥇 2.23s | 9.89s | 🥈 2.76s | 7.38s | 3.07s |
| react (browser) | — | 🥇 4.78s | — | 🥈 7.27s | — |
| startup | 🥇 0.38s | 0.64s | 0.64s | 0.54s | 🥈 0.46s |

### Memory (MiB, process-tree footprint peak)

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| backend | 228.35 | 🥈 173.73 | 316.93 | 🥇 149.07 | 310.98 |
| barrel | 832.34 | 508.33 | 962.69 | 🥇 134.17 | 🥈 158.56 |
| many-files | 451.03 | 🥇 174.95 | 473.69 | 🥈 201.47 | 426.16 |
| minimal-node | 🥇 51.00 | 126.34 | 144.75 | 🥈 112.89 | 125.50 |
| minimal-react | 🥇 132.25 | 🥈 256.57 | 270.60 | 305.53 | 314.42 |
| module-graph | 533.48 | 🥈 285.93 | 548.62 | 🥇 233.39 | 433.70 |
| react | 515.19 | 🥇 273.27 | 543.24 | 🥈 324.97 | 521.89 |
| react (browser) | — | 🥈 707.93 | — | 🥇 353.92 | — |
| startup | 🥇 61.49 | 132.53 | 155.35 | 🥈 114.42 | 136.18 |

## Rstest phase timings

Medians in seconds from the reporter. Build includes run preparation and compilation; runtime includes worker scheduling, module loading, test execution and worker fixture cleanup. Process wall time also includes CLI startup and final teardown. Each column is an independent median and need not add up exactly.

| Cache / case | Pool | n | Build | Runtime | Process wall time |
| --- | --- | --- | --- | --- | --- |
| cold / backend | Rstest | 5 | 0.23 | 1.20 | 1.57 |
| cold / backend | Rstest vmForks | 5 | 0.15 | 0.55 | 0.82 |
| cold / barrel | Rstest | 5 | 0.17 | 0.87 | 1.19 |
| cold / barrel | Rstest vmForks | 5 | 0.14 | 0.27 | 0.58 |
| cold / many-files | Rstest | 5 | 0.65 | 20.02 | 20.85 |
| cold / many-files | Rstest vmForks | 5 | 0.44 | 3.79 | 4.36 |
| cold / minimal-node | Rstest | 5 | 0.12 | 0.10 | 0.42 |
| cold / minimal-node | Rstest vmForks | 5 | 0.11 | 0.17 | 0.42 |
| cold / minimal-react | Rstest | 5 | 0.52 | 0.37 | 1.09 |
| cold / minimal-react | Rstest vmForks | 5 | 0.45 | 0.43 | 1.02 |
| cold / module-graph | Rstest | 5 | 0.35 | 3.02 | 3.74 |
| cold / module-graph | Rstest vmForks | 5 | 0.33 | 1.44 | 1.93 |
| cold / react | Rstest | 5 | 0.57 | 6.39 | 7.32 |
| cold / react | Rstest vmForks | 5 | 0.69 | 1.73 | 2.63 |
| cold / react (browser) | Rstest | 5 | 0.93 | 4.23 | 5.46 |
| cold / startup | Rstest | 5 | 0.10 | 0.24 | 0.47 |
| cold / startup | Rstest vmForks | 5 | 0.12 | 0.21 | 0.50 |
| warm / backend | Rstest | 5 | 0.12 | 1.28 | 1.51 |
| warm / backend | Rstest vmForks | 5 | 0.17 | 0.60 | 0.88 |
| warm / barrel | Rstest | 5 | 0.23 | 0.93 | 1.33 |
| warm / barrel | Rstest vmForks | 5 | 0.22 | 0.26 | 0.72 |
| warm / many-files | Rstest | 5 | 0.69 | 22.12 | 22.99 |
| warm / many-files | Rstest vmForks | 5 | 0.79 | 3.96 | 4.85 |
| warm / minimal-node | Rstest | 5 | 0.10 | 0.09 | 0.32 |
| warm / minimal-node | Rstest vmForks | 5 | 0.10 | 0.14 | 0.39 |
| warm / minimal-react | Rstest | 5 | 0.60 | 0.53 | 1.35 |
| warm / minimal-react | Rstest vmForks | 5 | 0.69 | 0.56 | 1.58 |
| warm / module-graph | Rstest | 5 | 0.40 | 3.50 | 3.93 |
| warm / module-graph | Rstest vmForks | 5 | 0.51 | 1.53 | 2.09 |
| warm / react | Rstest | 5 | 0.72 | 6.48 | 7.38 |
| warm / react | Rstest vmForks | 5 | 0.96 | 1.78 | 3.07 |
| warm / react (browser) | Rstest | 5 | 1.26 | 5.43 | 7.27 |
| warm / startup | Rstest | 5 | 0.14 | 0.26 | 0.54 |
| warm / startup | Rstest vmForks | 5 | 0.13 | 0.19 | 0.46 |

## Samples and provenance

[Full variability](variability.md). See [result.json](result.json) for all samples, warmups, counts, cache actions, fixture/config hashes, resolved dependencies and coverage file inventories. Local commands, executable paths and log paths are omitted; cache paths are workspace-relative. publication.sourceSha256 identifies the original result. Full logs and source snapshots remain in the original run directory or CI artifact.
