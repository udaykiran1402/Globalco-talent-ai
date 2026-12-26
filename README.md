# Globalco Talent AI

An interactive, AI-assisted hiring platform prototype that demonstrates candidate job discovery, resume matching and recruiter workflows in a React single-page application.

**Engineering focus:** React · Vite · AI-assisted product experience · Client-side state · Recruitment workflow

## Product workflow

- Candidates browse/filter positions, save opportunities, explore role fit and submit sample applications.
- The employer dashboard supports posting positions, setting deadlines and reviewing demonstration applicant records.
- Resume matching combines a local scoring workflow with an optional OpenRouter analysis integration.
- Browser storage simulates persistence; the demo resets selected data on refresh.

```mermaid
flowchart LR
    C[Candidate] --> J[Job discovery]
    J --> R[Resume and role matching]
    R --> A[Application workflow]
    E[Employer] --> H[Employer dashboard]
    H --> P[Demo job postings]
    A --> H
    R --> M[Local scoring]
    R -. optional .-> L[OpenRouter analysis]
    P --> J
    H --> S[Browser state]
```

## Interface

![Globalco Talent AI application screenshot](src/screenshots/image.png)

[Configured Vercel deployment](https://globalco-talent-ai.vercel.app) — the deployment URL is present in repository metadata; its current availability and end-to-end behavior have not been revalidated.

## Run locally

Install a Node.js version supported by the project's Vite dependency and use npm:

```bash
git clone https://github.com/udaykiran1402/Globalco-talent-ai.git
cd Globalco-talent-ai
npm ci
npm run dev
```

Open the URL printed by Vite. To check the project independently:

```bash
npm run lint
npm run build
npm run preview
```

These commands are defined in [package.json](package.json); passing build or lint results are not asserted here.

## Implementation

| Location | Role |
|---|---|
| `src/App.jsx` | Application state and candidate/employer workflows |
| `src/components/` | Job cards, detailed views, copilot, employer dashboard and analytics |
| `src/data/mockJobs.js` | Demo jobs, applicants and local match scoring |
| `src/services/openrouter.js` | Optional AI-assisted resume analysis |
| `src/screenshots/` | Existing product screenshot |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Design notes |
| [CICD_GUIDE.md](CICD_GUIDE.md) | Deployment guidance |

## Scope and responsible use

The current version is a frontend demonstration, not a secure production applicant tracking system. Employer access is a client-side demo gate, not real authentication. Use fictional resumes and applicant data; the optional external analysis can disclose submitted text to a third-party service. Client-side Vite environment variables are visible in the browser bundle, so do not place production API secrets there. A production version should use server-side authentication and an authenticated backend for storage, matching and API calls.

Matching scores are informational and require independent validation and human oversight; they should not determine employment outcomes. No real-user adoption or validated hiring accuracy is claimed.

**Author:** Uday Kiran Anagalla
