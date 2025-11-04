# PowerShell script to push to GitHub
# Run this in Cursor's integrated terminal or PowerShell

Write-Host "Setting up Git repository..." -ForegroundColor Green

# Initialize git repository
git init

# Add remote repository
git remote add origin https://github.com/juliointech/melbourne-cup-predictor-jv.git

# Add all files
Write-Host "`nStaging all files..." -ForegroundColor Yellow
git add .

# Create initial commit
Write-Host "`nCreating commit..." -ForegroundColor Yellow
git commit -m "Initial commit: AI Melbourne Cup Predictor with 5-factor model and Monte Carlo simulation"

# Set main branch
git branch -M main

# Push to GitHub
Write-Host "`nPushing to GitHub..." -ForegroundColor Yellow
Write-Host "You may be prompted to authenticate." -ForegroundColor Cyan
git push -u origin main

Write-Host "`n✅ Successfully pushed to GitHub!" -ForegroundColor Green
Write-Host "Repository: https://github.com/juliointech/melbourne-cup-predictor-jv" -ForegroundColor Cyan

