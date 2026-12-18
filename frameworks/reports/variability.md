# Variability

CV is shown with absolute standard deviation and range; CV alone does not establish a meaningful fluctuation or regression.

| Cache / case | Framework | n | Time median | Time min–max | Time SD | Time CV | Memory median (MiB) | Memory CV |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cold / backend | Jest + SWC | 5 | 1.12s | 0.85–1.80s | 0.39s | 30.33% | 376.78 MiB | 1.27% |
| cold / backend | Vitest | 5 | 2.51s | 1.80–3.03s | 0.55s | 22.60% | 182.15 MiB | 1.51% |
| cold / backend | Vitest vmForks | 5 | 1.50s | 1.13–1.73s | 0.24s | 16.64% | 326.78 MiB | 2.46% |
| cold / backend | Rstest | 5 | 1.57s | 1.30–2.00s | 0.29s | 18.39% | 149.24 MiB | 1.56% |
| cold / backend | Rstest vmForks | 5 | 0.82s | 0.76–1.38s | 0.26s | 27.97% | 315.44 MiB | 2.01% |
| cold / barrel | Jest + SWC | 5 | 12.15s | 7.49–12.83s | 2.29s | 21.20% | 1097.12 MiB | 1.33% |
| cold / barrel | Vitest | 5 | 11.39s | 8.67–14.68s | 2.22s | 19.26% | 736.00 MiB | 0.74% |
| cold / barrel | Vitest vmForks | 5 | 14.91s | 8.79–15.85s | 2.99s | 22.18% | 1094.72 MiB | 2.66% |
| cold / barrel | Rstest | 5 | 1.19s | 1.06–1.68s | 0.27s | 20.09% | 130.03 MiB | 2.40% |
| cold / barrel | Rstest vmForks | 5 | 0.58s | 0.42–0.84s | 0.19s | 29.57% | 157.93 MiB | 2.53% |
| cold / many-files | Jest + SWC | 5 | 6.94s | 5.56–8.01s | 0.95s | 13.73% | 460.50 MiB | 1.00% |
| cold / many-files | Vitest | 5 | 37.47s | 34.03–39.46s | 1.98s | 5.35% | 215.09 MiB | 1.03% |
| cold / many-files | Vitest vmForks | 5 | 10.78s | 10.47–13.01s | 1.09s | 9.63% | 500.79 MiB | 2.56% |
| cold / many-files | Rstest | 5 | 20.85s | 18.79–23.61s | 2.10s | 9.95% | 201.20 MiB | 0.96% |
| cold / many-files | Rstest vmForks | 5 | 4.36s | 3.62–5.99s | 0.90s | 19.91% | 429.19 MiB | 6.68% |
| cold / minimal-node | Jest + SWC | 5 | 0.58s | 0.51–0.75s | 0.09s | 15.39% | 119.23 MiB | 1.60% |
| cold / minimal-node | Vitest | 5 | 0.50s | 0.42–0.71s | 0.12s | 22.70% | 130.79 MiB | 2.56% |
| cold / minimal-node | Vitest vmForks | 5 | 0.56s | 0.48–0.69s | 0.08s | 14.91% | 151.78 MiB | 1.91% |
| cold / minimal-node | Rstest | 5 | 0.42s | 0.30–0.66s | 0.15s | 33.72% | 90.49 MiB | 11.00% |
| cold / minimal-node | Rstest vmForks | 5 | 0.42s | 0.38–0.51s | 0.05s | 11.62% | 123.17 MiB | 2.41% |
| cold / minimal-react | Jest + SWC | 5 | 0.96s | 0.90–1.44s | 0.23s | 21.66% | 237.78 MiB | 1.86% |
| cold / minimal-react | Vitest | 5 | 0.97s | 0.74–1.09s | 0.15s | 15.88% | 258.62 MiB | 1.52% |
| cold / minimal-react | Vitest vmForks | 5 | 0.85s | 0.71–0.90s | 0.09s | 10.63% | 274.31 MiB | 0.93% |
| cold / minimal-react | Rstest | 5 | 1.09s | 0.92–1.42s | 0.21s | 17.82% | 305.01 MiB | 0.95% |
| cold / minimal-react | Rstest vmForks | 5 | 1.02s | 0.98–1.24s | 0.10s | 9.52% | 311.57 MiB | 1.54% |
| cold / module-graph | Jest + SWC | 5 | 4.96s | 3.46–6.49s | 1.09s | 22.23% | 578.32 MiB | 1.77% |
| cold / module-graph | Vitest | 5 | 8.07s | 7.21–8.46s | 0.46s | 5.82% | 424.25 MiB | 0.32% |
| cold / module-graph | Vitest vmForks | 5 | 6.54s | 6.06–7.46s | 0.57s | 8.55% | 628.13 MiB | 4.20% |
| cold / module-graph | Rstest | 5 | 3.74s | 3.46–4.10s | 0.28s | 7.31% | 230.76 MiB | 3.81% |
| cold / module-graph | Rstest vmForks | 5 | 1.93s | 1.78–2.10s | 0.15s | 7.65% | 464.78 MiB | 5.42% |
| cold / react | Jest + SWC | 5 | 2.45s | 2.05–2.57s | 0.21s | 8.59% | 522.31 MiB | 2.19% |
| cold / react | Vitest | 5 | 9.75s | 7.90–10.22s | 0.98s | 10.43% | 287.47 MiB | 1.16% |
| cold / react | Vitest vmForks | 5 | 2.74s | 1.96–2.84s | 0.40s | 15.75% | 570.76 MiB | 1.73% |
| cold / react | Rstest | 5 | 7.32s | 5.67–7.60s | 0.86s | 12.49% | 378.50 MiB | 3.29% |
| cold / react | Rstest vmForks | 5 | 2.63s | 1.86–3.00s | 0.49s | 19.19% | 507.03 MiB | 1.47% |
| cold / react (browser) | Vitest | 5 | 4.56s | 4.00–4.87s | 0.36s | 8.02% | 835.56 MiB | 2.44% |
| cold / react (browser) | Rstest | 5 | 5.46s | 4.67–6.73s | 0.79s | 14.24% | 355.53 MiB | 1.31% |
| cold / startup | Jest + SWC | 5 | 0.55s | 0.52–0.72s | 0.08s | 13.60% | 134.11 MiB | 5.90% |
| cold / startup | Vitest | 5 | 0.63s | 0.61–0.88s | 0.11s | 16.21% | 135.48 MiB | 1.86% |
| cold / startup | Vitest vmForks | 5 | 0.63s | 0.57–0.69s | 0.05s | 7.85% | 159.66 MiB | 1.79% |
| cold / startup | Rstest | 5 | 0.47s | 0.44–0.73s | 0.13s | 23.32% | 116.69 MiB | 3.27% |
| cold / startup | Rstest vmForks | 5 | 0.50s | 0.37–0.55s | 0.07s | 14.27% | 129.55 MiB | 4.35% |
| warm / backend | Jest + SWC | 5 | 0.94s | 0.89–1.35s | 0.19s | 19.30% | 228.35 MiB | 5.57% |
| warm / backend | Vitest | 5 | 2.13s | 1.83–2.43s | 0.22s | 10.24% | 173.73 MiB | 2.79% |
| warm / backend | Vitest vmForks | 5 | 1.20s | 0.88–1.63s | 0.28s | 23.59% | 316.93 MiB | 2.28% |
| warm / backend | Rstest | 5 | 1.51s | 1.30–1.73s | 0.18s | 11.83% | 149.07 MiB | 2.28% |
| warm / backend | Rstest vmForks | 5 | 0.88s | 0.80–1.16s | 0.16s | 16.28% | 310.98 MiB | 2.34% |
| warm / barrel | Jest + SWC | 5 | 4.73s | 4.15–7.23s | 1.39s | 25.39% | 832.34 MiB | 4.49% |
| warm / barrel | Vitest | 5 | 7.81s | 6.76–9.18s | 0.93s | 11.90% | 508.33 MiB | 2.09% |
| warm / barrel | Vitest vmForks | 5 | 6.36s | 5.22–7.69s | 0.94s | 14.75% | 962.69 MiB | 2.95% |
| warm / barrel | Rstest | 5 | 1.33s | 1.24–1.61s | 0.16s | 11.36% | 134.17 MiB | 1.61% |
| warm / barrel | Rstest vmForks | 5 | 0.72s | 0.48–0.74s | 0.14s | 21.39% | 158.56 MiB | 1.25% |
| warm / many-files | Jest + SWC | 5 | 5.43s | 4.25–7.46s | 1.24s | 21.41% | 451.03 MiB | 1.06% |
| warm / many-files | Vitest | 5 | 35.94s | 32.36–38.49s | 3.02s | 8.50% | 174.95 MiB | 1.58% |
| warm / many-files | Vitest vmForks | 5 | 8.58s | 7.78–10.53s | 1.05s | 11.91% | 473.69 MiB | 2.59% |
| warm / many-files | Rstest | 5 | 22.99s | 19.08–25.22s | 2.59s | 11.72% | 201.47 MiB | 3.04% |
| warm / many-files | Rstest vmForks | 5 | 4.85s | 4.56–5.80s | 0.49s | 9.76% | 426.16 MiB | 0.62% |
| warm / minimal-node | Jest + SWC | 5 | 0.26s | 0.22–0.35s | 0.05s | 17.42% | 51.00 MiB | 9.56% |
| warm / minimal-node | Vitest | 5 | 0.36s | 0.29–0.46s | 0.06s | 16.41% | 126.34 MiB | 2.57% |
| warm / minimal-node | Vitest vmForks | 5 | 0.45s | 0.41–0.51s | 0.04s | 9.13% | 144.75 MiB | 2.55% |
| warm / minimal-node | Rstest | 5 | 0.32s | 0.28–0.36s | 0.03s | 9.89% | 112.89 MiB | 3.13% |
| warm / minimal-node | Rstest vmForks | 5 | 0.39s | 0.31–0.70s | 0.15s | 34.47% | 125.50 MiB | 0.94% |
| warm / minimal-react | Jest + SWC | 5 | 0.80s | 0.57–1.06s | 0.22s | 27.39% | 132.25 MiB | 2.72% |
| warm / minimal-react | Vitest | 5 | 0.90s | 0.81–1.11s | 0.12s | 12.50% | 256.57 MiB | 1.04% |
| warm / minimal-react | Vitest vmForks | 5 | 1.09s | 0.78–1.35s | 0.20s | 18.88% | 270.60 MiB | 1.07% |
| warm / minimal-react | Rstest | 5 | 1.35s | 1.07–1.73s | 0.25s | 19.03% | 305.53 MiB | 1.52% |
| warm / minimal-react | Rstest vmForks | 5 | 1.58s | 1.14–1.81s | 0.30s | 20.18% | 314.42 MiB | 1.84% |
| warm / module-graph | Jest + SWC | 5 | 2.91s | 2.28–3.20s | 0.40s | 14.48% | 533.48 MiB | 2.97% |
| warm / module-graph | Vitest | 5 | 6.83s | 6.07–8.03s | 0.76s | 10.96% | 285.93 MiB | 2.02% |
| warm / module-graph | Vitest vmForks | 5 | 3.42s | 3.14–4.47s | 0.58s | 15.73% | 548.62 MiB | 1.86% |
| warm / module-graph | Rstest | 5 | 3.93s | 3.28–4.33s | 0.48s | 12.57% | 233.39 MiB | 3.30% |
| warm / module-graph | Rstest vmForks | 5 | 2.09s | 1.80–2.53s | 0.32s | 14.65% | 433.70 MiB | 5.68% |
| warm / react | Jest + SWC | 5 | 2.23s | 1.83–3.18s | 0.52s | 21.61% | 515.19 MiB | 2.01% |
| warm / react | Vitest | 5 | 9.89s | 9.27–11.05s | 0.76s | 7.48% | 273.27 MiB | 0.69% |
| warm / react | Vitest vmForks | 5 | 2.76s | 2.60–3.59s | 0.40s | 13.50% | 543.24 MiB | 1.57% |
| warm / react | Rstest | 5 | 7.38s | 6.28–7.74s | 0.56s | 7.73% | 324.97 MiB | 6.70% |
| warm / react | Rstest vmForks | 5 | 3.07s | 2.25–3.76s | 0.55s | 18.12% | 521.89 MiB | 1.75% |
| warm / react (browser) | Vitest | 5 | 4.78s | 4.34–5.54s | 0.51s | 10.46% | 707.93 MiB | 3.06% |
| warm / react (browser) | Rstest | 5 | 7.27s | 6.73–8.46s | 0.68s | 9.17% | 353.92 MiB | 0.98% |
| warm / startup | Jest + SWC | 5 | 0.38s | 0.34–0.48s | 0.05s | 13.45% | 61.49 MiB | 2.77% |
| warm / startup | Vitest | 5 | 0.64s | 0.64–0.98s | 0.15s | 20.92% | 132.53 MiB | 1.56% |
| warm / startup | Vitest vmForks | 5 | 0.64s | 0.52–0.72s | 0.08s | 12.34% | 155.35 MiB | 1.05% |
| warm / startup | Rstest | 5 | 0.54s | 0.47–0.76s | 0.12s | 20.65% | 114.42 MiB | 5.01% |
| warm / startup | Rstest vmForks | 5 | 0.46s | 0.43–0.56s | 0.05s | 10.83% | 136.18 MiB | 4.14% |
