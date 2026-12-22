# Assignment 3: routing and access diagram

```mermaid
flowchart TD
  A[HashRouter and shared Shell] --> B[Route tree with lazy modules]
  B --> C[Dashboard / Datasets / Experiments]
  B --> D[Performance / Application]
  B --> E[roles nested layout]
  E --> F[roles index]
  E --> G[roles/:role dynamic parameter]
  B --> H{Settings permission?}
  H -->|Administrator| I[Settings]
  H -->|Denied| J[Access denied]
  K[Redux async thunks] --> L[Loading / Success / Error]
  C --> K
```

## Role specification

| Action | Administrator | Manager | Regular User |
|---|---|---|---|
| View research | Yes | Yes | Yes |
| Create datasets | Yes | Yes | No |
| Run experiments | Yes | Yes | No |
| Submit applications | Yes | Yes | Yes |
| Manage settings | Yes | No | No |
| Manage users | Yes | No | No |

**Security note:** frontend-only role simulation; backend must enforce real permissions.
