# AnomalyLab · Research Analytics Workspace

> **Academic prototype for Advanced Frontend, Assignment 1.** A modular React/TypeScript single-page analytics application for the comparative and component-based evaluation of anomaly detection algorithms on heterogeneous data.

**Important scientific integrity note:** All bundled datasets are *metadata examples*. All evaluation scores, including F1, Precision, Recall, ROC-AUC and runtimes, are **synthetic illustrative values**. The frontend does **not** perform anomaly detection, train models, import raw datasets or validate an evaluation methodology. Do not use its sample values as experimental evidence.

## Features

- **Demo sign-in and profile**: session-only frontend access, editable profile and persistent preferences (not secure production authentication).
- **Overview dashboard**: cross-module dataset/experiment statistics, F1 snapshots and recent activity.
- **Datasets**: searchable metadata catalog, validated creation form and local persistence.
- **Experiments**: choose a dataset and algorithm, run a deterministic mock evaluation, inspect loading, completion and errors.
- **Comparative analytics**: rank algorithm averages by F1, Precision, Recall or ROC-AUC; filter by dataset; export CSV.
- **Component analysis framework**: proposed ablation dimensions for preprocessing, features, detectors and thresholds (design only).
- **Notifications**: unread badge, notification dropdown, activity center, read/all-read actions and persisted event history.
- **Settings**: edit the profile, toggle notifications/compact mode, simulate API errors, restore demo data.
- **Responsive layout**: desktop/sidebar and mobile drawer with semantic table and form markup.

## Requirements

- Node.js 20.19+ or 22.12+ recommended; npm

## Installation

```bash
git clone https://github.com/sanches21pm/AnomalyLab.git
cd AnomalyLab
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`). On the demo sign-in page, enter any non-empty email and password. No real authentication backend is attached.

To validate the build:

```bash
npm run typecheck
npm run build
npm run preview
```

## Architecture

```text
src/
  app/store.ts               # Redux Toolkit feature slices, async thunks, selectors
  features/
    auth/                    # Session-based demo sign-in
    dashboard/               # Derived statistics and recent activity
    datasets/                # Dataset catalog and creation flow
    experiments/             # Run flow and experiment history
    analytics/               # Algorithm comparisons and component framework
    notifications/           # Activity center
    settings/                # Profile and preferences
  shared/
    components/UI.tsx        # Shared presentational elements
    hooks/index.ts           # Typed Redux hooks
    lib/types.ts             # Shared types and domain constants
    lib/seed.ts              # Explicitly synthetic seeded examples
    lib/api.ts               # Promise-based mock API and local persistence
  main.tsx                   # Router, shell and navigation
  style.css                  # Design system and responsive styling
```

**Data flow:** UI interaction → feature container → Redux async thunk → mock API → browser localStorage → fulfilled/rejected action → shared state → connected UI. Example: a completed experiment updates the experiment table and dashboard/analytics through selectors, while a separate notification is emitted to the activity center.

Detailed architecture: [`docs/architecture.md`](docs/architecture.md) · diagram: [`docs/architecture.svg`](docs/architecture.svg).

## Try the async failure path

1. Sign in, visit **Settings**, enable **Simulate API failure**.
2. Refresh **Datasets** or **Experiments** to show an error state, or attempt to create an experiment to emit an error notification.
3. Turn failure simulation off and retry. The mock API responds after a short delay to demonstrate loading.

## Research scope and limitations

- **Mock only:** there is no Python model execution, backend, cloud account, database, true security or file ingestion.
- **No research claims:** sample metrics are deterministic and *not* empirical results. Dataset sizes/names are illustrative.
- **Single-browser persistence:** localStorage is used for dataset/experiment metadata, notices and preferences; sessionStorage records demo login. Clearing site data erases changes.
- **Possible follow-up:** FastAPI + scikit-learn/PyOD/PyTorch, real labeled datasets, holdout splits, seeds, repeated runs, confidence intervals, runtime profiling, ablation studies and exportable experiment provenance.

## Assignment 1 delivery map

| Requirement | Evidence |
|---|---|
| Feature-based modular frontend | `src/features/*`, `src/shared/*` |
| At least 3 independent features | Datasets, Experiments, Analytics, Notifications, Settings, Dashboard |
| Container/Presenter separation | Feature containers and `shared/components/UI.tsx` |
| Global state + cross-feature messaging | `src/app/store.ts` Redux Toolkit slices, thunks and notifications |
| Async loading/success/error | `src/shared/lib/api.ts`, `fetchDatasets`, `fetchExperiments`, `runExperiment` |
| Shared hooks/services | `src/shared/hooks/index.ts`, `src/shared/lib/api.ts` |
| Architecture diagram | `docs/architecture.svg` |
| Evaluation + alternative | `docs/architecture.md` and 5–7 page report |
| Oral defense | `docs/defense.md` |
| Build checks | `npm run typecheck`, `npm run build`, GitHub Actions |

## Repository automation

`.github/workflows/ci.yml` runs dependency installation, TypeScript validation and a production build on pushes and pull requests. The workflow does **not** claim integration or browser testing.

## License

Educational prototype, provided for research and course demonstration. No claim is made that sample values are real scientific measurements.


## Assignments 2–6: research frontend extensions

The original Assignment 1 is preserved on the `assignment-1-baseline` branch. The `assignments-2-6` branch adds coursework-specific enhancements to the same application:

| Assignment | Live module / implementation | Evidence / documentation |
|---|---|---|
| 2 · Performance | `#/performance`: 2k/5k/10k synthetic records, baseline vs react-window virtualization, memoization, lazy routes and React Profiler samples | `docs/assignment-2/`, Playwright benchmark artifacts |
| 3 · Reactive routing + roles | `#/roles`, `#/roles/:role`, nested routing, protected settings, Administrator / Manager / Regular User, Redux thunks | `docs/assignment-3/routing.md` |
| 4 · Dynamic forms | `#/application`: 4-step research submission, React Hook Form + Zod, dynamic collaborators, conditional field, debounced availability check | `docs/assignment-4/form_model.md` |
| 5 · Automated testing | Vitest, React Testing Library + MSW, Playwright E2E, GitHub Actions reports | `docs/assignment-5/` |
| 6 · Production | Design tokens, light/dark themes, customized Material UI components, CI and independent Next.js App Router SSG sample | `docs/design-system.md`, `apps/next-ssg/`, GitHub Actions |

**Development branch:** `assignments-2-6`. **A1 snapshot:** `assignment-1-baseline`.

### Commands

```bash
npm install
npm run lint
npm run test:coverage
npm run build
npx playwright install chromium
npm run test:e2e
```

For the Next.js SSG migration:
```bash
cd apps/next-ssg
npm install
npm run build
npm run start
```

CI uploads coverage, Playwright screenshots/trace, benchmark JSON, and Lighthouse reports when the relevant jobs run successfully. Browse the Actions tab for actual measurements; never report synthetic F1 scores as research experiments.

**Limitations and verification:** API checks and roles are client-side simulations, not secured backend behavior. Current 80% branch coverage threshold applies to the scoped business-logic modules listed in `vitest.config.ts`; this **does not certify 80% branch coverage of the complete application**. Frontend optimization benchmark results and LCP/FCP/CLS require actual browser evidence. Original Assignment 1 report still describes the initial version.
