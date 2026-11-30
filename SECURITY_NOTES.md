# PrepGo — Security & Sandboxing Architecture

**Project:** PrepGo — An Integrated Placement Preparation and Career Readiness Platform  
**Academic Session:** 2026–2027 | B.Tech CSE Final Year Major Project (Group 165)  

---

## 1. Threat Modeling & Scope

As an educational placement platform with code and SQL execution capabilities, PrepGo addresses several critical attack surfaces:

1. **Remote Code Execution (RCE) via Coding Sandbox**: Malicious scripts attempting to inspect server environment variables, delete host files, or spawn reverse shells.
2. **Database Tampering & SQL Injection via Query Runner**: Students writing `DROP TABLE`, `GRANT ALL`, or querying host authentication databases.
3. **Malicious Resume Uploads**: Executable files disguised as PDFs or payload injections.
4. **Authentication Bypass & Token Forgery**: Unauthorized access to student progress, resumes, and personal tracking data.
5. **Denial of Service (DoS)**: Infinite loops in user algorithms consuming 100% CPU.

---

## 2. Sandboxed Code Execution Safeguards (`codeRunner.service.js`)

To fulfill Rule 12 (*Do not execute user-submitted code directly on the main application server*):
- **Node.js `vm` Sandbox**: Algorithms execute inside an isolated execution context created with `vm.createContext()`.
- **Global Variable Stripping**: Dangerous Node.js runtime primitives are explicitly nullified or omitted from the sandbox context:
  ```javascript
  const sandbox = {
    console: { log: (...args) => logs.push(args.join(' ')) },
    Math,
    Array,
    Object,
    String,
    Number,
    Boolean,
    Date,
    Set,
    Map,
    RegExp,
    JSON,
    parseInt,
    parseFloat,
    isNaN,
    isFinite,
    process: undefined,
    require: undefined,
    module: undefined,
    exports: undefined,
    global: undefined,
    Buffer: undefined,
    setTimeout: undefined,
    setInterval: undefined
  };
  ```
- **Strict Time Limits (Timeout Protection)**: The script execution is bounded by a strict `timeout: 2000` (2 seconds), preventing infinite loops or high CPU lockup.
- **Memory Consumption Safeguards**: The context allocation is bounded, catching out-of-memory array allocation errors gracefully.

---

## 3. Sandboxed Relational SQL Execution Safeguards (`sqlRunner.service.js`)

Unlike traditional platforms that run queries on a live shared PostgreSQL or MySQL instance:
- **WebAssembly SQLite Isolation**: Every student query executes inside a freshly allocated in-memory WebAssembly SQLite database instance (`sql.js`).
- **Complete Host DB Decoupling**: The main application data (Mongoose / MongoDB) has zero connection or shared network port with the SQL query sandbox.
- **Disposable Schema Lifetime**: The table schemas (`employees`, `departments`, `orders`, `products`) and mock rows are seeded in memory specifically for that execution request and destroyed immediately after returning results.
- **Read-Only Enforcements**: Destructive statements like `DROP` or `ALTER` only alter that specific ephemeral in-memory WASM instance without affecting any other user or system state.

---

## 4. Authentication & Access Control

- **Password Hashing**: Implements `bcryptjs` with a cost factor of 10 salt rounds. Passwords are never stored or logged in plain text.
- **JWT Authorization**: Stateless, signed tokens using HMAC SHA-256 (`HS256`) with configurable expiration (`JWT_EXPIRE=7d`).
- **Bearer Token Middleware (`auth.middleware.js`)**:
  - Validates format `Bearer <token>`
  - Decodes token and verifies user existence in database
  - Attaches `req.user` to downstream route handlers
  - Returns sanitized user object (omits `password` field)
- **Role-Based Protection**: Administrative endpoints (e.g., global question creation) check `req.user.role === 'admin'`.

---

## 5. Network & HTTP Layer Hardening

- **Helmet**: Configures security-related HTTP response headers (`X-DNS-Prefetch-Control`, `X-Frame-Options`, `Strict-Transport-Security`, `X-Download-Options`, `X-Content-Type-Options`, `X-XSS-Protection`).
- **CORS Policy**: Configured to whitelist designated frontend origins (`CLIENT_URL=http://localhost:5173`).
- **Rate Limiting**: `express-rate-limit` enforces a threshold of 100 requests per 15-minute window per IP to prevent brute-force attacks and denial-of-service attempts.
- **Payload Size Limits**: Body parsing is restricted to 10MB to avoid memory flooding via oversized JSON payloads.

---

## 6. Input Validation & Error Masking

- **Centralized Error Handling (`error.middleware.js`)**: All operational errors (CastError, ValidationError, Mongo duplicate key errors) are normalized into structured JSON messages.
- **Stack Trace Protection**: Stack traces are only exposed in `development` mode and suppressed in `production`.
- **ATS Scanner Sanitization**: Uploaded files and pasted text are parsed and sanitized using standard text extraction and length clipping to prevent buffer overflows or prompt injection exploits.
