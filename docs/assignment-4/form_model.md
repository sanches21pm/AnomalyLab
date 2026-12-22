# Assignment 4: research application data model

```mermaid
flowchart TD
  A[Step 1: applicant and project] --> B[Step 2: dataset metadata]
  B --> C[Step 3: algorithms and collaborator array]
  C --> D[Step 4: review and declaration]
  A --> E[Project-code availability: debounced mock API]
  B --> F{Personal data?}
  F -->|Yes| G[Consent handling description required]
  F -->|No| H[No extra field]
  C --> I[At least one algorithm and collaborator]
  D --> J{Zod schema valid?}
  J -->|Yes| K[Save local demo application and notify]
  J -->|No| L[Inline errors; no submission]
```

## Data model

- `applicant`, `email`, `projectCode`, `projectTitle`: required strings.
- `domain`: one of four heterogeneous data domains.
- `recordEstimate`: positive integer of at least 2,000.
- `usePersonalData`: boolean controlling conditional `consentDetails`.
- `algorithms`: nonempty string array.
- `collaborators`: dynamic array of `{ name: string }` objects.
- `accepted`: must be true to submit.

Client-side uniqueness is demonstrative only. A real service must enforce uniqueness and validation on the server.
