# Grant Thornton L&D (Learning & Development) Platform

A comprehensive React-based Learning & Development management platform built with Vite, React Router, Tailwind CSS, and Recharts.

## Features

### 7 Main Screens

1. **Dashboard** — KPI overview, training calendar, master Gantt chart, revenue tracking, and activity feed
2. **Projects** — Manage all L&D projects with full CRUD operations
3. **Project Detail** — Deep dive into individual projects with phase Gantt charts and session-level timelines
4. **Trainer Hub** — Track trainer assignments, utilisation rates, and availability matrix
5. **CRM Pipeline** — Kanban-based lead management with 3 stages (Normal → Hot → Closed)
6. **Training Calendar** — Monthly calendar view of all scheduled training sessions
7. **MIS & Reports** — Revenue pipeline, client lifecycle, reporting metrics, change log, and Excel export

### Key Components

- **Master Gantt Chart** — Visual representation of all projects across April timeline
- **Project Phase Gantt** — Breakdown of 5 delivery phases per project (Scoping → Closure)
- **Session-Level Gantt** — Day-by-day view of training sessions within a project
- **Role-Based Access Control (RBAC)** — 4 roles: Admin, Manager, Trainer, Viewer
- **Excel Export** — Multi-sheet .xlsx export with all MIS data
- **Change Log** — Complete audit trail of all system changes with timestamps and actors

### Dummy Data

- **6 Trainers** with specialisations
- **5 Clients** — TCS, HDFC, Infosys, Reliance, Mahindra
- **5 Active Projects** for April 2025 with full project details
- **12 Training Sessions** scheduled throughout the month
- **8 Leads** at various stages of the pipeline
- **Revenue Data** — Jan–Jun projections with actual values

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The `dist` folder is ready for deployment to Netlify or Vercel — just upload the contents.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Shared UI components
│   ├── Button.jsx
│   ├── Modal.jsx
│   ├── Badge.jsx
│   ├── KPICard.jsx
│   ├── Table.jsx
│   ├── MasterGantt.jsx
│   ├── ProjectGantt.jsx
│   ├── SessionGantt.jsx
│   ├── Sidebar.jsx
│   └── Topbar.jsx
├── pages/              # Screen/page components
│   ├── Dashboard.jsx
│   ├── Projects.jsx
│   ├── ProjectDetail.jsx
│   ├── TrainerHub.jsx
│   ├── CRMPipeline.jsx
│   ├── Calendar.jsx
│   └── MIS.jsx
├── context/           # Global state & RBAC
│   └── AppContext.jsx
├── utils/            # Helper functions
│   └── excelExport.js
├── assets/           # Images (logo)
├── App.jsx           # Router setup
├── main.jsx          # Entry point
└── index.css         # Global styles
```

## Design

- **Brand Color**: GT Purple `#6B2D8B`
- **Dark Sidebar**: Navy `#1A0A2E`
- **Background**: Light Grey `#F7F7F8`
- **Font**: Inter (from Google Fonts)
- **UI Library**: Tailwind CSS v4 + custom components
- **Charts**: Recharts for revenue trends

## Role-Based Features

### Admin
- Full access to all screens
- Can create/edit projects and leads
- Can override status changes
- Can edit revenue budgets
- Can download MIS Excel export
- Trainer Hub access

### Manager
- Access to Projects, CRM, Trainer Hub, Calendar, MIS
- Can create/edit projects and sessions
- Cannot edit budgets or access some admin features
- Can download MIS Excel export

### Trainer
- View-only dashboard and calendar
- See own assignments
- View personal project tasks
- Limited to own training data

### Viewer
- Read-only dashboard and calendar
- No editing capabilities
- Minimal data access

## Key Features

### Dynamic State Management

All data is stored in React Context (`AppContext`) with full end-to-end reactivity:
- Add a project → appears in dashboard Gantt, projects list, and trainer hub
- Close a lead → auto-creates a project
- Update trainer → reflects in availability matrix
- All changes logged in the change log with full audit trail

### Gantt Charts (Custom SVG)

- **Master Gantt**: All projects across April timeline, color-coded by status
- **Project Gantt**: 5 phases per project with completion percentages
- **Session Gantt**: Individual training sessions with duration tracking

### Forms & Validation

- Project creation with client/trainer selection
- Lead management with source tracking
- Session scheduling with duration and location
- Budget editing (Admin only)
- Inline validation and user feedback

### Excel Export

Downloads a multi-sheet `GT_LnD_MIS_April2025.xlsx` with:
- Revenue Pipeline (monthly budget vs. actual)
- Projects (full project data)
- Leads (pipeline status)
- Sessions (training schedule)
- Change Log (audit trail)

## Deployment

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify (drag & drop or use CLI)
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Vercel

1. Connect your GitHub repo to Vercel
2. Vercel auto-detects Vite and sets up the build
3. Deploy with one click

### Other Hosts

Any static hosting (GitHub Pages, Firebase, S3, etc.) works — just upload the `dist` folder contents.

## Technology Stack

- **Frontend**: React 19 + Vite
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Excel Export**: SheetJS (XLSX)
- **Icons**: Lucide React
- **State**: React Context + Hooks

## Browser Support

Works on all modern browsers (Chrome, Firefox, Safari, Edge). Responsive design for mobile and tablet.

## Notes

- All data is in-memory; refresh clears the data (add a database backend to persist)
- The 4 Gantt charts are custom-built SVG components, not third-party libraries
- Change log is automatically populated on every state mutation
- Role switcher is in the top-right corner for testing different access levels
