# Variability

CV is shown with absolute standard deviation and range; CV alone does not establish a meaningful fluctuation or regression.

| Cache / case | Framework | n | Time median | Time min–max | Time SD | Time CV | Memory median (MiB) | Memory CV |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cold / backend | Jest + SWC | 5 | 1.64s | 1.31–1.71s | 0.17s | 10.66% | 381.05 MiB | 2.56% |
| cold / backend | Vitest | 5 | 2.83s | 2.29–4.34s | 0.94s | 29.16% | 161.44 MiB | 1.03% |
| cold / backend | Vitest vmForks | 5 | 1.46s | 1.33–2.68s | 0.56s | 32.14% | 302.15 MiB | 1.10% |
| cold / backend | Rstest | 5 | 2.03s | 1.59–2.92s | 0.50s | 23.64% | 153.46 MiB | 1.89% |
| cold / backend | Rstest vmForks | 5 | 1.08s | 0.95–1.80s | 0.39s | 30.20% | 315.60 MiB | 0.63% |
| cold / barrel | Jest + SWC | 5 | 7.35s | 6.73–7.53s | 0.36s | 5.01% | 1101.65 MiB | 0.64% |
| cold / barrel | Vitest | 5 | 10.64s | 10.43–12.89s | 1.03s | 9.32% | 582.99 MiB | 1.53% |
| cold / barrel | Vitest vmForks | 5 | 8.28s | 7.95–8.88s | 0.35s | 4.17% | 1057.65 MiB | 5.88% |
| cold / barrel | Rstest | 5 | 1.06s | 0.90–1.13s | 0.09s | 9.12% | 137.52 MiB | 1.08% |
| cold / barrel | Rstest vmForks | 5 | 0.45s | 0.40–0.48s | 0.03s | 7.65% | 162.31 MiB | 1.61% |
| cold / many-files | Jest + SWC | 5 | 4.94s | 4.54–6.07s | 0.59s | 11.70% | 457.32 MiB | 0.85% |
| cold / many-files | Vitest | 5 | 28.06s | 26.60–39.61s | 5.90s | 18.57% | 190.52 MiB | 1.03% |
| cold / many-files | Vitest vmForks | 5 | 7.26s | 7.05–9.98s | 1.49s | 18.11% | 507.42 MiB | 3.40% |
| cold / many-files | Rstest | 5 | 17.72s | 16.45–21.71s | 2.06s | 11.35% | 206.44 MiB | 2.26% |
| cold / many-files | Rstest vmForks | 5 | 4.02s | 3.23–4.30s | 0.41s | 10.68% | 447.70 MiB | 11.43% |
| cold / minimal-node | Jest + SWC | 5 | 0.57s | 0.54–1.41s | 0.38s | 47.98% | 116.15 MiB | 3.99% |
| cold / minimal-node | Vitest | 5 | 0.47s | 0.45–0.68s | 0.10s | 19.21% | 111.30 MiB | 1.12% |
| cold / minimal-node | Vitest vmForks | 5 | 0.61s | 0.51–1.13s | 0.25s | 35.80% | 128.48 MiB | 1.53% |
| cold / minimal-node | Rstest | 5 | 0.51s | 0.37–0.88s | 0.21s | 37.99% | 110.51 MiB | 3.50% |
| cold / minimal-node | Rstest vmForks | 5 | 0.56s | 0.38–0.65s | 0.11s | 20.34% | 132.22 MiB | 1.41% |
| cold / minimal-react | Jest + SWC | 5 | 1.02s | 0.92–1.31s | 0.18s | 16.23% | 234.91 MiB | 1.75% |
| cold / minimal-react | Vitest | 5 | 0.93s | 0.79–1.08s | 0.11s | 11.70% | 248.31 MiB | 0.99% |
| cold / minimal-react | Vitest vmForks | 5 | 0.99s | 0.91–1.43s | 0.21s | 20.28% | 261.90 MiB | 3.08% |
| cold / minimal-react | Rstest | 5 | 1.31s | 1.13–2.44s | 0.53s | 35.47% | 306.15 MiB | 1.91% |
| cold / minimal-react | Rstest vmForks | 5 | 1.26s | 1.19–1.59s | 0.16s | 12.29% | 309.56 MiB | 1.99% |
| cold / module-graph | Jest + SWC | 5 | 2.88s | 2.82–3.05s | 0.09s | 2.97% | 579.89 MiB | 4.54% |
| cold / module-graph | Vitest | 5 | 6.22s | 6.20–6.60s | 0.17s | 2.74% | 292.01 MiB | 1.99% |
| cold / module-graph | Vitest vmForks | 5 | 3.57s | 3.40–3.61s | 0.09s | 2.44% | 642.25 MiB | 0.44% |
| cold / module-graph | Rstest | 5 | 2.47s | 2.42–2.54s | 0.05s | 2.04% | 226.15 MiB | 2.06% |
| cold / module-graph | Rstest vmForks | 5 | 1.37s | 1.32–1.75s | 0.18s | 12.24% | 505.14 MiB | 5.09% |
| cold / react | Jest + SWC | 5 | 2.01s | 1.73–2.55s | 0.32s | 15.03% | 518.17 MiB | 1.57% |
| cold / react | Vitest | 5 | 7.88s | 7.33–9.08s | 0.81s | 9.93% | 269.10 MiB | 1.33% |
| cold / react | Vitest vmForks | 5 | 2.48s | 2.08–2.98s | 0.34s | 13.36% | 476.92 MiB | 0.74% |
| cold / react | Rstest | 5 | 6.10s | 5.67–6.72s | 0.42s | 6.85% | 336.32 MiB | 2.43% |
| cold / react | Rstest vmForks | 5 | 2.27s | 2.15–2.44s | 0.11s | 4.65% | 509.95 MiB | 0.72% |
| cold / react (browser) | Vitest | 5 | 6.01s | 5.48–7.36s | 0.77s | 12.45% | 916.86 MiB | 0.99% |
| cold / react (browser) | Rstest | 5 | 7.33s | 5.82–10.68s | 1.90s | 24.22% | 401.76 MiB | 1.32% |
| cold / startup | Jest + SWC | 5 | 0.61s | 0.55–0.92s | 0.16s | 23.14% | 137.08 MiB | 3.26% |
| cold / startup | Vitest | 5 | 0.73s | 0.60–1.14s | 0.22s | 27.11% | 114.38 MiB | 1.13% |
| cold / startup | Vitest vmForks | 5 | 0.56s | 0.50–0.72s | 0.10s | 16.68% | 140.36 MiB | 1.27% |
| cold / startup | Rstest | 5 | 0.54s | 0.51–0.76s | 0.11s | 18.37% | 121.16 MiB | 3.96% |
| cold / startup | Rstest vmForks | 5 | 0.44s | 0.38–0.55s | 0.07s | 16.32% | 138.46 MiB | 1.06% |
| warm / backend | Jest + SWC | 5 | 1.18s | 1.05–1.51s | 0.17s | 13.90% | 226.48 MiB | 1.65% |
| warm / backend | Vitest | 5 | 1.89s | 1.68–2.03s | 0.14s | 7.37% | 153.66 MiB | 1.62% |
| warm / backend | Vitest vmForks | 5 | 1.34s | 1.17–1.62s | 0.18s | 13.47% | 294.02 MiB | 2.04% |
| warm / backend | Rstest | 5 | 1.80s | 1.65–2.05s | 0.16s | 8.59% | 151.65 MiB | 2.66% |
| warm / backend | Rstest vmForks | 5 | 0.94s | 0.80–1.04s | 0.09s | 9.35% | 314.25 MiB | 1.52% |
| warm / barrel | Jest + SWC | 5 | 4.03s | 3.35–4.25s | 0.35s | 8.78% | 465.83 MiB | 34.23% |
| warm / barrel | Vitest | 5 | 6.39s | 5.97–6.59s | 0.27s | 4.24% | 480.89 MiB | 3.14% |
| warm / barrel | Vitest vmForks | 5 | 4.01s | 3.73–4.57s | 0.32s | 8.00% | 965.74 MiB | 0.56% |
| warm / barrel | Rstest | 5 | 0.88s | 0.84–1.12s | 0.11s | 12.46% | 134.48 MiB | 1.02% |
| warm / barrel | Rstest vmForks | 5 | 0.42s | 0.40–0.43s | 0.01s | 3.13% | 161.09 MiB | 1.31% |
| warm / many-files | Jest + SWC | 5 | 5.68s | 4.71–6.27s | 0.66s | 11.92% | 454.05 MiB | 1.06% |
| warm / many-files | Vitest | 5 | 35.40s | 34.60–38.60s | 1.57s | 4.34% | 156.03 MiB | 0.50% |
| warm / many-files | Vitest vmForks | 5 | 9.17s | 7.02–9.97s | 1.11s | 12.46% | 465.75 MiB | 2.40% |
| warm / many-files | Rstest | 5 | 21.82s | 20.79–22.48s | 0.79s | 3.63% | 204.89 MiB | 6.23% |
| warm / many-files | Rstest vmForks | 5 | 5.30s | 4.50–5.68s | 0.46s | 8.83% | 441.64 MiB | 19.31% |
| warm / minimal-node | Jest + SWC | 5 | 0.33s | 0.30–0.50s | 0.09s | 23.60% | 47.27 MiB | 8.64% |
| warm / minimal-node | Vitest | 5 | 0.40s | 0.39–0.53s | 0.06s | 14.08% | 107.61 MiB | 2.54% |
| warm / minimal-node | Vitest vmForks | 5 | 0.58s | 0.48–0.71s | 0.09s | 16.59% | 126.76 MiB | 2.67% |
| warm / minimal-node | Rstest | 5 | 0.42s | 0.36–0.47s | 0.05s | 10.57% | 110.01 MiB | 5.88% |
| warm / minimal-node | Rstest vmForks | 5 | 0.42s | 0.42–0.55s | 0.07s | 14.28% | 128.74 MiB | 1.64% |
| warm / minimal-react | Jest + SWC | 5 | 0.69s | 0.63–0.77s | 0.06s | 8.53% | 134.25 MiB | 4.94% |
| warm / minimal-react | Vitest | 5 | 0.86s | 0.73–1.10s | 0.13s | 15.37% | 242.49 MiB | 1.45% |
| warm / minimal-react | Vitest vmForks | 5 | 0.90s | 0.84–0.98s | 0.06s | 6.28% | 259.96 MiB | 2.09% |
| warm / minimal-react | Rstest | 5 | 1.17s | 1.02–1.20s | 0.08s | 6.95% | 301.57 MiB | 0.61% |
| warm / minimal-react | Rstest vmForks | 5 | 1.14s | 1.10–1.32s | 0.09s | 7.78% | 309.42 MiB | 1.04% |
| warm / module-graph | Jest + SWC | 5 | 1.77s | 1.75–1.97s | 0.09s | 5.18% | 537.29 MiB | 3.71% |
| warm / module-graph | Vitest | 5 | 5.07s | 4.99–5.45s | 0.19s | 3.61% | 235.78 MiB | 1.54% |
| warm / module-graph | Vitest vmForks | 5 | 2.41s | 2.26–2.56s | 0.12s | 4.80% | 568.11 MiB | 2.22% |
| warm / module-graph | Rstest | 5 | 2.51s | 2.37–2.92s | 0.21s | 8.24% | 231.59 MiB | 1.98% |
| warm / module-graph | Rstest vmForks | 5 | 1.40s | 1.36–1.45s | 0.04s | 2.74% | 489.66 MiB | 5.59% |
| warm / react | Jest + SWC | 5 | 1.85s | 1.73–1.88s | 0.06s | 3.48% | 517.27 MiB | 1.89% |
| warm / react | Vitest | 5 | 7.67s | 6.90–8.22s | 0.62s | 8.23% | 254.58 MiB | 1.06% |
| warm / react | Vitest vmForks | 5 | 2.17s | 1.98–2.34s | 0.15s | 6.77% | 453.71 MiB | 0.93% |
| warm / react | Rstest | 5 | 5.70s | 5.65–7.21s | 0.67s | 10.93% | 331.82 MiB | 4.82% |
| warm / react | Rstest vmForks | 5 | 2.48s | 2.10–3.19s | 0.41s | 15.89% | 521.41 MiB | 0.95% |
| warm / react (browser) | Vitest | 5 | 5.56s | 4.81–6.22s | 0.51s | 9.11% | 798.15 MiB | 0.63% |
| warm / react (browser) | Rstest | 5 | 7.46s | 6.91–8.49s | 0.58s | 7.68% | 402.18 MiB | 1.56% |
| warm / startup | Jest + SWC | 5 | 0.42s | 0.35–0.48s | 0.05s | 11.37% | 61.40 MiB | 1.94% |
| warm / startup | Vitest | 5 | 0.65s | 0.57–0.93s | 0.15s | 20.29% | 112.29 MiB | 2.61% |
| warm / startup | Vitest vmForks | 5 | 0.56s | 0.48–0.62s | 0.05s | 9.13% | 130.48 MiB | 1.44% |
| warm / startup | Rstest | 5 | 0.52s | 0.46–0.62s | 0.06s | 11.86% | 117.22 MiB | 6.98% |
| warm / startup | Rstest vmForks | 5 | 0.50s | 0.39–0.92s | 0.22s | 38.03% | 139.12 MiB | 1.63% |
