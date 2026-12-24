# TalentTrail Frontend

React 19 frontend for the TalentTrail recruitment and applicant tracking system.

## Features

- Role-based candidate, HR, interviewer, and administrator screens
- Job discovery and application management
- HR recruitment dashboard and analytics
- Interview scheduling and scorecard workflows
- Bootstrap 5 responsive interface

## Run Locally

```powershell
npm install
npm run dev
```

The frontend runs in demo mode by default and stores demo changes in browser
local storage, so the Spring Boot backend and MySQL database are not required.
Set `VITE_DEMO_MODE=false` to use `http://localhost:8080/api` instead.

## Build

```powershell
npm run build
npm run preview
```

See the repository root `README.md` for full setup, database configuration,
backend startup, API notes, and team information.
