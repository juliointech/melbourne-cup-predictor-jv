# GitHub Setup Instructions

## Prerequisites

1. **Install Git** (if not already installed):
   - Download from: https://git-scm.com/download/win
   - During installation, select "Add Git to PATH"

2. **Create a GitHub Account** (if you don't have one):
   - Go to: https://github.com
   - Sign up for a free account

## Steps to Push to GitHub

### Step 1: Initialize Git Repository

Open PowerShell or Git Bash in the project directory and run:

```bash
git init
```

### Step 2: Add All Files

```bash
git add .
```

### Step 3: Create Initial Commit

```bash
git commit -m "Initial commit: AI Melbourne Cup Sweepstakes Predictor with Monte Carlo simulation"
```

### Step 4: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `melbourne-cup-predictor` (or your preferred name)
3. Description: "AI-powered Melbourne Cup prediction tool with 5-factor scoring model and Monte Carlo simulation"
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### Step 5: Add Remote and Push

After creating the repository, GitHub will show you commands. Run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

## Alternative: Using GitHub Desktop

If you prefer a GUI:
1. Download GitHub Desktop: https://desktop.github.com/
2. Install and sign in with your GitHub account
3. Click "File" → "Add Local Repository"
4. Select your project folder
5. Click "Publish repository" button

## What Gets Pushed

- ✅ All source code (backend, frontend)
- ✅ Configuration files
- ✅ README.md
- ✅ Docker files
- ❌ node_modules (excluded via .gitignore)
- ❌ Build outputs (excluded via .gitignore)
- ❌ Data files (horses.json, submissions.json - these are in .gitignore)

## Note About Data Files

The `backend/data/` directory contains your horse data. If you want to include the initial horse data:
- Remove `backend/data/*.json` from .gitignore (or add specific files)
- Or manually add them: `git add -f backend/data/horses.json`

## Troubleshooting

**If you get authentication errors:**
- Use a Personal Access Token instead of password
- Generate one at: https://github.com/settings/tokens
- Use the token as your password when pushing

**If git is not recognized:**
- Restart your terminal after installing Git
- Or add Git to your system PATH manually

