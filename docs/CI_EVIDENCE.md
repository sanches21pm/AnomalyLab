# Observed CI verification evidence (GitHub Actions, 2026-12-22 UTC)

Source: [full workflow run 51189005780](https://github.com/sanches21pm/AnomalyLab/actions/runs/51189005780), commit `2b88fe12`.

## Build and testing

- Vite TypeScript check and production build: **passed**.
- ESLint: **passed**.
- Vitest / MSW: **passed**.
- Playwright browser tests: **6 passed**, including role guard, data CRUD, research form, reserved project code, and 5,000-record display.
- Next.js SSG: build, `/` and `/methodology` prerender check: **passed**.
- Next.js hydration: actual Chromium interaction: **passed**, no page JavaScript errors.

## Observed browser benchmark (5,000 records)

| Indicator | Baseline full DOM | Virtualized |
|---|---:|---:|
| Rendered accessible rows (includes header) | 5001 | 13 |
| Playwright button-click wall time (ms) | 1098 | 203 |

The full DOM generated 5000 data rows while virtualization rendered approximately 12 plus the header. **These wall-time figures are one instrumented CI run** and include Playwright synchronization, not a controlled render-time experiment. Do not infer a general speedup percentage without repeated runs. A later commit records React Profiler render samples for independent comparison.

## Observed Next.js Lighthouse metrics

| Metric | Value |
|---|---:|
| Lighthouse Performance Score | 100/100 |
| LCP | 1715.29 ms |
| FCP | 765.29 ms |
| CLS | 0 |

Measured in headless Chromium on a GitHub-hosted Linux runner against local `next start`, not a public production deployment or real end-user conditions. The score does not certify all application pages.

## Branch coverage

Vitest reported **90.9% branch coverage** for the **two selected business-logic modules** in `vitest.config.ts`. This is **not** 80% branch coverage of the entire React application; achieving the latter remains outstanding.

## Evidence links

- [CI run and job logs](https://github.com/sanches21pm/AnomalyLab/actions/runs/51189005780).
- [Lighthouse and hydration artifact](https://github.com/sanches21pm/AnomalyLab/actions/runs/51189005780).
- [Playwright profiling artifact](https://github.com/sanches21pm/AnomalyLab/actions/runs/51189005780).

Scientific interpretation: all anomalies and benchmark F1 data remain synthetic. None of the preceding values is an ML algorithm performance measurement.
