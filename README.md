# PrepGo — An Integrated Placement Preparation and Career Readiness Platform

[![B.Tech CSE Major Project](https://img.shields.io/badge/B.Tech%20CSE-Major%20Project%202026--27-00BFA5?style=for-the-badge)](file:///f:/MJ-165)
[![Group](https://img.shields.io/badge/Group-165-FF287A?style=for-the-badge)](file:///f:/MJ-165)
[![Frontend](https://img.shields.io/badge/Frontend-React%20%7C%20Vite%20%7C%20Tailwind-006D63?style=for-the-badge)](file:///f:/MJ-165/frontend)
[![Backend](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-032B2C?style=for-the-badge)](file:///f:/MJ-165/backend)
[![Database](https://img.shields.io/badge/Database-MongoDB%20%7C%20Mongoose-FF9E19?style=for-the-badge)](file:///f:/MJ-165/DATABASE_DESIGN.md)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](file:///f:/MJ-165/LICENSE)

> **Tagline:** *Prepare • Practice • Get Placed*  
> **Institution:** Department of Computer Science & Engineering  
> **Project Group:** Group No. 165 (B.Tech CSE Final Year Major Project, 2026–2027)  
> **Faculty Supervisor:** Ms. Ruchi Talwar (Assistant Professor, CSE)  
> **Project Members:**  
> - **Kaushal Sharma** — Full-Stack Architecture, Backend & Database Lead  
> - **Keshav Bansal** — Frontend UI/UX, Component Architecture & Interactive Systems  
> - **Mohd Rehan** — Sandboxed Runners (Code & SQLite), Resume & ATS Evaluation Engines  

---

## 📌 1. Project Overview & Motivation

College students, fresh graduates, and tech job seekers currently endure severe context switching across disjointed websites:
- LeetCode / HackerRank for coding
- SQLZoo / LeetCode SQL for queries
- IndiaBIX for quantitative and logical aptitude
- Glassdoor / AmbitionBox for company recruitment patterns
- Overleaf / ReactiveResume for resume building
- Jobscan for ATS checking
- Notion / Excel for tracking applications and maintaining revision notes

**PrepGo** is an enterprise-grade, integrated placement preparation workspace bringing all twelve preparation pillars into one unified, cohesive web platform with personalized learning paths, interactive sandboxed execution, real-time analytics, and automated progress streak calculation.

---

## 🚀 2. Architecture & Design System

PrepGo is built using a modern **Three-Tier Architecture**:
1. **Client Layer (SPA)**: React 18, Vite, React Router 6, Tailwind CSS, Lucide React icons, and Canvas/PDF exporters.
2. **Application Layer (REST API)**: Node.js, Express, JWT Authentication, Sandboxed Code Runner (isolated VM), WebAssembly SQLite (`sql.js`) in-memory query engine, and weighted ATS document parser.
3. **Data Layer**: MongoDB with 19 comprehensive Mongoose schemas conforming strictly to the project ER diagram, backed by an autonomous embedded in-memory database fallback for effortless local development and native MongoDB Atlas support in production.

### Brand Design Tokens
- **Dark Background**: `#02191F`
- **Primary Dark**: `#032B2C`
- **Deep Teal**: `#006D63`
- **Primary Teal**: `#00BFA5`
- **Secondary Teal**: `#14D4B5`
- **Pink Accent**: `#FF287A`
- **Orange Accent**: `#FF9E19`
- **Yellow Accent**: `#FFD21F`
- **Light Background**: `#F8FAFC`
- **Text Dark**: `#17313C`

Both **Dark Mode** and **Light Mode** are fully supported, stored in local storage, and dynamically reflected across all 12 modules.

---

## 🛠️ 3. Complete Feature Modules (The 12 Pillars)

| # | Module | Key Features & Implementation |
|---|---|---|
| 1 | **Coding Practice** | **250+ pattern-wise questions** (Two Pointers, Sliding Window, DP, Trees, Graphs). In-browser code editor with syntax highlighting, custom test cases, isolated sandboxed Node.js runner, runtime execution stats (time & memory), and submission history. |
| 2 | **SQL Practice** | **52 interactive relational database questions** (Basic SELECT, Joins, Window Functions, Aggregations). Powered by isolated WebAssembly SQLite (`sql.js`) sandboxes initialized with schema and seed data on the fly. Zero security risks to production DB. |
| 3 | **Aptitude Practice** | Topic-wise timed MCQ assessments covering Quantitative Aptitude, Logical Reasoning, and Verbal Ability. Features live countdown timers, question navigation palette, instant scoring, and detailed step-by-step explanations. |
| 4 | **Interview Preparation** | **155 categorized questions** covering Core CS (Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks) and HR/Behavioral questions with the STAR method framework, sample answers, and bookmarking. |
| 5 | **Mock Interviews** | AI-guided simulated interview assessments across Technical, HR, Behavioral, and System Design tracks. Evaluates response clarity, confidence, and keyword relevance to provide quantified scoring and actionable improvement feedback. |
| 6 | **Company Preparation** | In-depth company intelligence profiles for Tier-1 and product/service tech giants (TCS, Infosys, Wipro, Amazon, Google). Detailed recruitment process stages, eligibility criteria, online test patterns, and real interview experiences. |
| 7 | **Resume Builder** | Interactive WYSIWYG resume builder with **6 professional templates** (Modern Teal, Minimalist, Executive Slate, Creative Coral, Technical Clean, Professional Classic). Dynamic section management and one-click A4 PDF export using `html2canvas` + `jspdf`. |
| 8 | **ATS Resume Checker** | Upload or paste resumes for explainable scoring (0–100) broken down into Keyword Optimization, Quantifiable Impact, Formatting & Structure, and Essential Sections, with missing keyword highlights and actionable recommendations. |
| 9 | **Application Tracker** | Interactive Kanban board and tabular pipeline tracker with stages (*Wishlist*, *Applied*, *Online Assessment*, *Interview*, *Offered*, *Rejected*). Log compensation, test dates, notes, and direct links. |
| 10 | **Notes & Revision Documents** | Rich markdown note-taking workspace with category tags, document uploads, bookmarking, pinning, and instant search for last-minute placement revisions. |
| 11 | **Progress & Streaks** | Automated streak computation (current & longest streaks), 30-day preparation activity heatmap, module mastery progress bars, and gamified achievement badges (*First Code*, *SQL Apprentice*, *Streak Master*, *Interview Ace*). |
| 12 | **Personal Dashboard** | Central command center with dynamic Preparation Index Gauge, quick-launch widgets, aggregated metrics, recent submissions, upcoming application milestones, and activity history. |

---

## 📦 4. Directory Structure

```
MJ-165/
├── backend/
│   ├── data/                   # 250 coding, 52 SQL, 155 interview, aptitude & company seeds
│   ├── scripts/                # Database seed script (seed.js)
│   ├── src/
│   │   ├── config/             # Database connection & memory fallback (database.js)
│   │   ├── controllers/        # 13 REST controllers (auth, coding, sql, ats, etc.)
│   │   ├── middleware/         # auth.middleware.js, error.middleware.js
│   │   ├── models/             # 19 Mongoose Models matching ER diagram
│   │   ├── routes/             # Express API routes
│   │   ├── services/           # codeRunner.service.js, sqlRunner.service.js, atsScanner.service.js
│   │   └── utils/              # JWT token generator, activity & streak calculator
│   ├── tests/                  # run-tests.js automated suite (11/11 passed)
│   ├── .env                    # Environment variables
│   ├── package.json
│   └── server.js               # Express application entry point
├── frontend/
│   ├── public/                 # Static assets and logo.svg
│   ├── src/
│   │   ├── assets/             # Brand logos and banners
│   │   ├── components/         # Common UI components (Logo, ThemeToggle)
│   │   ├── context/            # AuthContext.jsx, ThemeContext.jsx
│   │   ├── layouts/            # PublicLayout.jsx, DashboardLayout.jsx
│   │   ├── pages/
│   │   │   ├── dashboard/      # All 12 preparation module pages
│   │   │   └── public/         # Home.jsx, Login.jsx, Register.jsx, ForgotPassword.jsx
│   │   ├── services/           # api.js (Axios with auto JWT injection)
│   │   ├── App.jsx             # React Router configuration
│   │   ├── index.css           # Tailwind design tokens and custom styles
│   │   └── main.jsx            # React root mount
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── API_DOCUMENTATION.md        # Complete REST API reference
├── DATABASE_DESIGN.md          # 19 Mongoose schemas & ER diagram mapping
├── DEVELOPMENT_PROGRESS.md     # Engineering phase-by-phase tracker
├── PROJECT_ARCHITECTURE.md     # System design & architecture details
├── PROJECT_AUDIT.md            # Initial repository inspection
├── SECURITY_NOTES.md           # Security safeguards & sandboxing documentation
├── TESTING_REPORT.md           # Automated & manual test verification report
└── README.md                   # Project overview & documentation
```

---

## ⚙️ 5. Getting Started & Installation

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm (v9.0.0 or higher)
- Optional: MongoDB Community Server or MongoDB Atlas account (if not configured, an embedded in-memory MongoDB engine starts automatically for seamless local development!)

### 1. Clone the Repository
```bash
git clone https://github.com/your-repo/prepgo.git
cd MJ-165
```

### 2. Configure Backend Environment
Navigate to `backend/` and verify `.env`:
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=prepgo_super_secure_jwt_secret_key_2026_group165
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```
*(Optional: set `MONGODB_URI=mongodb+srv://...` to connect to MongoDB Atlas; otherwise the embedded database activates automatically).*

### 3. Seed Database Bank
Populate the database with all 250+ coding questions, 52 SQL questions, 155 interview questions, aptitude tests, companies, and the demo student user:
```bash
cd backend
node scripts/seed.js
```

### 4. Run the Backend API Server
```bash
cd backend
npm run dev
```
The backend starts at `http://localhost:5000`. Health check: `http://localhost:5000/api/health`.

### 5. Run the Frontend Client
In a separate terminal:
```bash
cd frontend
npm run dev
```
The frontend starts at `http://localhost:5173`.

---

## 🔑 6. Demo Placement Student Account

To immediately explore the dashboard with pre-populated progress, test submissions, and activity:

- **Email:** `kaushal@prepgo.edu`
- **Password:** `Password123!`

*(You can also register a brand-new student account or use the password reset workflow).*

---

## 🧪 7. Automated Test Suite

Run the end-to-end automated integration tests:
```bash
cd backend
node tests/run-tests.js
```

**Test Results:**
```
✓ PASS: Health Check API returns 200 OK
✓ PASS: Auth Login returns JWT token
✓ PASS: Duplicate registration is prevented (400)
✓ PASS: Protected /api/auth/me works
✓ PASS: Dashboard overview returns calculated metrics
✓ PASS: Coding API loads 250+ questions
✓ PASS: Sandboxed Code Runner executes correctly
✓ PASS: SQL API loads 50+ questions
✓ PASS: SQL sandbox executes relational query safely
✓ PASS: ATS analysis evaluates resume and generates explainable score
✓ PASS: Global Search returns matched items across modules

Test Summary: 11 Passed, 0 Failed.
```

---

## 🔒 8. Security & Sandboxing Architecture

1. **Sandboxed Code Execution**: User-submitted JavaScript algorithms are executed inside an isolated Node.js `node:vm` context with strict timeouts (2000ms), restricted memory access, and stripped global access (`process`, `fs`, `child_process`, `require` are deleted from context).
2. **Safe SQL Execution**: Queries are executed using WebAssembly SQLite (`sql.js`) in ephemeral memory instances. The host database is completely isolated from any student DDL/DML statements.
3. **Password Security**: Passwords are cryptographically salted and hashed using `bcryptjs` with 10 salt rounds.
4. **JWT Authentication**: Industry-standard JSON Web Tokens with authorization headers and token expiry.
5. **Rate Limiting & Security Headers**: Integrated `helmet`, `cors`, and `express-rate-limit` to prevent brute force and cross-origin attacks.

---

## 👥 9. Academic Project Credits

**B.Tech CSE Major Project Session 2026–2027**  
**Group No. 165**  
- **Kaushal Sharma**
- **Keshav Bansal**
- **Mohd Rehan**  
**Supervisor:** Ms. Ruchi Talwar (Assistant Professor, Department of Computer Science & Engineering)
