# Benchmark reports

Selected comparisons are listed below. Each report records its sources, measurement conditions, samples and variability. Updating a subset of suites preserves the others.

- [main: 0.12.6 vs 1.0.0-beta.0](versions.md): [baseline: 0.12.6 samples](data/ci-versions-2026-11-20T08-47-46-373Z-b2279e99-baseline-main.json); [candidate: 1.0.0-beta.0 samples](data/ci-versions-2026-11-20T08-47-47-100Z-f9c20a97-candidate-main.json).
- [scaling: 0.12.6 vs 1.0.0-beta.0](scaling.md): [baseline: 0.12.6 samples](data/ci-versions-2026-11-20T09-27-17-825Z-39572c14-baseline-scaling.json); [candidate: 1.0.0-beta.0 samples](data/ci-versions-2026-11-20T09-27-18-257Z-d23a4283-candidate-scaling.json).
- [barrel: 0.11.0 vs 0.12.6](barrel.md): [baseline: 0.11.0 samples](data/releases-0110-0126-2026-11-06T03-35-39-993Z-0458303c-baseline-barrel.json); [candidate: 0.12.6 samples](data/releases-0110-0126-2026-11-06T03-35-42-602Z-85140dec-candidate-barrel.json).
- [pools: 0.12.6 vs 1.0.0-beta.0](pools.md): [baseline: 0.12.6 samples](data/ci-versions-2026-11-20T09-33-02-331Z-4d112db7-baseline-pools.json); [candidate: 1.0.0-beta.0 samples](data/ci-versions-2026-11-20T09-33-02-723Z-e3921e12-candidate-pools.json).
- [coverage: 1.0.0-beta.1 vs 1.0.0-beta.2](coverage.md): [baseline: 1.0.0-beta.1 samples](data/ci-version-coverage-merged-2026-12-07T06-30-31-363Z-baseline-coverage.json); [candidate: 1.0.0-beta.2 samples](data/ci-version-coverage-merged-2026-12-07T06-30-31-363Z-candidate-coverage.json).

Percentages compare each candidate with the first column. Skipped cases remain visible; detailed reports include absolute spread and CV. Coverage memory is the peak process-tree physical footprint on macOS, median across runs.

Regenerate with `pnpm report --readme`; verify with `pnpm report:check`. Published inputs are included under [data/](data/README.md); full logs and snapshots remain with the original comparison. See [measurement policy](../docs/results.md#measurement-policy).
