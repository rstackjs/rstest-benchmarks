# Benchmark reports

Selected comparisons are listed below. Each report records its sources, measurement conditions, samples and variability. Updating a subset of suites preserves the others.

- [main: 1.0.0-beta.2 vs 1.0.0-rc.0](versions.md): [baseline: 1.0.0-beta.2 samples](data/ci-versions-merged-2026-12-14T07-39-26-073Z-baseline-main.json); [candidate: 1.0.0-rc.0 samples](data/ci-versions-merged-2026-12-14T07-39-26-073Z-candidate-main.json).
- [scaling: 1.0.0-beta.2 vs 1.0.0-rc.0](scaling.md): [baseline: 1.0.0-beta.2 samples](data/ci-versions-merged-2026-12-14T07-39-26-073Z-baseline-scaling.json); [candidate: 1.0.0-rc.0 samples](data/ci-versions-merged-2026-12-14T07-39-26-073Z-candidate-scaling.json).
- [barrel: 1.0.0-beta.2 vs 1.0.0-rc.0](barrel.md): [baseline: 1.0.0-beta.2 samples](data/ci-versions-merged-2026-12-14T07-39-26-073Z-baseline-barrel.json); [candidate: 1.0.0-rc.0 samples](data/ci-versions-merged-2026-12-14T07-39-26-073Z-candidate-barrel.json).
- [pools: 1.0.0-beta.2 vs 1.0.0-rc.0](pools.md): [baseline: 1.0.0-beta.2 samples](data/ci-versions-merged-2026-12-14T07-39-26-073Z-baseline-pools.json); [candidate: 1.0.0-rc.0 samples](data/ci-versions-merged-2026-12-14T07-39-26-073Z-candidate-pools.json).
- [coverage: 1.0.0-beta.1 vs 1.0.0-beta.2](coverage.md): [baseline: 1.0.0-beta.1 samples](data/ci-version-coverage-merged-2026-12-07T06-30-31-363Z-baseline-coverage.json); [candidate: 1.0.0-beta.2 samples](data/ci-version-coverage-merged-2026-12-07T06-30-31-363Z-candidate-coverage.json).

Percentages compare each candidate with the first column. Skipped cases remain visible; detailed reports include absolute spread and CV. Coverage memory is the peak process-tree physical footprint on macOS, median across runs.

Regenerate with `pnpm report --readme`; verify with `pnpm report:check`. Published inputs are included under [data/](data/README.md); full logs and snapshots remain with the original comparison. See [measurement policy](../docs/results.md#measurement-policy).
