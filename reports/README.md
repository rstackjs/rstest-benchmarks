# Benchmark reports

Selected comparisons are listed below. Each report records its sources, measurement conditions, samples and variability. Updating a subset of suites preserves the others.

- [main: 1.0.0-beta.1 vs 1.0.0-beta.2](versions.md): [baseline: 1.0.0-beta.1 samples](data/ci-versions-merged-2026-12-08T07-36-36-651Z-baseline-main.json); [candidate: 1.0.0-beta.2 samples](data/ci-versions-merged-2026-12-08T07-36-36-651Z-candidate-main.json).
- [scaling: 1.0.0-beta.1 vs 1.0.0-beta.2](scaling.md): [baseline: 1.0.0-beta.1 samples](data/ci-versions-merged-2026-12-08T07-36-36-651Z-baseline-scaling.json); [candidate: 1.0.0-beta.2 samples](data/ci-versions-merged-2026-12-08T07-36-36-651Z-candidate-scaling.json).
- [barrel: 0.11.0 vs 0.12.6](barrel.md): [baseline: 0.11.0 samples](data/releases-0110-0126-2026-11-06T03-35-39-993Z-0458303c-baseline-barrel.json); [candidate: 0.12.6 samples](data/releases-0110-0126-2026-11-06T03-35-42-602Z-85140dec-candidate-barrel.json).
- [pools: 1.0.0-beta.1 vs 1.0.0-beta.2](pools.md): [baseline: 1.0.0-beta.1 samples](data/ci-versions-merged-2026-12-08T07-36-36-651Z-baseline-pools.json); [candidate: 1.0.0-beta.2 samples](data/ci-versions-merged-2026-12-08T07-36-36-651Z-candidate-pools.json).
- [coverage: 1.0.0-beta.1 vs 1.0.0-beta.2](coverage.md): [baseline: 1.0.0-beta.1 samples](data/ci-version-coverage-merged-2026-12-07T06-30-31-363Z-baseline-coverage.json); [candidate: 1.0.0-beta.2 samples](data/ci-version-coverage-merged-2026-12-07T06-30-31-363Z-candidate-coverage.json).

Percentages compare each candidate with the first column. Skipped cases remain visible; detailed reports include absolute spread and CV. Coverage memory is the peak process-tree physical footprint on macOS, median across runs.

Regenerate with `pnpm report --readme`; verify with `pnpm report:check`. Published inputs are included under [data/](data/README.md); full logs and snapshots remain with the original comparison. See [measurement policy](../docs/results.md#measurement-policy).
