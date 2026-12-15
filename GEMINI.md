---
description: Permanent GitHub auto-sync and secret-protection rules for Mini Inventory Manager
---

# Mini Inventory Manager — Permanent Git Auto-Sync Rules

After every successful project update (creating, modifying, improving, or fixing any project file) in this workspace, automatically synchronize the changes with the existing GitHub repository:

- **Repository:** `https://github.com/karthika22-ui/Mini-Inventory-Manager.git`
- **Remote:** `origin` (existing remote — never change, remove, or create a new repository)
- **Branch:** `main` (never force-push or overwrite existing project history)

## Required Sync Workflow

1. **Detect & Review:** Inspect `git status` and review all modified and newly created files.
2. **Validate First:** Run the relevant build or validation checks (such as `npm run build` in `client/` for frontend changes or backend syntax/test checks for `server/` changes). Do not commit incomplete or broken changes.
3. **Secret & Artifact Check:** Verify that `.env`, `server/.env`, database credentials, API keys, secrets, `node_modules/`, build outputs (`client/dist/`, `dist/`, `build/`), and temporary/log files are NOT staged or committed.
4. **Stage Selectively:** Stage only the required source code, configuration, and documentation files.
5. **Commit & Push:** Create a clear, meaningful Git commit message describing the update, commit automatically, and push to `origin main` without `--force`.
6. **Verify & Handle Failures Honestly:** Verify the push succeeded (`git status` clean, `PushExitCode: 0`). If any build, test, authentication, merge conflict, or push step fails, stop immediately and explain the exact error (asking the user if authentication is needed). Never claim a successful upload unless Git confirms it.

## Required End-of-Update Report

At the end of every update, report:
- **Files changed**
- **Build/test status**
- **Commit ID**
- **GitHub push status**
- **Vercel deployment status** (only state what is directly verified; pushing to `main` triggers Vercel's connected automatic production deployment)
