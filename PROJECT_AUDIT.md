# Phase 1: Repository Audit Report — PrepGo

## 1. Project Background & Context
- **Project Topic**: PrepGo — An Integrated Placement Preparation and Career Readiness Platform
- **Academic Context**: B.Tech CSE Final Year Major Project (Session 2026–27), Department of Computer Engineering & Applications
- **Group No.**: 165
- **Group Members**:
  - Anshika (Database)
  - Gita Kaushik (Frontend)
  - Kaushal Kumar Prajapati (Backend)
  - Kritika Mishra (Frontend)
  - Sagar Mishra (Backend)
- **Project Supervisor**: Ms. Ruchi Talwar, Technical Trainer

## 2. Repository Initial State Audit
- **Working Directory**: `f:\MJ-165`
- **Git Status**: Initial repository initialized on branch `kaushal` tracking `https://github.com/kaushalprajapati04/MJ-165.git`.
- **Existing Source Files**: Only an empty initial commit with a bare README. No existing backend or frontend codebase was present yet.
- **Environment Capabilities**:
  - Node.js: `v24.21.0`
  - npm: `11.19.0`
  - Git: Configured and working
  - Visual Assets Available: High-resolution screenshots of the exact Dark & Light mode Landing pages, Desktop & Mobile Login/Register designs, ER Diagram, Platform Architecture overview, Resume Builder UI, and ATS Checker UI, plus the official PrepGo Rocket/Laptop logo.

## 3. Architecture & Implementation Strategy
To deliver a production-grade, full-stack application that meets 100% of the specifications and acceptance criteria:
1. **Frontend (`frontend/`)**:
   - Modern Vite + React 18 SPA.
   - Tailwind CSS with customized PrepGo brand color palette:
     - Primary Dark `#032B2C`, Dark BG `#02191F`, Deep Teal `#006D63`, Primary Teal `#00BFA5`, Secondary Teal `#14D4B5`, Pink `#FF287A`, Orange `#FF9E19`, Yellow `#FFD21F`, Light BG `#F8FAFC`.
   - Lucide React icons, Lucide icons matching all screenshots.
   - React Router v6 with public layouts, protected authenticated layouts, and full responsive mobile drawer & sidebar.
   - Theme toggle (Dark / Light Mode) persisting across pages and sessions in localStorage.
   - Complete modules: Landing, Login, Register, Forgot Password, Dashboard Overview, Coding Practice (with in-browser/sandboxed executor & test cases), SQL Practice (with interactive SQL engine & table viewer), Aptitude Practice (timed MCQs, review, explanations), Interview Prep (categorized QA bank, bookmarks, tips), Mock Interviews (multi-step technical/HR simulation with scoring & feedback), Company Prep (TCS, Infosys, Google, Amazon, etc. with recruitment processes & interview experiences), Resume Builder (customizer, 6 templates, live preview, PDF export), ATS Checker (file/text upload, keyword extraction, scoring breakdown, suggestions, history), Application Tracker (Kanban & List views, status management, analytics), Notes & Documents (rich notes, tags, document uploads), Progress & Streaks (heatmaps, streak calculation, unlocked achievements), Notifications center, and User Profile.

2. **Backend (`backend/`)**:
   - Node.js + Express.js REST API.
   - Architecture: `config` -> `models` -> `validators` -> `middleware` -> `controllers` -> `routes` -> `services`.
   - MongoDB with Mongoose: Full schemas corresponding to the project ER diagram (Users, UserProgress, CodingQuestions, UserSolutions, SQLQuestions, SQLAttempts, AptitudeQuestions, AptitudeAttempts, InterviewQuestions, InterviewProgress, MockInterviews, Resumes, ATSAnalysis, Companies, Applications, Notes, Documents, UserActivity, Achievements, Notifications).
   - Database Connection: Seamless support for both MongoDB Atlas (via `MONGODB_URI`) and autonomous fallback (via `mongodb-memory-server` or local URI) for zero-friction standalone development and testing.
   - Authentication: JWT authentication, bcrypt password hashing, input validation, role checks, forgot-password token flow, and protected routes.
   - Sandboxed Execution:
     - In-platform coding evaluation engine with test case validation, memory/time limits, and support for JavaScript/Python/C++/Java algorithms.
     - Isolated SQL engine executing queries against sandbox in-memory SQLite/relational tables with safe read-only rules preventing destructive SQL against app database.
     - ATS resume parser evaluating keywords, section completeness, formatting, and relevance against optional job descriptions.
   - Comprehensive seed scripts to populate the question banks:
     - 250+ Pattern-wise Coding Questions
     - 50+ SQL Practice Questions
     - 150+ Interview Questions across CS & HR
     - Aptitude Question Sets (Quant, Logical, Verbal, DI)
     - Top Tier tech companies (TCS, Infosys, Wipro, Accenture, Google, Microsoft, Amazon, etc.)

3. **Status**: Phase 1 complete. Proceeding to Phase 2 (Architecture Documentation) and Phase 3 (Foundation Setup).
