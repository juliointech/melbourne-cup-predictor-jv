# Quick GitHub Push Guide

## Step-by-Step Instructions

### 1. Install Git (if needed)
Download from: https://git-scm.com/download/win
- During installation, select "Add Git to PATH"

### 2. Open PowerShell in Project Folder
Navigate to: `C:\Users\chatg\Desktop\Melborune`

### 3. Initialize Git Repository
```powershell
git init
```

### 4. Add All Files
```powershell
git add .
```

### 5. Create Initial Commit
```powershell
git commit -m "Initial commit: AI Melbourne Cup Predictor with Monte Carlo simulation"
```

### 6. Create GitHub Repository
1. Go to: https://github.com/new
2. Repository name: `melbourne-cup-predictor`
3. Description: "AI-powered Melbourne Cup prediction tool with 5-factor scoring model and Monte Carlo simulation"
4. Choose Public or Private
5. **DO NOT** check "Initialize with README"
6. Click "Create repository"

### 7. Connect and Push
Replace `YOUR_USERNAME` with your GitHub username:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/melbourne-cup-predictor.git
git branch -M main
git push -u origin main
```

### 8. Authenticate
- If prompted for username: Enter your GitHub username
- If prompted for password: Use a Personal Access Token (not your password)
  - Generate token at: https://github.com/settings/tokens
  - Select "repo" scope
  - Use token as password

## Alternative: Use GitHub Desktop (Easier)

1. Download: https://desktop.github.com/
2. Install and sign in
3. Click "File" → "Add Local Repository"
4. Select: `C:\Users\chatg\Desktop\Melborune`
5. Click "Publish repository"

## Done! 🎉

Your code is now on GitHub!

