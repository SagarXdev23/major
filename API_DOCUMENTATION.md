# PrepGo — REST API Documentation

Base URL: `http://localhost:5000/api`

All protected endpoints require the HTTP Authorization Header:
`Authorization: Bearer <JWT_TOKEN>`

---

## 1. Authentication (`/api/auth`)
- `POST /register`: Register user `{ name, email, password }`
- `POST /login`: Log in user `{ email, password }`
- `POST /google`: Authenticate with Google `{ token, credential }`
- `GET /me`: Get current authenticated user details (Protected)
- `POST /forgot-password`: Request reset token `{ email }`
- `POST /reset-password`: Reset password with token `{ token, newPassword }`
- `POST /logout`: Invalidate session (Client side token clear & audit)

## 2. User Profile (`/api/profile`)
- `GET /`: Get complete user profile
- `PUT /`: Update user profile `{ name, college, branch, year, location, bio, skills, preferred_roles, profile_image }`
- `PUT /password`: Change password `{ currentPassword, newPassword }`

## 3. Dashboard Overview (`/api/dashboard`)
- `GET /overview`: Returns preparation stats, streak counters, module completion percentages, applications count, and upcoming deadlines.
- `GET /activity`: Returns 7-day and 30-day preparation activity, heatmaps, and recent actions log.

## 4. Coding Practice (`/api/coding`)
- `GET /questions`: List coding problems with search, difficulty, topic filter, and user solved status.
- `GET /questions/:id`: Get full question details, description, examples, constraints, starter code, and sample test cases.
- `POST /run`: Run user code against sample test cases `{ question_id, code, language }`.
- `POST /submit`: Submit user code for full evaluation against hidden test cases. Saves submission and updates user streak and progress.
- `GET /submissions`: Retrieve user submission history for a question or overall.

## 5. SQL Practice (`/api/sql`)
- `GET /questions`: List SQL problems with category, difficulty, and completion status.
- `GET /questions/:id`: Get specific SQL problem, table schema, sample data, and hints.
- `POST /run`: Safely execute SQL query against isolated database sandbox and return query result.
- `POST /submit`: Execute and verify result matching expected output. Records attempt and progress.

## 6. Aptitude Practice (`/api/aptitude`)
- `GET /questions`: Retrieve aptitude questions filtered by category (Quantitative, Logical, Verbal, DI), topic, and difficulty.
- `POST /submit`: Submit test attempt `{ aptitude_id, selected_option, time_spent, test_session_id }`.
- `GET /history`: View past aptitude test scores, topic-wise accuracy, and detailed explanations.

## 7. Interview Preparation (`/api/interview`)
- `GET /questions`: Retrieve 150+ categorized interview questions with search and tags.
- `GET /categories`: Get question count and categories (DSA, DBMS, OS, Networks, OOP, HR, etc.).
- `GET /questions/:id`: Get question answer, tips, and personal notes.
- `POST /questions/:id/progress`: Toggle bookmark, completion, or save personal notes.

## 8. Mock Interviews (`/api/mock-interviews`)
- `POST /`: Start new mock interview session `{ type, difficulty, topics }`.
- `GET /`: List user mock interview sessions and performance trends.
- `GET /:id`: Retrieve specific interview session questions and responses.
- `POST /:id/submit`: Submit answers for evaluation and score generation with communication and technical feedback.

## 9. Resume Builder (`/api/resumes`)
- `GET /`: List all saved resumes for the user.
- `POST /`: Create a new resume `{ title, template, personal_info, education, experience, projects, skills, ... }`.
- `GET /:id`: Get specific resume details.
- `PUT /:id`: Update resume content and sections.
- `DELETE /:id`: Delete resume.
- `POST /:id/duplicate`: Duplicate an existing resume.

## 10. ATS Resume Checker (`/api/ats`)
- `POST /analyze`: Upload resume (file or text) with optional job description. Returns ATS score, keyword matches, missing skills, section completeness, and suggestions.
- `GET /history`: Get past ATS analysis reports and progress trends.
- `GET /:id`: Get single ATS analysis report.

## 11. Company Preparation (`/api/companies`)
- `GET /`: List all top technology companies (TCS, Infosys, Wipro, Amazon, Google, etc.).
- `GET /:id`: Get company overview, recruitment process rounds, eligibility criteria, required skills, and interview experiences.

## 12. Application Tracker (`/api/applications`)
- `GET /`: List all tracked job applications with search, stage filter, and sorting.
- `POST /`: Add a new application `{ company_name, role, job_type, job_location, deadline, salary_package, stage, next_action, notes }`.
- `GET /:id`: Get single application details.
- `PUT /:id`: Update application details or stage.
- `DELETE /:id`: Delete application.
- `GET /analytics`: Get application pipeline statistics (Total, In-Progress, Interviews, Offers, Rejections).

## 13. Notes & Documents (`/api/notes`)
- `GET /`: Retrieve user notes and documents with category and search filters.
- `POST /`: Create note or upload document.
- `GET /:id`: Get single note/document.
- `PUT /:id`: Update note content, title, category, or pin status.
- `DELETE /:id`: Remove note/document.

## 14. Progress, Streaks & Achievements (`/api/progress`)
- `GET /`: Get comprehensive user progress across all 4 preparation modules, calculated streaks, and badges.
- `GET /achievements`: Get list of all available achievements and user unlocked status.

## 15. Notifications (`/api/notifications`)
- `GET /`: Get user notifications list.
- `PUT /:id/read`: Mark a notification as read.
- `PUT /mark-all-read`: Mark all notifications as read.
- `DELETE /:id`: Delete notification.
