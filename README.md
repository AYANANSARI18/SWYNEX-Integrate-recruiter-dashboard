# Recruiter Dashboard (SWYNEX Task 03)

React dashboard with status filters and a review screen, connected to the Task 02 Express API. All data is **synthetic**.

## Run

Needs Node.js 22.12 or newer.

    npm install
    npm test
    npm start

Then open `http://localhost:3000`.

## Tools

React, Vite, Express, Vitest and Testing Library.

## Original-to-output workflow

```mermaid
flowchart LR
    A[data/practice-data.csv] --> B[Express API]
    B -->|GET| C[React dashboard]
    C -->|PATCH| B
    D[Tests] --> E[output/validation-results.csv]
```

## Features

- Status filters with counts (filtered in the browser after one GET request)
- Review screen with all supplied fields
- Recruiter can move pending to open, then open to closed
- Viewer is read-only

## Assumptions

1. Workflow and permissions are the same as Tasks 01 and 02.
2. The "View as" menu simulates login.

## Limitations

- Login is simulated and is not secure.
- Data is kept in memory and resets when the server restarts.
- `submitted_date` values are placeholder text and are shown unchanged.
- Tests run in a simulated browser (jsdom), so the visual layout needs a manual check.
- No pagination.
