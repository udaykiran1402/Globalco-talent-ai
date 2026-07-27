# ⚙️ CI/CD & Vercel Deployment Guide — Globalco Talent AI

This document provides step-by-step instructions for establishing automated Continuous Integration and Continuous Deployment (CI/CD) pipelines for **Globalco Talent AI** using **GitHub Actions** and **Vercel**.

---

## 🏗️ CI/CD Architecture Overview

The CI/CD pipeline is configured in [.github/workflows/ci-cd.yml](.github/workflows/ci-cd.yml).

```
+-------------------------------------------------------------------+
|                        GIT PUSH / PULL REQUEST                    |
+-------------------------------------------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                   JOB 1: BUILD & QUALITY CHECK                    |
|  - Checkout repository                                            |
|  - Setup Node.js (v20) with npm cache                             |
|  - Run dependency installation: npm ci                            |
|  - Execute production build: npm run build                        |
|  - Upload dist/ build artifact                                    |
+-------------------------------------------------------------------+
                                  |
                                  v (on push to main)
+-------------------------------------------------------------------+
|                   JOB 2: VERCEL AUTOMATED DEPLOYMENT              |
|  - Fetch dist/ build artifact                                     |
|  - Execute amondnet/vercel-action@v25                             |
|  - Deploy static & edge assets directly to Vercel Production      |
+-------------------------------------------------------------------+
```

---

## 🔑 GitHub Secrets Configuration

To enable automated deployments from GitHub to Vercel:

1. Go to your GitHub repository -> **Settings** -> **Secrets and variables** -> **Actions**.
2. Click **New repository secret** and add the following 3 environment variables:

| Secret Name | Description | How to Obtain |
|---|---|---|
| `VERCEL_TOKEN` | Vercel Personal Access Token | [Vercel Account Tokens](https://vercel.com/account/tokens) -> Create new token |
| `VERCEL_ORG_ID` | Vercel Organization / Team ID | Run `npx vercel link` or view in `.vercel/project.json` |
| `VERCEL_PROJECT_ID` | Vercel Project ID | Found under Vercel Dashboard -> Project Settings -> General |

---

## 🌐 Vercel Routing & Build Config (`vercel.json`)

The deployment relies on [vercel.json](vercel.json) to handle single-page application (SPA) client routing and security headers:

```json
{
  "version": 2,
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

---

## 🧪 Local CI/CD Pipeline Simulation

Before pushing to Git, you can verify your build setup locally by running:

```bash
# 1. Clean installation
npm ci

# 2. Production build verification
npm run build

# 3. Preview production distribution locally
npm run preview
```
