# Veritas SchoolOS — School Management Website

Designed and engineered by **Alstyne Victor K. Arthur**, **Veritas SchoolOS** is a bespoke, full-stack School Management Web Application built with **React 19**, **Node.js**, and **Express 5**.

Unlike generic admin templates, Veritas SchoolOS uses an **Academic Editorial Design System**—pairing deep forest-emerald navigation, warm ivory surfaces, burnished gold accents, and classic serif display typography (`Playfair Display` / `Baskerville`) with crisp sans-serif data tables for effortless all-day readability.

## Screenshots

| Student Records | Daily Attendance | Examinations & Grading |
| :---: | :---: | :---: |
| ![Student Records](docs/screenshots/student-records.png) | ![Daily Attendance](docs/screenshots/attendance.png) | ![Examinations](docs/screenshots/examinations.png) |

*(Save the 3 PNG screenshots into `docs/screenshots/` to display them automatically on GitHub.)*

## Core Modules

1. **Student Records (`/records`)**
   - Enroll new students with Admission No, Grade & Section, House affiliation (*Emerald, Sapphire, Amber, Crimson*), and Parent/Guardian contact details.
   - Instant live search and grade-level filtering with inline record management.

2. **Daily Attendance (`/attendance`)**
   - Date-wise and Grade/Section-wise roll call.
   - One-click interactive status toggles (`Present`, `Absent`, `Late`, `Excused`) with live daily attendance percentage calculation.

3. **Examinations & Report Cards (`/examinations`)**
   - Term-based marks entry across core K–12 subjects (English Literature, Mathematics, Science, Computer Science, Social Studies).
   - Automatic total, percentage, letter grade (`A+` through `F`), and performance remark computation, plus a clean Report Card view.

## Architecture & Tech Stack

- **Frontend:** React 19, Vite 6, Editorial CSS Design Token System (`src/styles/theme.css`)
- **Backend:** Node.js (LTS), Express 5 RESTful API
- **Persistence:** Zero-config JSON datastore (`backend/data/school-db.json`) for instant local execution + relational `database/schema.sql` (T-SQL / SQL Server ready) for production scaling.

## Quick Start (Runs in Under 60 Seconds)

### 1. Start the Backend API
```bash
cd backend
npm install
npm run dev
```
Runs on `http://localhost:5050`.

### 2. Start the Frontend Website
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Opens at `http://localhost:5173`.

## Project Structure
```text
veritas-school-management/
├── backend/
│   ├── data/
│   │   └── school-db.json       # Auto-loaded persistent local database
│   ├── routes/
│   │   ├── students.js          # Student Records CRUD API
│   │   ├── attendance.js        # Roll Call & Attendance API
│   │   └── examinations.js      # Exam Marks & Grading API
│   ├── utils/store.js           # Safe atomic JSON storage helper
│   ├── server.js                # Express 5 server entry point
│   └── package.json
├── database/
│   └── schema.sql               # Optional SQL Server production schema
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── StudentRecords.jsx
│   │   │   ├── AttendancePage.jsx
│   │   │   └── ExaminationsPage.jsx
│   │   ├── services/api.js      # Centralized Fetch wrapper
│   │   ├── styles/theme.css     # Bespoke Forest-Emerald & Ivory Design System
│   │   ├── App.jsx              # Main layout shell & top navigation
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── .gitignore
├── LICENSE
└── README.md
```
