# GitHub Repository Setup Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  GitHub Repository Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if remote already exists
$remote = git remote get-url origin 2>$null
if ($remote) {
    Write-Host "GitHub remote already configured: $remote" -ForegroundColor Green
    Write-Host ""
    $continue = Read-Host "Do you want to push to this repository? (y/n)"
    if ($continue -eq "y" -or $continue -eq "Y") {
        Write-Host ""
        Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
        git branch -M main 2>$null
        git push -u origin main
        if ($LASTEXITCODE -ne 0) {
            git push -u origin master
        }
        Write-Host ""
        Write-Host "Done! Your code has been pushed." -ForegroundColor Green
        Write-Host ""
        Write-Host "Next steps:" -ForegroundColor Cyan
        Write-Host "1. Go to your repository on GitHub"
        Write-Host "2. Settings > Pages"
        Write-Host "3. Source: main branch, / (root)"
        Write-Host "4. Save"
        Write-Host ""
        Write-Host "Your site will be live at: https://YOUR_USERNAME.github.io/REPO_NAME/" -ForegroundColor Yellow
        exit
    }
}

Write-Host "To complete the setup, you need to:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Create a repository on GitHub:" -ForegroundColor White
Write-Host "   Go to: https://github.com/new" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. After creating the repository, come back here and run:" -ForegroundColor White
Write-Host ""
Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git" -ForegroundColor Green
Write-Host "   git branch -M main" -ForegroundColor Green
Write-Host "   git push -u origin main" -ForegroundColor Green
Write-Host ""
Write-Host "3. Or, if you have the repository URL ready, enter it below:" -ForegroundColor White
Write-Host ""

$repoUrl = Read-Host "Enter your GitHub repository URL (or press Enter to skip)"

if ($repoUrl) {
    Write-Host ""
    Write-Host "Setting up remote..." -ForegroundColor Yellow
    git remote add origin $repoUrl
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Remote added successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
        git branch -M main 2>$null
        git push -u origin main
        if ($LASTEXITCODE -ne 0) {
            git push -u origin master
        }
        Write-Host ""
        Write-Host "Done! Your code has been pushed." -ForegroundColor Green
        Write-Host ""
        Write-Host "Next steps:" -ForegroundColor Cyan
        Write-Host "1. Go to your repository on GitHub"
        Write-Host "2. Settings > Pages"
        Write-Host "3. Source: main branch, / (root)"
        Write-Host "4. Save"
        Write-Host ""
        $repoName = ($repoUrl -split '/')[-1] -replace '\.git$', ''
        $username = ($repoUrl -split '/')[-2]
        Write-Host "Your site will be live at: https://$username.github.io/$repoName/" -ForegroundColor Yellow
    } else {
        Write-Host "Error: Could not add remote. It might already exist." -ForegroundColor Red
        Write-Host "Run 'git remote -v' to see existing remotes." -ForegroundColor Yellow
    }
} else {
    Write-Host ""
    Write-Host "Skipped. You can set up the remote manually later." -ForegroundColor Yellow
    Write-Host "See QUICK_DEPLOY.md for detailed instructions." -ForegroundColor Cyan
}

Write-Host ""
Read-Host "Press Enter to exit"
