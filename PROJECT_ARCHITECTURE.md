# PrepGo — System Architecture Specification

## 1. High-Level Architecture Overview

PrepGo follows a decoupled, three-tier RESTful architecture designed for scalability, security, responsiveness, and clean separation of concerns:

```
[ Client Layer (React 18 + Vite + Tailwind CSS + Lucide Icons) ]
                         │
                    HTTPS / JSON (Axios API Client)
                         ▼
[ Application Layer (Node.js + Express.js REST API Architecture) ]
    ├── Authentication & Security (JWT, Bcrypt, Helmet, CORS, Rate Limiting)
    ├── Business Controllers & Services (12 Functional Preparation Modules)
    ├── Isolated Sandbox Engines:
    │     ├── Coding Practice Runner (Test Case Evaluation & Isolation)
    │     ├── SQL Practice Sandbox (Isolated Relational SQL Engine)
    │     └── ATS Scoring & Parser Engine (Lexical & Keyword Analysis)
    └── File Storage & Upload Service (Multer with Secure Storage)
                         │
                    Mongoose ODM
                         ▼
[ Database Layer (MongoDB / MongoDB Atlas) ]
    └── 19 Collections matching the approved Project ER Diagram
```

---

## 2. Technology Stack & Component Architecture

### 2.1 Frontend (`/frontend`)
- **Framework**: React 18 with Vite for lightning-fast HMR and optimized production bundles.
- **Styling**: Tailwind CSS configured with the official PrepGo brand colors:
  - `primary-dark`: `#032B2C`
  - `dark-bg`: `#02191F`
  - `deep-teal`: `#006D63`
  - `primary-teal`: `#00BFA5`
  - `secondary-teal`: `#14D4B5`
  - `pink`: `#FF287A`
  - `orange`: `#FF9E19`
  - `yellow`: `#FFD21F`
  - `light-bg`: `#F8FAFC`
- **Routing**: `react-router-dom` v6 with declarative routing:
  - Public routes: `/`, `/features`, `/resources`, `/pricing`, `/about`, `/login`, `/register`, `/forgot-password`, `/reset-password`
  - Protected Authenticated routes: `/dashboard`, `/coding`, `/coding/:id`, `/sql`, `/sql/:id`, `/aptitude`, `/aptitude/test`, `/interview`, `/interview/:id`, `/mock`, `/mock/:id`, `/company`, `/company/:id`, `/resume`, `/resume/builder`, `/resume/builder/:id`, `/ats`, `/tracker`, `/notes`, `/progress`, `/profile`, `/settings`, `/notifications`
- **State & Theme**: ThemeContext with persistent dark/light theme in `localStorage`, AuthContext with JWT storage and session verification.
- **Icons**: `lucide-react` for modern, sharp UI iconography.

### 2.2 Backend (`/backend`)
- **Runtime**: Node.js v24+ with Express.js.
- **Directory Structure**:
  ```
  backend/
    ├── src/
    │   ├── config/             # DB connection, env variables, constants
    │   ├── controllers/        # Request handlers for all 12 modules
    │   ├── middleware/         # Auth, validation, error handler, rate limit
    │   ├── models/             # Mongoose schemas for all 19 entities
    │   ├── routes/             # REST route endpoints
    │   ├── services/           # Business logic, compilers, SQL & ATS engines
    │   ├── utils/              # Token generators, response formatters, calculations
    │   ├── data/               # Seed data banks (250+ coding, 50+ sql, 150+ interviews, companies)
    │   ├── app.js              # Express app configuration & middleware
    │   └── server.js           # Server bootstrap & graceful shutdown
    ├── scripts/
    │   └── seed.js             # Automated database populator
    └── tests/                  # Integration & unit test suites
  ```

### 2.3 Sandboxed Execution Engines
1. **Code Execution Service**:
   - Safely executes algorithm code against test cases with input/output comparison, execution timing, memory tracking, and error handling.
   - Built to handle multi-language syntaxes (JavaScript, Python, C++, Java) with external judge API integration ready (e.g. Judge0).
2. **SQL Execution Service**:
   - Executes queries against in-memory isolated relational SQLite schemas.
   - Strictly enforces read-only / DML isolation rules, protecting against destructive `DROP`, `ALTER`, or application database tampering.
3. **ATS Resume Analysis Engine**:
   - Parses resume text, extracts standard resume sections (Contact, Summary, Education, Experience, Skills, Projects, Certifications).
   - Computes weighted score based on section completeness (30%), keyword presence (40%), formatting readability (15%), and relevance to job description (15%).
   - Generates actionable, categorized suggestions.

---

## 3. Security Architecture
- **Password Protection**: Passwords hashed using `bcrypt` (10 salt rounds).
- **Session & Tokens**: JSON Web Tokens (JWT) signed with secret key, passed in `Authorization: Bearer <token>` headers.
- **Data Protection**: Input sanitization and Mongoose schema-level constraints.
- **Rate Limiting**: Express rate limiters applied to authentication routes (`/api/auth/*`) to prevent brute force attacks.
- **CORS & Headers**: Strict CORS policies and Helmet headers enabled.
