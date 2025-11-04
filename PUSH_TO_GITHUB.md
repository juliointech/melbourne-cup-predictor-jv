# Push to GitHub Repository

Your repository: **https://github.com/juliointech/melbourne-cup-predictor-jv.git**

## Option 1: Using Cursor's Source Control Panel (Easiest)

1. **Open Source Control** (Ctrl+Shift+G or click the branch icon)
2. **Click "Initialize Repository"** (if not already done)
3. **Stage all files** - Click the "+" button next to "Changes"
4. **Commit** - Enter message: `Initial commit: AI Melbourne Cup Predictor`
5. **Click "..." (three dots)** → **"Publish Branch"** or **"Push"**
   - If asked for remote URL, use: `https://github.com/juliointech/melbourne-cup-predictor-jv.git`
   - Or select "Publish to GitHub" and choose your repository

## Option 2: Using Cursor's Terminal

Open Cursor's integrated terminal (Ctrl+`) and run:

```powershell
git init
git remote add origin https://github.com/juliointech/melbourne-cup-predictor-jv.git
git add .
git commit -m "Initial commit: AI Melbourne Cup Predictor with Monte Carlo simulation"
git branch -M main
git push -u origin main
```

## Option 3: Run the PowerShell Script

I've created `push-to-github.ps1` - you can run it:

```powershell
.\push-to-github.ps1
```

## Authentication

If prompted for credentials:
- **Username**: Your GitHub username
- **Password**: Use a Personal Access Token (not your GitHub password)
  - Generate at: https://github.com/settings/tokens
  - Select "repo" scope
  - Copy the token and use it as your password

## Done!

Your code will be at: https://github.com/juliointech/melbourne-cup-predictor-jv

