# Separate submission packages

AnomalyLab implements Assignments 1–6 in a shared frontend project. Each assignment has a separate assessment focus and its own 5–7 page report, evidence references and defense.

| Assignment | Theme | Report |
|---|---|---|
| 1 | Modular architecture | [A1 report](../docs/Technical_Report.pdf) |
| 2 | Profiling and optimization | [A2 report](../docs/assignment-2/Technical_Report.pdf) |
| 3 | Async data, nested routing and three roles | [A3 report](../docs/assignment-3/Technical_Report.pdf) |
| 4 | Research application wizard, Zod validation | [A4 report](../docs/assignment-4/Technical_Report.pdf) |
| 5 | Vitest/MSW/Playwright tests | [A5 report](../docs/assignment-5/Technical_Report.pdf) |
| 6 | Design system, CI, Next.js SSG | [A6 report](../docs/assignment-6/Technical_Report.pdf) |

The submission ZIPs are provided as separate download artifacts in ChatGPT; they are not stored as Git objects here. Each ZIP contains the complete app, the assignment report and explicit upload directions.

CI run: https://github.com/sanches21pm/AnomalyLab/actions/runs/51189833921

Academic caveats: A2 lacks independently captured React DevTools baseline-versus-optimized screenshots and repeated controlled measurements; A5 has 90.9% scoped branch coverage, not verified >=80% whole-app branch coverage. Demo frontend authentication is not server-grade security. Synthetic anomaly metrics are not research results. All assignments require individual oral defense.
