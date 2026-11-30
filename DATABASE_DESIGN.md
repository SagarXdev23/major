# PrepGo — Database Design & Schema Specification

## 1. Overview
The database uses **MongoDB** with **Mongoose ODM**. The schema matches the approved Final Year Major Project ER Diagram (Group 165) and satisfies all indexing, relational reference, ownership, and validation requirements.

---

## 2. Collections & Entity Schemas

### 2.1 `User` (`users`)
- `_id`: ObjectId (Primary Key)
- `name`: String, required, trim
- `email`: String, required, unique, lowercase, index
- `password`: String, required (hashed with bcrypt)
- `college`: String, default: 'Engineering College'
- `branch`: String, default: 'Computer Science & Engineering'
- `year`: String, default: 'Final Year'
- `location`: String, default: 'India'
- `bio`: String
- `profile_image`: String (URL or base64 avatar)
- `skills`: [String]
- `career_interests`: [String]
- `preferred_roles`: [String]
- `resetPasswordToken`: String
- `resetPasswordExpire`: Date
- `createdAt`: Date, default: Date.now
- `updatedAt`: Date, default: Date.now

### 2.2 `UserProgress` (`user_progress`)
- `_id`: ObjectId
- `user_id`: ObjectId, ref: 'User', required, index
- `module`: String, enum: ['Coding', 'SQL', 'Aptitude', 'Interview']
- `total_questions`: Number, default: 0
- `attempted`: Number, default: 0
- `correct`: Number, default: 0
- `accuracy`: Number, default: 0
- `streak_count`: Number, default: 0
- `last_practiced`: Date
- `createdAt`, `updatedAt`

### 2.3 `CodingQuestion` (`coding_questions`)
- `_id`: ObjectId
- `title`: String, required, unique
- `slug`: String, unique, index
- `description`: String, required
- `difficulty`: String, enum: ['Easy', 'Medium', 'Hard'], index
- `topic`: String, index (e.g. Arrays, Two Pointers, Sliding Window, Trees, DP)
- `tags`: [String]
- `constraints`: String
- `sample_input`: String
- `sample_output`: String
- `starter_code`: { javascript: String, python: String, java: String, cpp: String }
- `test_cases`: [{ input: String, expected_output: String, is_hidden: Boolean }]
- `createdAt`: Date

### 2.4 `CodingSubmission` (`coding_submissions`)
- `_id`: ObjectId
- `user_id`: ObjectId, ref: 'User', required, index
- `question_id`: ObjectId, ref: 'CodingQuestion', required, index
- `code`: String, required
- `language`: String, required (e.g., 'javascript', 'python', 'cpp', 'java')
- `status`: String, enum: ['Accepted', 'Wrong Answer', 'Time Limit Exceeded', 'Runtime Error', 'Compilation Error']
- `execution_time`: Number (ms)
- `memory_used`: Number (KB)
- `test_cases_passed`: Number
- `total_test_cases`: Number
- `submitted_at`: Date, default: Date.now

### 2.5 `SQLQuestion` (`sql_questions`)
- `_id`: ObjectId
- `title`: String, required
- `description`: String, required
- `difficulty`: String, enum: ['Easy', 'Medium', 'Hard'], index
- `category`: String, index (e.g. SELECT, WHERE, GROUP BY, JOIN, Subqueries, CTEs)
- `schema_info`: String (table definitions & schema details)
- `sample_data`: String
- `expected_output`: Mixed (JSON array of expected rows)
- `solution_query`: String
- `hints`: [String]
- `createdAt`: Date

### 2.6 `SQLAttempt` (`sql_attempts`)
- `_id`: ObjectId
- `user_id`: ObjectId, ref: 'User', required, index
- `sql_id`: ObjectId, ref: 'SQLQuestion', required, index
- `query`: String, required
- `output`: Mixed
- `status`: String, enum: ['Correct', 'Wrong', 'Syntax Error']
- `error_message`: String
- `submitted_at`: Date, default: Date.now

### 2.7 `AptitudeQuestion` (`aptitude_questions`)
- `_id`: ObjectId
- `title`: String, required
- `category`: String, enum: ['Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Data Interpretation'], index
- `sub_topic`: String, index (Percentages, Blood Relations, Reading Comprehension, Bar Graphs, etc.)
- `difficulty`: String, enum: ['Easy', 'Medium', 'Hard']
- `options`: [String], required (4 choices)
- `correct_option`: Number, required (0-3 index)
- `explanation`: String, required
- `createdAt`: Date

### 2.8 `AptitudeAttempt` (`aptitude_attempts`)
- `_id`: ObjectId
- `user_id`: ObjectId, ref: 'User', required, index
- `aptitude_id`: ObjectId, ref: 'AptitudeQuestion', required, index
- `selected_option`: Number
- `is_correct`: Boolean
- `time_spent`: Number (seconds)
- `test_session_id`: String
- `attempted_at`: Date, default: Date.now

### 2.9 `InterviewQuestion` (`interview_questions`)
- `_id`: ObjectId
- `question`: String, required
- `category`: String, index (DSA, DBMS, OS, Computer Networks, OOP, System Design, HR, Behavioral)
- `difficulty`: String, enum: ['Easy', 'Medium', 'Hard']
- `tags`: [String]
- `answer`: String, required
- `model_answer`: String
- `interview_tips`: String
- `related_questions`: [String]
- `createdAt`: Date

### 2.10 `InterviewProgress` (`interview_progress`)
- `_id`: ObjectId
- `user_id`: ObjectId, ref: 'User', required, index
- `interview_id`: ObjectId, ref: 'InterviewQuestion', required, index
- `is_bookmarked`: Boolean, default: false
- `is_completed`: Boolean, default: false
- `personal_notes`: String
- `rating`: Number
- `updated_at`: Date, default: Date.now

### 2.11 `MockInterview` (`mock_interviews`)
- `_id`: ObjectId
- `user_id`: ObjectId, ref: 'User', required, index
- `type`: String, enum: ['Technical', 'HR', 'Behavioural', 'System Design']
- `difficulty`: String, enum: ['Easy', 'Medium', 'Hard']
- `topics`: [String]
- `questions`: [{ question: String, answer: String, score: Number, feedback: String }]
- `total_score`: Number (0-100)
- `feedback`: {
    communication: String,
    technical_accuracy: String,
    confidence: String,
    areas_to_improve: [String],
    recommendations: [String]
  }
- `status`: String, enum: ['in_progress', 'completed']
- `created_at`: Date, default: Date.now

### 2.12 `Resume` (`resumes`)
- `_id`: ObjectId
- `user_id`: ObjectId, ref: 'User', required, index
- `title`: String, required
- `template`: String, enum: ['classic', 'modern', 'professional', 'minimal', 'academic', 'developer'], default: 'classic'
- `personal_info`: {
    full_name: String, email: String, phone: String, location: String,
    linkedin: String, github: String, portfolio: String
  }
- `summary`: String
- `education`: [{ institution: String, degree: String, field_of_study: String, start_date: String, end_date: String, score: String }]
- `experience`: [{ company: String, role: String, location: String, start_date: String, end_date: String, current: Boolean, description: String }]
- `projects`: [{ title: String, technologies: String, link: String, description: String }]
- `skills`: [{ category: String, items: [String] }]
- `certifications`: [{ name: String, issuer: String, date: String, url: String }]
- `achievements`: [String]
- `languages`: [String]
- `ats_score`: Number, default: 0
- `is_default`: Boolean, default: false
- `createdAt`, `updatedAt`

### 2.13 `ATSAnalysis` (`ats_analyses`)
- `_id`: ObjectId
- `user_id`: ObjectId, ref: 'User', required, index
- `resume_id`: ObjectId, ref: 'Resume'
- `filename`: String
- `resume_text`: String
- `job_description`: String
- `score`: Number (0-100)
- `rating_label`: String, enum: ['Needs Improvement', 'Good Match', 'Excellent Match']
- `matched_keywords`: [String]
- `missing_keywords`: [String]
- `skills_analysis`: { technical: [String], soft: [String], missing: [String] }
- `section_completeness`: { contact: Boolean, summary: Boolean, education: Boolean, experience: Boolean, skills: Boolean, projects: Boolean }
- `suggestions`: [String]
- `created_at`: Date, default: Date.now

### 2.14 `Company` (`companies`)
- `_id`: ObjectId
- `name`: String, required, unique
- `logo_url`: String
- `website`: String
- `description`: String
- `industry`: String
- `recruitment_process`: [{ round_number: Number, round_name: String, description: String, duration: String }]
- `eligibility`: { min_cgpa: Number, allowed_branches: [String], backlog_policy: String }
- `skills_required`: [String]
- `common_questions`: [String]
- `interview_experiences`: [{ role: String, year: String, author: String, summary: String, difficulty: String, tips: String }]
- `createdAt`: Date

### 2.15 `Application` (`applications`)
- `_id`: ObjectId
- `user_id`: ObjectId, ref: 'User', required, index
- `company_name`: String, required
- `company_id`: ObjectId, ref: 'Company'
- `role`: String, required
- `job_type`: String, enum: ['Full-time', 'Internship', 'Contract'], default: 'Full-time'
- `job_location`: String
- `application_date`: Date, default: Date.now
- `deadline`: Date
- `job_link`: String
- `salary_package`: String
- `stage`: String, enum: ['Interested', 'Applied', 'Online Assessment', 'Aptitude', 'Coding Test', 'Technical Interview', 'HR Interview', 'Offer', 'Rejected', 'Withdrawn'], default: 'Applied', index
- `next_action`: String
- `notes`: String
- `createdAt`, `updatedAt`

### 2.16 `NoteDocument` (`notes_documents`)
- `_id`: ObjectId
- `user_id`: ObjectId, ref: 'User', required, index
- `title`: String, required
- `type`: String, enum: ['note', 'document', 'cheat_sheet'], default: 'note'
- `category`: String, enum: ['DSA', 'SQL', 'Aptitude', 'DBMS', 'OS', 'CN', 'Interview', 'Company Prep', 'Resume', 'General'], default: 'General'
- `content`: String
- `file_url`: String
- `file_name`: String
- `file_size`: Number
- `file_type`: String
- `is_pinned`: Boolean, default: false
- `tags`: [String]
- `createdAt`, `updatedAt`

### 2.17 `UserActivity` (`user_activities`)
- `_id`: ObjectId
- `user_id`: ObjectId, ref: 'User', required, index
- `activity_type`: String, enum: ['coding', 'sql', 'aptitude', 'interview', 'mock', 'resume', 'ats', 'application', 'note']
- `description`: String, required
- `meta`: Mixed
- `created_at`: Date, default: Date.now, index

### 2.18 `Achievement` & `UserAchievement` (`user_achievements`)
- `_id`: ObjectId
- `user_id`: ObjectId, ref: 'User', required, index
- `badge_key`: String, required (e.g. 'first_coding', 'streak_7', 'sql_master')
- `title`: String, required
- `description`: String
- `icon`: String
- `category`: String
- `unlocked_at`: Date, default: Date.now

### 2.19 `Notification` (`notifications`)
- `_id`: ObjectId
- `user_id`: ObjectId, ref: 'User', required, index
- `title`: String, required
- `message`: String, required
- `type`: String, enum: ['application_deadline', 'upcoming_interview', 'streak_reminder', 'achievement', 'ats_completed', 'system']
- `is_read`: Boolean, default: false
- `action_url`: String
- `created_at`: Date, default: Date.now
