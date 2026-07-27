# 🚀 Globalco Talent AI

[![Build Status](https://img.shields.io/badge/Build-Vite%20Production-brightgreen)](.github/workflows/ci-cd.yml)
[![Deployment](https://img.shields.io/badge/Deploy-Vercel-black)](https://vercel.com)
[![Stack](https://img.shields.io/badge/Stack-React%20%7C%20Vite%20%7C%20Lucide-blue)](https://vitejs.dev)

A polished AI-powered talent platform for job seekers and recruiters, built with React and Vite. It combines job discovery, resume-based matching, employer workflows, and a modern recruiter-friendly experience in a single interactive web app.

---

## ✨ Project Overview

Globalco Talent AI is a modern, AI-assisted hiring platform built to simplify the entire recruitment lifecycle. The project brings together the candidate experience and the recruiter experience in one polished interface, helping users discover opportunities, evaluate fit, and manage applications more effectively.

The application is designed as a demo-ready product that demonstrates:

- AI-guided job discovery and matching
- Resume-based skill analysis
- Candidate application workflow
- Employer-side job posting and applicant review
- A recruiter-friendly dashboard with structured hiring information

This version includes the latest improvements made during development, such as saved-job management, applicant form enhancements, PDF resume upload support, employer-only access, and a refreshed recruiter portal experience.

---

## 🧠 What’s New in This Version

### Recent Enhancements
- Added a dedicated Saved Opportunities section for bookmarked jobs
- Improved the job application flow to collect candidate name and email
- Enabled PDF resume upload support during application submission
- Added employee-only access to the employer portal
- Made the employer dashboard show posted job details, required skills, and application deadlines
- Restored the candidate applications view for HR use inside the employer portal
- Updated the branding to Globalco Talent AI
- Reset the demo experience on refresh so it starts fresh each time

---

## 🔥 Core Features

### For Job Seekers
- Browse curated AI-focused job opportunities
- View detailed job descriptions and requirements
- Apply with candidate details and resume upload
- Save jobs into a separate Saved Opportunities section
- Use AI-based match scoring based on resume and role alignment

### For Employers / Recruiters
- Post new job opportunities with role details and required skills
- Set application deadlines for each opening
- View a recruiter-focused job listing view
- Review candidate applications with contact details and skills
- Access the portal through employee-only authentication

### AI Experience
- Resume parsing and matching insights
- Recruiter-friendly analytics and hiring workflow UI
- Smart visual layout for better decision-making

---

## 🛠️ Project Execution & Development Flow

### Project Goal
The goal of this project was to create a realistic, interactive hiring platform that simulates the flow between job seekers and recruiters in a user-friendly way.

### Development Approach
1. Designed a modern single-page application experience with a polished UI.
2. Built a job discovery experience with dynamic filtering and role-based content.
3. Implemented candidate application handling with name, email, and resume upload.
4. Added employer-side capabilities for posting jobs and reviewing applicants.
5. Strengthened the experience with saved jobs, improved portal access, and a cleaner recruiter view.

### Execution Summary
- Frontend development was implemented using React and Vite.
- UI components were structured to keep the experience modular and easy to extend.
- Local storage was used to simulate persistence for demo purposes.
- The app was designed to be easy to run locally and demonstrate functionality quickly.

### How the Project Works
- Users can browse jobs, view details, and apply for opportunities.
- Applicants can upload their resumes and submit their profile information.
- Recruiters can log in to the employer portal, view posted jobs, and review candidate applications.
- The system provides a simple and polished workflow suitable for a product demo or presentation.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Styling | Custom CSS, modern glassmorphism UI |
| Icons | Lucide React |
| State & Persistence | React hooks, localStorage |
| Deployment | Vercel |
| CI/CD | GitHub Actions |

---

## � Project Outputs & Screenshots

Below are sample visual outputs of the current project experience:

### 1. Job Discovery Experience
![Job Discovery UI](public/screenshots/job-discovery.svg)

### 2. Employer Portal View
![Employer Portal UI](public/screenshots/employer-portal.svg)

### 3. Application Flow
![Application Flow UI](public/screenshots/application-flow.svg)

These visuals highlight the main product experience: job browsing, recruiter management, and applicant workflow.

---

## �📁 Project Structure

```text
src/
├── components/
│   ├── AiCopilot.jsx
│   ├── AnalyticsTab.jsx
│   ├── EmployerDashboard.jsx
│   ├── Hero.jsx
│   ├── JobCard.jsx
│   ├── JobDetailModal.jsx
│   └── Navbar.jsx
├── data/
│   └── mockJobs.js
├── services/
│   └── openrouter.js
├── App.jsx
├── index.css
└── main.jsx
```

---

## ▶️ Run Locally

```bash
git clone https://github.com/your-username/globalco-talent-ai.git
cd globalco-talent-ai
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

---

## 📌 Notes

- The app is currently built as a polished demo experience for showcasing recruiter and candidate workflows.
- Employer access is intentionally simplified for demo use with a basic protected login flow.
- Resume uploads and applicant data are handled locally in the current build.

---

## ✅ Summary

Globalco Talent AI is a modern, AI-enhanced hiring platform that brings together job discovery, resume intelligence, recruiter workflows, and candidate engagement in a single clean experience.
