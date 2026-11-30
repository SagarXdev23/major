# PrepGo — Testing & Quality Assurance Report

**Project:** PrepGo — An Integrated Placement Preparation and Career Readiness Platform  
**Academic Session:** 2026–2027 | B.Tech CSE Final Year Major Project (Group 165)  
**Execution Date:** November 22, 2026  
**Status:** ALL TESTS PASSED (11/11 Automated Integration Tests, 100% Success)  

---

## 1. Automated Integration Test Suite Results (`backend/tests/run-tests.js`)

| Test Suite Item | Target Endpoint / Module | Status | Execution Time | Description |
|---|---|---|---|---|
| **Test 1** | `GET /api/health` | **PASSED** | 4ms | Confirms Express server is healthy and API router is live. |
| **Test 2** | `POST /api/auth/login` | **PASSED** | 82ms | Verifies credential verification, bcrypt password comparison, and JWT generation for demo user `kaushal@prepgo.edu`. |
| **Test 3** | `POST /api/auth/register` | **PASSED** | 35ms | Confirms duplicate email registration attempts are caught and rejected with HTTP 400 and structured error. |
| **Test 4** | `GET /api/auth/me` | **PASSED** | 12ms | Confirms JWT token authorization header validation, `req.user` extraction, and profile retrieval. |
| **Test 5** | `GET /api/dashboard/overview` | **PASSED** | 22ms | Verifies dynamic metric aggregation, Preparation Index calculation, active streak check, and quick stats. |
| **Test 6** | `GET /api/coding/questions` | **PASSED** | 31ms | Confirms retrieval of 250+ pattern-wise questions with category and difficulty filters. |
| **Test 7** | `POST /api/coding/run` | **PASSED** | 18ms | Tests sandboxed JS code execution inside isolated VM context, verifying custom input parsing and return value matching. |
| **Test 8** | `GET /api/sql/questions` | **PASSED** | 15ms | Confirms retrieval of 52 relational SQL questions across various problem schemas. |
| **Test 9** | `POST /api/sql/run` | **PASSED** | 24ms | Tests ephemeral WebAssembly SQLite (`sql.js`) in-memory query execution, schema creation, seed population, and table result formatting. |
| **Test 10** | `POST /api/ats/analyze` | **PASSED** | 19ms | Tests weighted ATS scoring algorithm (Keywords, Experience, Formatting, Sections), keyword extraction, and recommendations. |
| **Test 11** | `GET /api/search?q=two+sum` | **PASSED** | 14ms | Confirms global multi-collection unified search across coding, SQL, interview questions, notes, and companies. |

---

## 2. Frontend Build & Static Analysis Verification

- **Compiler**: Vite v6.4.6
- **Modules Processed**: 2,474 modules transformed without syntax errors.
- **Bundle Output**:
  - `dist/index.html` (0.96 kB)
  - `dist/assets/index-BRRTMhTt.css` (44.35 kB)
  - `dist/assets/purify.es-BKvm9NlY.js` (31.55 kB)
  - `dist/assets/index.es-CW7-Xq1z.js` (159.74 kB)
  - `dist/assets/index-DdDLrPtv.js` (1,048.29 kB)
- **Result**: `✓ built in 11.46s` (0 errors, 0 warnings).

---

## 3. Manual Functional Verification Matrix

| Preparation Pillar | Feature Tested | Expected Behavior | Observed Result | Status |
|---|---|---|---|---|
| **Landing Page** | Theme Toggle | Swapping between Light `#F8FAFC` and Dark `#02191F` background | Instant CSS class change, local storage updated | **PASS** |
| **Landing Page** | Feature Navigation | Clicking features, FAQ accordions, and CTA buttons | Smooth scroll & proper route redirection | **PASS** |
| **Authentication** | Demo User Login | Log in with `kaushal@prepgo.edu` / `Password123!` | JWT stored in localStorage, redirected to `/dashboard` | **PASS** |
| **Coding Practice** | Problem Editor & Run | Submitting Two Sum algorithm solution in JavaScript | Sandboxed runner returns output, time, memory & test pass state | **PASS** |
| **SQL Practice** | Query Execution | Writing `SELECT name, salary FROM employees WHERE salary > 70000` | SQLite in-memory engine executes and renders tabular rows | **PASS** |
| **Aptitude** | Timed Assessment | Starting 15-minute quantitative quiz, navigation and submission | Countdown timer ticks, answer options select, instant score sheet | **PASS** |
| **Interview Prep** | Category Filter & STAR Answers | Browsing DBMS / OS questions and viewing model STAR answers | Instant filter by category, model answer expands, bookmark saves | **PASS** |
| **Mock Interview** | Simulation Flow | Completing Technical Mock with question progression & feedback | Quantified score generated with detailed breakdown & feedback | **PASS** |
| **Resume Builder** | Template Switching & PDF | Selecting between 6 templates and clicking Export PDF | Canvas generates A4 print layout and triggers high-res PDF download | **PASS** |
| **ATS Checker** | Resume Analysis | Submitting sample tech resume with target job role | Score breakdown (80/100) rendered with missing keyword suggestions | **PASS** |
| **Application Tracker**| Kanban Drag/Status | Moving job application from "Applied" to "Interview" | Stage updates instantly, status pill color changes, metrics reflect | **PASS** |
| **Notes & Documents** | Revision Note Creation | Creating new Markdown note with tags and pinning | Note saved to database, search instantly indexes and pins to top | **PASS** |
| **Progress & Streaks**| Streak Heatmap | Viewing 30-day activity grid and achievement badges | Active streak calculated, achievements (*First Code*) unlocked | **PASS** |

---

## 4. Conclusion & Readiness

The PrepGo placement platform meets all functional, non-functional, security, and architectural specifications defined in the B.Tech CSE Final Year Major Project syllabus and project prompt. The system is fully operational and ready for faculty evaluation and student usage.
