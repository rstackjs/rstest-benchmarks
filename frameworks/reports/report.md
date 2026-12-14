# Frameworks benchmark

Status: **completed**. 2026-12-14T07:00:45.463Z. Node v26.13.0; Apple M1 (Virtual); logical CPUs: 3; available parallelism: 3; darwin arm64.

Source: [GitHub Actions](https://github.com/rstackjs/rstest-benchmarks/actions/runs/49231355588), commit `f1708e2ebd1952b2818b463befe34a7a69fe8bac`, attempt 1; runner GitHub Actions 1000258813, GitHub Actions 1000258839, GitHub Actions 1000258863, GitHub Actions 1000258818, GitHub Actions 1000258814, GitHub Actions 1000258812, GitHub Actions 1000258811, GitHub Actions 1000258840, GitHub Actions 1000258868, image 20261207.0585.1.

Published packages: jest 30.5.2, vitest 5.1.0, vitest-vmForks 5.1.0, rstest 1.0.0-rc.0, rstest-vmForks 1.0.0-rc.0.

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
| backend | 🥈 1.14s | 2.07s | 1.17s | 1.46s | 🥇 1.08s |
| barrel | 10.54s | 16.36s | 12.42s | 🥈 1.57s | 🥇 0.73s |
| many-files | 🥈 5.14s | 24.62s | 6.77s | 16.14s | 🥇 3.53s |
| minimal-node | 0.58s | 0.44s | 0.48s | 🥇 0.34s | 🥈 0.43s |
| minimal-react | 1.37s | 🥈 1.31s | 🥇 1.27s | 1.70s | 1.70s |
| module-graph | 4.60s | 9.85s | 5.89s | 🥈 3.88s | 🥇 2.07s |
| react | 🥈 2.13s | 8.68s | 🥇 2.01s | 5.27s | 2.49s |
| react (browser) | — | 🥇 5.29s | — | 🥈 5.75s | — |
| startup | 0.68s | 0.78s | 0.77s | 🥈 0.66s | 🥇 0.55s |

### Memory (MiB, process-tree footprint peak)

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| backend | 373.72 | 🥈 162.05 | 302.57 | 🥇 153.46 | 309.19 |
| barrel | 1101.96 | 585.09 | 1007.31 | 🥇 136.17 | 🥈 162.39 |
| many-files | 455.50 | 🥇 191.09 | 508.14 | 🥈 208.69 | 546.76 |
| minimal-node | 122.74 | 🥇 108.78 | 131.63 | 🥈 110.76 | 129.36 |
| minimal-react | 🥈 236.59 | 🥇 235.78 | 261.73 | 297.93 | 305.18 |
| module-graph | 563.94 | 🥈 299.12 | 617.11 | 🥇 240.78 | 482.78 |
| react | 518.49 | 🥇 266.20 | 478.27 | 🥈 345.48 | 503.72 |
| react (browser) | — | 🥈 928.49 | — | 🥇 402.62 | — |
| startup | 130.98 | 🥈 114.86 | 135.98 | 🥇 113.59 | 133.82 |

## Warm framework cache

### Elapsed time

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| backend | 1.06s | 1.97s | 🥈 1.02s | 1.77s | 🥇 0.88s |
| barrel | 5.18s | 10.10s | 6.34s | 🥈 1.41s | 🥇 0.57s |
| many-files | 🥈 5.15s | 28.12s | 8.46s | 20.42s | 🥇 4.49s |
| minimal-node | 🥇 0.31s | 0.37s | 0.43s | 🥈 0.32s | 0.39s |
| minimal-react | 🥇 0.75s | 🥈 0.93s | 1.09s | 1.38s | 1.23s |
| module-graph | 🥈 2.99s | 6.73s | 3.74s | 3.65s | 🥇 2.33s |
| react | 🥇 1.72s | 8.11s | 🥈 2.40s | 6.05s | 2.42s |
| react (browser) | — | 🥇 4.15s | — | 🥈 5.80s | — |
| startup | 🥇 0.38s | 0.65s | 0.52s | 0.56s | 🥈 0.42s |

### Memory (MiB, process-tree footprint peak)

| Case | Jest + SWC | Vitest | Vitest vmForks | Rstest | Rstest vmForks |
| --- | ---: | ---: | ---: | ---: | ---: |
| backend | 226.50 | 🥈 159.02 | 292.27 | 🥇 154.15 | 305.87 |
| barrel | 819.03 | 485.91 | 938.31 | 🥇 137.24 | 🥈 162.31 |
| many-files | 451.42 | 🥇 155.65 | 472.33 | 🥈 211.99 | 444.04 |
| minimal-node | 🥇 46.83 | 🥈 105.11 | 125.46 | 108.18 | 128.57 |
| minimal-react | 🥇 134.30 | 🥈 233.30 | 261.35 | 299.57 | 302.90 |
| module-graph | 539.65 | 🥈 244.59 | 555.91 | 🥇 237.54 | 492.53 |
| react | 494.86 | 🥇 247.96 | 456.40 | 🥈 327.89 | 505.06 |
| react (browser) | — | 🥈 805.42 | — | 🥇 400.12 | — |
| startup | 🥇 63.26 | 🥈 110.36 | 133.65 | 122.67 | 133.44 |

## Rstest phase timings

Medians in seconds from the reporter. Build includes run preparation and compilation; runtime includes worker scheduling, module loading, test execution and worker fixture cleanup. Process wall time also includes CLI startup and final teardown. Each column is an independent median and need not add up exactly.

| Cache / case | Pool | n | Build | Runtime | Process wall time |
| --- | --- | --- | --- | --- | --- |
| cold / backend | Rstest | 5 | 0.15 | 1.13 | 1.46 |
| cold / backend | Rstest vmForks | 5 | 0.15 | 0.64 | 1.08 |
| cold / barrel | Rstest | 5 | 0.34 | 0.99 | 1.57 |
| cold / barrel | Rstest vmForks | 5 | 0.21 | 0.30 | 0.73 |
| cold / many-files | Rstest | 5 | 0.58 | 15.49 | 16.14 |
| cold / many-files | Rstest vmForks | 5 | 0.45 | 2.80 | 3.53 |
| cold / minimal-node | Rstest | 5 | 0.11 | 0.08 | 0.34 |
| cold / minimal-node | Rstest vmForks | 5 | 0.13 | 0.17 | 0.43 |
| cold / minimal-react | Rstest | 5 | 0.85 | 0.62 | 1.70 |
| cold / minimal-react | Rstest vmForks | 5 | 0.80 | 0.67 | 1.70 |
| cold / module-graph | Rstest | 5 | 0.48 | 3.13 | 3.88 |
| cold / module-graph | Rstest vmForks | 5 | 0.33 | 1.56 | 2.07 |
| cold / react | Rstest | 5 | 0.59 | 4.65 | 5.27 |
| cold / react | Rstest vmForks | 5 | 0.61 | 1.53 | 2.49 |
| cold / react (browser) | Rstest | 5 | 0.54 | 5.08 | 5.75 |
| cold / startup | Rstest | 5 | 0.19 | 0.29 | 0.66 |
| cold / startup | Rstest vmForks | 5 | 0.15 | 0.20 | 0.55 |
| warm / backend | Rstest | 5 | 0.14 | 1.46 | 1.77 |
| warm / backend | Rstest vmForks | 5 | 0.14 | 0.61 | 0.88 |
| warm / barrel | Rstest | 5 | 0.29 | 0.92 | 1.41 |
| warm / barrel | Rstest vmForks | 5 | 0.15 | 0.24 | 0.57 |
| warm / many-files | Rstest | 5 | 0.58 | 19.84 | 20.42 |
| warm / many-files | Rstest vmForks | 5 | 0.61 | 3.65 | 4.49 |
| warm / minimal-node | Rstest | 5 | 0.10 | 0.09 | 0.32 |
| warm / minimal-node | Rstest vmForks | 5 | 0.11 | 0.14 | 0.39 |
| warm / minimal-react | Rstest | 5 | 0.76 | 0.43 | 1.38 |
| warm / minimal-react | Rstest vmForks | 5 | 0.55 | 0.52 | 1.23 |
| warm / module-graph | Rstest | 5 | 0.63 | 2.77 | 3.65 |
| warm / module-graph | Rstest vmForks | 5 | 0.62 | 1.58 | 2.33 |
| warm / react | Rstest | 5 | 0.60 | 5.11 | 6.05 |
| warm / react | Rstest vmForks | 5 | 0.73 | 1.64 | 2.42 |
| warm / react (browser) | Rstest | 5 | 0.43 | 5.07 | 5.80 |
| warm / startup | Rstest | 5 | 0.11 | 0.26 | 0.56 |
| warm / startup | Rstest vmForks | 5 | 0.11 | 0.19 | 0.42 |

## Samples and provenance

[Full variability](variability.md). See [result.json](result.json) for all samples, warmups, counts, cache actions, fixture/config hashes, resolved dependencies and coverage file inventories. Local commands, executable paths and log paths are omitted; cache paths are workspace-relative. publication.sourceSha256 identifies the original result. Full logs and source snapshots remain in the original run directory or CI artifact.
