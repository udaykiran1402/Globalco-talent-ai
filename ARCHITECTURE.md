# 🏗️ Globalco Talent AI — Technical Architecture & Design Document

## 1. System Overview

Globalco Talent AI is designed as a single-page application (SPA) with client-side state synchronization, simulated AI vector matching, and automated continuous deployment.

```
+-----------------------------------------------------------------------+
|                             USER INTERFACE                            |
|  +---------------+  +---------------+  +---------------+  +--------+  |
|  |  Find Jobs    |  |  AI Copilot   |  | Employer Hub  |  | Market |  |
|  +---------------+  +---------------+  +---------------+  +--------+  |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
|                          REACT STATE ENGINE                           |
|   - Theme Manager (Dark/Light HSL Tokens)                             |
|   - LocalStorage Sync (Jobs, Applications, Saved Bookmarks)           |
|   - Filter & Search State                                             |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
|                          AI SCORING ENGINE                            |
|   - Vector Skill Intersection Algorithm                               |
|   - Keyword Match Percentage Calculator                               |
|   - Tailored Cover Letter Generator Engine                            |
+-----------------------------------------------------------------------+
```

## 2. Component Design & Responsibilities

- **`App.jsx`**: Top-level controller managing global state, persistence, search filter dispatching, modal triggers, and toast alerts.
- **`Navbar.jsx`**: Glassmorphism sticky header with tab switching, dark mode toggle, and post CTA.
- **`Hero.jsx`**: Brand introduction featuring live metric badges ($145k avg salary, 98.4% match accuracy).
- **`JobCard.jsx` & `JobDetailModal.jsx`**: Reusable job presentation layer with AI match percentage pill, location metadata, tag chips, and application submission form.
- **`AiCopilot.jsx`**: ATS resume scanner comparing user resume text against targeted job tags to generate matched vs missing keywords and automated cover letters.
- **`EmployerDashboard.jsx`**: Job creation portal and applicant review table with status dropdowns (`Under Review`, `Shortlisted`, `Interview Scheduled`, `Rejected`).
- **`AnalyticsTab.jsx`**: Market skill demand bar charts and compensation benchmark matrix.

## 3. Storage & State Persistence

Data is kept synchronized using browser `localStorage` under key namespaces:
- `tp_jobs`: Dynamic list of job listings (pre-populated with mock tech openings).
- `tp_applicants`: Candidate applications and status tracker.
- `tp_saved_jobs`: Bookmarked job IDs array.
- `tp_theme`: User theme preference (`dark` or `light`).
