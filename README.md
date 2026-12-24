# TalentTrail Frontend

TalentTrail is a React-based recruitment and applicant tracking system frontend. It supports candidate job discovery, application tracking, HR workflows, interviewer dashboards, and role switching.

## Technology Stack

- React 19
- Vite
- React Router
- Bootstrap 5
- Bootstrap Icons
- Recharts
- Axios

## Demo Mode

The frontend runs in demo mode by default. It does not require the Spring Boot backend or MySQL database.

- Demo jobs, applications, interviews, users, and analytics are built into the frontend.
- Changes are saved in browser local storage.
- Clearing browser local storage restores the default demo data.

To connect the frontend to the backend instead, set:

```text
VITE_DEMO_MODE=false
```

The backend API must then run at `http://localhost:8080/api`.

## Getting Started

Requirements:

- Node.js 18 or newer
- npm

Install dependencies:

```powershell
cd frontend
npm install
```

Start the development server:

```powershell
npm run dev
```

Open `http://localhost:5173` in a browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build locally |

## Demo Roles

Use the role switcher or the login screen to open a demo role:

- HR Recruiter
- Candidate
- Interviewer
- Administrator

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── api/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   └── styles/
├── index.html
├── package.json
└── vite.config.js
```

## Production Build

```powershell
npm run build
npm run preview
```
