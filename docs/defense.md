# Assignment 1: 5–7 minute defense script

**0:00–0:40 | Purpose.** "AnomalyLab is a modular SPA prototype for evaluating anomaly detection algorithms on heterogeneous data. It is aligned with my dissertation topic. Importantly, its current metrics are synthetic; this assignment evaluates frontend architecture, not detector performance."

**0:40–1:30 | Architecture.** "I chose React, TypeScript, React Router and Redux Toolkit. Features are grouped by responsibility: datasets, experiments, analytics, notifications, settings and dashboard. Shared UI components render loading/error/empty states, while a separate mock API owns data access. Feature containers dispatch actions and select state."

**1:30–2:25 | Live navigation.** Sign in with any non-empty credentials. Open Dashboard and show dataset counts, recent experiments and comparative bars. Open Datasets and add 'Telemetry Batch B' with kind 'IoT sensors', 10,000 rows, 16 features, 5% anomaly rate.

**2:25–3:30 | Async and cross-module state.** Create an experiment using the new dataset and Isolation Forest. Explain `runExperiment` pending/fulfilled/rejected, 850 ms mock latency, new row on Experiments, updated Dashboard and Analytics, and the bell unread badge. Open the Notifications page and mark the event as read.

**3:30–4:20 | Error handling.** Open Settings and enable 'Simulate API failure'. Attempt another run; show the inline error and error notification. Disable failure simulation and retry. Explain that errors are stored predictably in Redux.

**4:20–5:20 | Architectural evaluation.** "I compared feature-based Redux architecture with Context + useReducer and a page-centric layered design. The selected approach standardizes async lifecycle actions and gives clear shared state. The cost is store complexity; small form state remains local."

**5:20–6:15 | Research alignment and limitations.** "Analytics compares algorithms by metric and dataset, exports demo CSV, and presents component ablation design: preprocessing, feature engineering, detector configuration and decision thresholds. Real model execution, dataset ingestion and reproducibility belong to the dissertation backend."

**6:15–6:45 | Close.** Show README, architecture diagram, report and CI. "This implementation demonstrates separation of concerns, modularity, shared services, predictable async state and communication between independent features."

## Likely questions and concise answers

**Q: Why Redux Toolkit over Context API?** A: Multiple independent features consume and update experiment/dataset/notification state. Redux standardizes async requests, reducers and selectors. Context could work for a smaller app but requires more manual orchestration.

**Q: Where is dependency injection?** A: In this React design, dependencies are separated by module boundaries and hooks; Angular-style hierarchical DI is not claimed. The API module is an explicit service boundary and can be replaced by a backend adapter.

**Q: Where is Container/Presenter?** A: Feature page components manage dispatch/select and form orchestration; shared components such as Modal, ErrorPanel, Loading, StatCard and Pill render from props without importing global state.

**Q: Do the algorithms really execute?** A: No. The deterministic mock API produces labeled synthetic metrics. Backend experiment execution is a planned research extension.

**Q: What if the server fails?** A: The Settings switch simulates a rejected API call; the UI displays a recoverable error state and sends a failure notification. Disabling failure and retrying recovers.

**Q: How do you ensure components communicate independently?** A: An experiment triggers an async thunk that updates the store. Dashboard and Analytics observe experiments; Notifications responds to a separate dispatched event, so features don't directly import each other.

**Q: What could scale poorly?** A: A monolithic store file, client-only persistence and eager routes. Split slice modules, add RTK Query, backend, route-level code splitting and tests when the research system grows.
