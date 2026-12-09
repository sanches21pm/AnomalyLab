# AnomalyLab: Technical Report
**Advanced Frontend · Assignment 1**
**Topic:** Design and Implementation of a Modular Frontend Application Architecture
**Research context:** Comparative and component-based evaluation of anomaly detection algorithms on heterogeneous data
**Version:** 0.1.0 · December 2026

*All scores in the application are simulated and are not empirical findings.*


## 1. Executive Summary and Requirements


### Project definition
AnomalyLab is a frontend research workspace designed to demonstrate a modular single-page architecture for the comparative and component-based assessment of anomaly detection algorithms on heterogeneous datasets. Its immediate deliverable is an academic user-interface prototype. Its longer-term relevance is an intended software instrument for a dissertation on developing and studying a methodology for algorithm evaluation.


### Assignment interpretation
Assignment 1 requires a modular React or Angular architecture; independent functional features; clear separation between UI, business logic and data access; shared services or hooks; global state management; asynchronous API access with loading, success and error states; evidence of cross-component communication; and a justified architectural comparison. The submission also calls for a GitHub repository, architecture diagram, project structure description, a technical report of five to seven pages, README and a short oral defense.


### Functional scope
The implemented prototype includes a demonstration sign-in gate and editable research profile, dashboard, dataset metadata management, experiment simulation, comparative analytics, a component-evaluation framework, activity notifications and settings. These modules are feature-scoped and interact through shared Redux state rather than direct feature-to-feature imports.


### Research integrity
Dataset labels, sizes, anomaly rates, recorded quality scores and runtimes are illustrative. They do not represent newly executed scientific experiments. The included mock service generates deterministic synthetic scores. This distinction is visible throughout the interface and README, so the coursework can demonstrate architecture without misrepresenting experimental findings.


## 2. Frontend Architecture and Component Responsibilities


### Technical stack
The implementation uses React 18 for declarative components, TypeScript for typed domain and state contracts, Vite for development and bundling, React Router for client-side routes, Redux Toolkit for centralized predictable state, and Lucide React for icons. CSS implements the design tokens, layout and responsive behavior without an additional component framework.


### Feature boundaries
The src/features directory contains auth, dashboard, datasets, experiments, analytics, notifications and settings. Each feature owns page-specific interaction and view state. src/shared contains domain types and constants, a Promise-based API abstraction, sample metadata, typed state hooks, and reusable presentation elements. The application shell composes routes and navigation, while src/app/store.ts defines global slices, selectors and asynchronous thunks.


### Container and presenter pattern
Feature components such as Datasets and Experiments act as containers: they select Redux data, manage forms, issue commands and interpret asynchronous outcomes. Generic Modal, PageHeading, EmptyState, Loading, ErrorPanel, Pill and StatCard components are presenters that receive props and do not import domain slices. Local input and filtering state remains in feature components; only state shared across the application is lifted to Redux.


### Data and dependency direction
The user interacts with a route-level feature. The feature calls typed Redux dispatch, which runs an asynchronous thunk, which invokes the shared API service. The API reads or writes browser storage and resolves or rejects a Promise. Redux reducers update status and entity collections; subscribed features re-render via selectors. Notifications form an independent slice. This design avoids importing an experiments page into dashboard or notifications.


## 3. Global State, Asynchrony and Communication


### Predictable state transitions
Each data entity domain maintains a status such as idle, loading, succeeded or failed, together with an error field. createAsyncThunk provides pending, fulfilled and rejected lifecycle actions. When a request begins, the reducer sets loading and clears stale errors. On success it adds or replaces domain objects. On rejection it records a readable error that the interface exposes in an inline panel or form message.


### Mock service behavior
The service introduces bounded artificial latency and persists dataset and experiment metadata to localStorage. A Settings toggle activates an intentional API failure path, allowing an evaluator to reload feature pages, see a recoverable error state, disable the failure and retry. Mutations also produce error notifications. This is a deterministic demo contract rather than a production REST service.


### Cross-feature communication
Starting an experiment illustrates the communication requirement. The Experiments container dispatches a runExperiment thunk. Once fulfilled, its slice receives a new experiment, so the Dashboard count and recent-activity list change, and the Analytics comparison recomputes. The container separately dispatches a success notification, which updates the topbar unread indicator and activity center. The features are otherwise independently structured.


### Persistence and session behavior
Datasets and experiments are kept locally in the browser. Notification history, profile and settings also persist across reloads. Demonstration login persists only for the browser session through sessionStorage. This is not authentication, access control, encryption or a multi-user database, and the report does not treat it as such.


## 4. Functional Features and Interface Evaluation


### Dataset module
The dataset catalog supports domain classification (network, IoT sensors, system logs or tabular records), searchable metadata, record and feature counts and a percentage anomaly-rate descriptor. The creation form validates its required fields and numeric bounds. No raw input files are uploaded at this stage.


### Experiment module
The experiment workflow associates an algorithm with a dataset and a named evaluation run. It covers Isolation Forest, Local Outlier Factor, One-Class SVM, Autoencoder and DBSCAN as algorithm labels. In the prototype, submitted runs return calculated but synthetic metrics from a fixed algorithm/dataset mapping. The form displays progress and failures and logs the corresponding notification.


### Analytics and component evaluation
Comparative Analysis averages the selected metric over matching completed runs, supports dataset filtering and exports demonstration CSV. The page also documents four prospective ablation dimensions: preprocessing, feature representation, detector configuration and decision thresholding. The latter is a research plan, not an implemented experimental engine; reliable ablations require holding all other conditions fixed.


### UI quality and accessibility
The application uses responsive grids, a mobile navigation drawer, clear empty/loading/error states, text labels for inputs, semantic tables and dialog roles, and readable contrast. Icons supplement text rather than replacing key status labels. System messages are centrally accessible. Keyboard and screen-reader auditing should be expanded as a later automated QA activity.


## 5. Architectural Comparison, Limitations and Risks


### Comparison with Context and useReducer
React Context with useReducer would reduce dependencies for a small, static application. However, the need to coordinate datasets, experiments, analytics and notifications would involve several providers or custom shared contexts. Async request lifecycle tracking and error propagation would require extra custom code. Redux Toolkit adds an explicit store and action conventions but avoids ad hoc state mutation and gives the coursework a demonstrable global update path.


### Comparison with page-centric architecture
A page-centric design could place fetch calls, storage access, form logic and rendering in each route. It is quick for a prototype with isolated screens but can produce duplicated async states, difficult refactoring and fragile feature interactions. Feature-based boundaries and shared services provide a more maintainable foundation for adding real backend adapters and new algorithm evaluation views.


### Known trade-offs
The current store file collects several slice definitions and can grow unwieldy. As module complexity increases, slices and selectors should be moved into their owning features; route-level code splitting and RTK Query should replace manual request wiring where appropriate. Browser storage has size and concurrency limits; demo login offers no real security; form fields lack server-side validation; and the prototype currently has no automated browser integration tests.


### Scientific validity concerns
A real comparative study requires representative datasets, consistent preprocessing, known labels or appropriate unsupervised criteria, fixed train/test partitions, repeated trials with recorded random seeds, threshold calibration, confidence intervals and explicit runtime/hardware measurements. For heterogeneous data, compatibility and representation differences should be documented. The frontend cannot substantiate claims about algorithm superiority without such evidence.


## 6. Validation, Deliverables and Development Roadmap


### Verification strategy
The repository includes TypeScript type checking and a production build script. A GitHub Actions workflow installs npm dependencies, runs type checking and builds the Vite bundle on pushes and pull requests. The interface also exposes manual verification paths for successful data retrieval, form submission, cross-component updates and simulated API failure. Because package downloads are unavailable in the artifact generation environment, a local production build of this AnomalyLab revision was not executed here; it must be run using the documented commands or confirmed by CI.


### Repository deliverables
Source files are grouped under src/features, src/app and src/shared. README documents installation, execution, the demo login, how to reproduce failure handling and the scientific limitations. docs/architecture.svg visualizes the dependency and data-flow relationships. docs/architecture.md explains the patterns, strengths and trade-offs. docs/defense.md supplies a timed oral demonstration and likely defense questions. This report is provided in Markdown, DOCX and PDF form.


### Near-term development plan
For the next coursework iteration, add automated reducer/component tests, route-level lazy loading, improved empty states, accessible modal focus management and user-controlled chart preferences. Replace the simulated service only after a verified API contract exists, and retain explicit labels distinguishing synthetic from measured values.


### Dissertation extension
A research backend could use FastAPI with scikit-learn, PyOD and PyTorch where methodologically appropriate. Each experiment should record dataset fingerprint, transformation pipeline, model version, configuration, threshold strategy, random seeds, measured CPU and memory usage, and uncertainty estimates. A dedicated component-analysis interface could compare controlled ablation variants and export traceable result sets. That future implementation is separate from the present frontend assignment.


### Conclusion
AnomalyLab satisfies the architectural intent of Assignment 1 through modular feature ownership, shared presentation/service boundaries, predictable global updates, asynchronous lifecycle handling and explicit cross-feature notifications. Its scientific scope is intentionally restricted to an illustrative prototype to avoid unsupported empirical claims.
