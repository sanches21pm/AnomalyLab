# AnomalyLab architectural design and evaluation

## Architecture decision

**Feature-based modular React architecture with Redux Toolkit**. Each feature owns its page/container logic, while domain types and the mock data API live in a shared layer. React Router provides SPA navigation. Shared presentational components expose reusable states, panels, pills and modal controls. Redux Toolkit provides a single predictable state graph, typed hooks, async thunks and cross-feature propagation.

## Responsibilities

| Element | Responsibility | Dependencies |
|---|---|---|
| `main.tsx` | Application composition, routing, shell and auth gate | Feature pages, Redux state |
| `app/store.ts` | Redux slices, dispatch contracts, thunks, selectors, persistence of preferences | Shared API/types |
| `features/datasets` | Dataset metadata creation, filtering and catalog display | Redux, shared components |
| `features/experiments` | Experiment configuration, asynchronous evaluation and history | Redux, shared components |
| `features/dashboard` | Derived cross-feature totals, summaries and latest activity | Redux selectors |
| `features/analytics` | Aggregated comparison, filtering and CSV export | Redux selectors |
| `features/notifications` | Activity list and acknowledgement actions | Redux notifications slice |
| `features/settings` | Profile/preferences and demo API failure controls | Redux, mock API |
| `shared/lib/api.ts` | Promise delays, deterministic mock evaluation, storage boundaries | Domain types/seed |
| `shared/components/UI.tsx` | Stateless presentational primitives | React/Lucide |

## Component/data flow

See [architecture.svg](architecture.svg) for the complete component diagram.

1. App boot dispatches `fetchDatasets` and `fetchExperiments` in the shell.
2. `createAsyncThunk` emits `pending`, then `fulfilled` or `rejected` after the mock API resolves.
3. Feature slices update status, error and entities; subscribed containers re-render through typed `useAppSelector` hooks.
4. After a successful experiment, the Experiments feature dispatches `notify`. Dashboard and Analytics automatically read the new experiment state, while Notifications reads the separate notice slice.
5. The API persists datasets/experiments locally. The store subscription persists notifications/profile/preferences. No module imports another feature's implementation.

## Failure modes

- **Loading:** the mock API waits 250–850 ms so the UI can expose a waiting indicator.
- **Success:** async fulfill actions append new entities or replace fetched collections.
- **Error:** settings can force API requests to throw; reducer stores a rejected error and error panel offers retry. Mutation forms show inline error and create an error notification.
- **Data integrity:** form validation constrains record counts and anomaly rates; persistence catches malformed JSON when reading. Browser localStorage is a demo constraint, not a secure store.

## Why Redux Toolkit instead of alternatives?

| Criterion | Redux Toolkit / feature-based (selected) | Context API + useReducer | Layer-only / page-centric architecture |
|---|---|---|---|
| Shared cross-feature state | One store, selectors, clear update graph | More provider composition and manual async handling | Possible cross-page coupling |
| Async operations | `createAsyncThunk` with pending/fulfilled/rejected | Custom lifecycle implementation | Usually duplicated per page |
| Module ownership | Features encapsulate UI; slices separated by domain | Depends on provider organization | Pages tend to mix responsibilities |
| Complexity | Additional store boilerplate; worthwhile for shared experiment/notification state | Lower initial setup for a small app | Quick initial development, harder growth |
| Testability | Pure reducers and explicit async boundaries | Reducers testable, contexts require provider setups | Mixed async/UI logic harder to isolate |

**Trade-offs:** the global store can become a bottleneck if all unrelated local form state is put in Redux; we intentionally keep form and filter state local. `store.ts` centralizes several slices for coursework readability, but a larger version should move slices into each feature, introduce typed repositories and RTK Query, lazy routes, automated UI tests, schema validation and a dedicated API/backend. Components can be extracted further to strict Container/Presenter pairs if their complexity grows.

## Scientific boundaries

The mock API does not train or execute Isolation Forest, LOF, One-Class SVM, Autoencoder or DBSCAN. It produces deterministic synthetic scores solely to validate the frontend workflows. A dissertation-grade backend would need real data ingestion, preprocessing versions, train/test isolation, labels, repeatable random seeds, parameter records, multiple independent trials, comparable hardware/profiling and confidence intervals. Component ablation should change one factor at a time with controlled data partitions and thresholds, and report uncertainty. Any score shown today must remain labeled illustrative.
