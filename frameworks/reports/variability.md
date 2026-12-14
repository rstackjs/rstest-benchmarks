# Variability

CV is shown with absolute standard deviation and range; CV alone does not establish a meaningful fluctuation or regression.

| Cache / case | Framework | n | Time median | Time min–max | Time SD | Time CV | Memory median (MiB) | Memory CV |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cold / backend | Jest + SWC | 5 | 1.14s | 0.96–1.80s | 0.33s | 26.16% | 373.72 MiB | 2.28% |
| cold / backend | Vitest | 5 | 2.07s | 1.72–2.26s | 0.20s | 9.65% | 162.05 MiB | 3.64% |
| cold / backend | Vitest vmForks | 5 | 1.17s | 1.01–1.53s | 0.21s | 17.50% | 302.57 MiB | 2.27% |
| cold / backend | Rstest | 5 | 1.46s | 1.32–1.60s | 0.11s | 7.40% | 153.46 MiB | 1.53% |
| cold / backend | Rstest vmForks | 5 | 1.08s | 0.74–1.25s | 0.22s | 22.16% | 309.19 MiB | 2.42% |
| cold / barrel | Jest + SWC | 5 | 10.54s | 9.93–12.12s | 1.01s | 9.24% | 1101.96 MiB | 0.75% |
| cold / barrel | Vitest | 5 | 16.36s | 15.59–19.59s | 1.85s | 10.66% | 585.09 MiB | 1.39% |
| cold / barrel | Vitest vmForks | 5 | 12.42s | 10.63–15.66s | 2.03s | 15.73% | 1007.31 MiB | 7.93% |
| cold / barrel | Rstest | 5 | 1.57s | 1.37–1.97s | 0.24s | 14.93% | 136.17 MiB | 3.83% |
| cold / barrel | Rstest vmForks | 5 | 0.73s | 0.59–0.92s | 0.13s | 17.86% | 162.39 MiB | 1.23% |
| cold / many-files | Jest + SWC | 5 | 5.14s | 4.21–5.39s | 0.58s | 11.93% | 455.50 MiB | 0.51% |
| cold / many-files | Vitest | 5 | 24.62s | 23.05–25.33s | 0.90s | 3.66% | 191.09 MiB | 1.02% |
| cold / many-files | Vitest vmForks | 5 | 6.77s | 6.33–9.55s | 1.48s | 19.49% | 508.14 MiB | 1.59% |
| cold / many-files | Rstest | 5 | 16.14s | 16.03–23.66s | 3.34s | 18.88% | 208.69 MiB | 0.95% |
| cold / many-files | Rstest vmForks | 5 | 3.53s | 3.30–5.15s | 0.77s | 20.37% | 546.76 MiB | 12.12% |
| cold / minimal-node | Jest + SWC | 5 | 0.58s | 0.55–0.63s | 0.03s | 5.06% | 122.74 MiB | 1.96% |
| cold / minimal-node | Vitest | 5 | 0.44s | 0.35–0.54s | 0.08s | 17.58% | 108.78 MiB | 2.87% |
| cold / minimal-node | Vitest vmForks | 5 | 0.48s | 0.40–0.56s | 0.06s | 12.03% | 131.63 MiB | 1.89% |
| cold / minimal-node | Rstest | 5 | 0.34s | 0.30–0.58s | 0.11s | 29.84% | 110.76 MiB | 6.89% |
| cold / minimal-node | Rstest vmForks | 5 | 0.43s | 0.33–0.50s | 0.06s | 14.03% | 129.36 MiB | 4.25% |
| cold / minimal-react | Jest + SWC | 5 | 1.37s | 1.16–1.90s | 0.30s | 20.38% | 236.59 MiB | 1.21% |
| cold / minimal-react | Vitest | 5 | 1.31s | 1.25–1.55s | 0.13s | 9.71% | 235.78 MiB | 1.06% |
| cold / minimal-react | Vitest vmForks | 5 | 1.27s | 1.05–2.62s | 0.64s | 43.53% | 261.73 MiB | 1.09% |
| cold / minimal-react | Rstest | 5 | 1.70s | 1.26–2.79s | 0.57s | 31.32% | 297.93 MiB | 1.38% |
| cold / minimal-react | Rstest vmForks | 5 | 1.70s | 1.47–2.56s | 0.43s | 23.34% | 305.18 MiB | 1.74% |
| cold / module-graph | Jest + SWC | 5 | 4.60s | 3.96–5.16s | 0.50s | 10.99% | 563.94 MiB | 4.14% |
| cold / module-graph | Vitest | 5 | 9.85s | 9.40–10.66s | 0.51s | 5.09% | 299.12 MiB | 1.94% |
| cold / module-graph | Vitest vmForks | 5 | 5.89s | 4.69–8.98s | 1.61s | 25.34% | 617.11 MiB | 0.46% |
| cold / module-graph | Rstest | 5 | 3.88s | 3.42–4.11s | 0.27s | 7.06% | 240.78 MiB | 2.30% |
| cold / module-graph | Rstest vmForks | 5 | 2.07s | 1.89–2.40s | 0.20s | 9.32% | 482.78 MiB | 10.36% |
| cold / react | Jest + SWC | 5 | 2.13s | 1.84–3.91s | 0.83s | 34.29% | 518.49 MiB | 2.81% |
| cold / react | Vitest | 5 | 8.68s | 7.69–12.17s | 1.98s | 20.70% | 266.20 MiB | 0.41% |
| cold / react | Vitest vmForks | 5 | 2.01s | 1.75–3.18s | 0.57s | 25.63% | 478.27 MiB | 0.94% |
| cold / react | Rstest | 5 | 5.27s | 5.03–8.01s | 1.44s | 23.29% | 345.48 MiB | 2.91% |
| cold / react | Rstest vmForks | 5 | 2.49s | 1.69–3.62s | 0.78s | 31.83% | 503.72 MiB | 2.25% |
| cold / react (browser) | Vitest | 5 | 5.29s | 4.88–7.80s | 1.39s | 23.15% | 928.49 MiB | 1.56% |
| cold / react (browser) | Rstest | 5 | 5.75s | 4.00–7.53s | 1.45s | 23.93% | 402.62 MiB | 1.04% |
| cold / startup | Jest + SWC | 5 | 0.68s | 0.52–0.91s | 0.15s | 22.08% | 130.98 MiB | 2.84% |
| cold / startup | Vitest | 5 | 0.78s | 0.67–0.95s | 0.12s | 14.74% | 114.86 MiB | 1.47% |
| cold / startup | Vitest vmForks | 5 | 0.77s | 0.66–0.85s | 0.08s | 10.09% | 135.98 MiB | 1.52% |
| cold / startup | Rstest | 5 | 0.66s | 0.48–1.01s | 0.20s | 28.63% | 113.59 MiB | 6.43% |
| cold / startup | Rstest vmForks | 5 | 0.55s | 0.44–0.60s | 0.06s | 10.46% | 133.82 MiB | 2.89% |
| warm / backend | Jest + SWC | 5 | 1.06s | 0.98–1.14s | 0.06s | 6.08% | 226.50 MiB | 11.23% |
| warm / backend | Vitest | 5 | 1.97s | 1.76–2.05s | 0.12s | 6.01% | 159.02 MiB | 2.55% |
| warm / backend | Vitest vmForks | 5 | 1.02s | 0.98–1.29s | 0.13s | 11.53% | 292.27 MiB | 1.84% |
| warm / backend | Rstest | 5 | 1.77s | 1.66–1.89s | 0.10s | 5.55% | 154.15 MiB | 1.66% |
| warm / backend | Rstest vmForks | 5 | 0.88s | 0.86–1.08s | 0.09s | 9.92% | 305.87 MiB | 3.25% |
| warm / barrel | Jest + SWC | 5 | 5.18s | 4.03–8.60s | 1.77s | 30.95% | 819.03 MiB | 2.87% |
| warm / barrel | Vitest | 5 | 10.10s | 8.62–15.08s | 2.95s | 26.18% | 485.91 MiB | 1.26% |
| warm / barrel | Vitest vmForks | 5 | 6.34s | 5.58–9.71s | 2.00s | 26.96% | 938.31 MiB | 3.63% |
| warm / barrel | Rstest | 5 | 1.41s | 1.23–3.27s | 0.85s | 48.45% | 137.24 MiB | 1.90% |
| warm / barrel | Rstest vmForks | 5 | 0.57s | 0.47–0.71s | 0.10s | 17.03% | 162.31 MiB | 1.63% |
| warm / many-files | Jest + SWC | 5 | 5.15s | 4.09–5.45s | 0.52s | 10.46% | 451.42 MiB | 0.88% |
| warm / many-files | Vitest | 5 | 28.12s | 22.32–33.61s | 4.66s | 16.87% | 155.65 MiB | 0.46% |
| warm / many-files | Vitest vmForks | 5 | 8.46s | 6.28–9.05s | 1.14s | 13.93% | 472.33 MiB | 2.01% |
| warm / many-files | Rstest | 5 | 20.42s | 16.46–22.01s | 2.36s | 11.91% | 211.99 MiB | 1.50% |
| warm / many-files | Rstest vmForks | 5 | 4.49s | 3.31–5.07s | 0.67s | 15.09% | 444.04 MiB | 19.23% |
| warm / minimal-node | Jest + SWC | 5 | 0.31s | 0.22–0.32s | 0.05s | 18.08% | 46.83 MiB | 6.81% |
| warm / minimal-node | Vitest | 5 | 0.37s | 0.30–0.39s | 0.04s | 10.17% | 105.11 MiB | 4.21% |
| warm / minimal-node | Vitest vmForks | 5 | 0.43s | 0.35–0.50s | 0.06s | 13.11% | 125.46 MiB | 3.14% |
| warm / minimal-node | Rstest | 5 | 0.32s | 0.31–0.40s | 0.04s | 11.75% | 108.18 MiB | 15.41% |
| warm / minimal-node | Rstest vmForks | 5 | 0.39s | 0.36–0.46s | 0.04s | 9.31% | 128.57 MiB | 2.68% |
| warm / minimal-react | Jest + SWC | 5 | 0.75s | 0.70–0.88s | 0.07s | 9.02% | 134.30 MiB | 2.51% |
| warm / minimal-react | Vitest | 5 | 0.93s | 0.81–1.35s | 0.21s | 20.84% | 233.30 MiB | 2.78% |
| warm / minimal-react | Vitest vmForks | 5 | 1.09s | 0.94–1.42s | 0.21s | 18.28% | 261.35 MiB | 2.38% |
| warm / minimal-react | Rstest | 5 | 1.38s | 0.96–1.65s | 0.31s | 23.30% | 299.57 MiB | 1.17% |
| warm / minimal-react | Rstest vmForks | 5 | 1.23s | 1.09–1.47s | 0.14s | 11.56% | 302.90 MiB | 2.10% |
| warm / module-graph | Jest + SWC | 5 | 2.99s | 2.60–3.43s | 0.35s | 11.90% | 539.65 MiB | 1.87% |
| warm / module-graph | Vitest | 5 | 6.73s | 6.20–8.50s | 1.02s | 14.32% | 244.59 MiB | 2.53% |
| warm / module-graph | Vitest vmForks | 5 | 3.74s | 3.12–5.14s | 0.86s | 21.35% | 555.91 MiB | 0.53% |
| warm / module-graph | Rstest | 5 | 3.65s | 3.36–6.81s | 1.46s | 34.76% | 237.54 MiB | 2.26% |
| warm / module-graph | Rstest vmForks | 5 | 2.33s | 1.99–2.89s | 0.38s | 15.60% | 492.53 MiB | 4.92% |
| warm / react | Jest + SWC | 5 | 1.72s | 1.65–2.11s | 0.22s | 11.64% | 494.86 MiB | 2.04% |
| warm / react | Vitest | 5 | 8.11s | 7.12–9.29s | 0.92s | 11.24% | 247.96 MiB | 2.07% |
| warm / react | Vitest vmForks | 5 | 2.40s | 2.14–2.46s | 0.13s | 5.61% | 456.40 MiB | 0.36% |
| warm / react | Rstest | 5 | 6.05s | 5.55–7.33s | 0.72s | 11.65% | 327.89 MiB | 3.88% |
| warm / react | Rstest vmForks | 5 | 2.42s | 2.08–2.88s | 0.30s | 12.33% | 505.06 MiB | 1.70% |
| warm / react (browser) | Vitest | 5 | 4.15s | 4.00–4.56s | 0.23s | 5.44% | 805.42 MiB | 1.39% |
| warm / react (browser) | Rstest | 5 | 5.80s | 5.36–6.27s | 0.37s | 6.37% | 400.12 MiB | 1.03% |
| warm / startup | Jest + SWC | 5 | 0.38s | 0.28–0.44s | 0.06s | 17.63% | 63.26 MiB | 2.78% |
| warm / startup | Vitest | 5 | 0.65s | 0.58–0.75s | 0.07s | 10.13% | 110.36 MiB | 1.18% |
| warm / startup | Vitest vmForks | 5 | 0.52s | 0.47–0.63s | 0.06s | 11.58% | 133.65 MiB | 1.67% |
| warm / startup | Rstest | 5 | 0.56s | 0.49–0.73s | 0.11s | 18.45% | 122.67 MiB | 2.07% |
| warm / startup | Rstest vmForks | 5 | 0.42s | 0.36–0.60s | 0.09s | 19.50% | 133.44 MiB | 2.37% |
