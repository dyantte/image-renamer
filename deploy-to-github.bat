@echo off
echo ========================================
echo  GitHub Pages Deployment Helper
echo ========================================
echo.

REM Check if git is initialized
if not exist .git (
    echo Initializing git repository...
    git init
)

REM Check if remote exists
git remote -v >nul 2>&1
if errorlevel 1 (
    echo.
    echo No GitHub remote found!
    echo.
    echo Please follow these steps:
    echo 1. Go to https://github.com/new
    echo 2. Create a new repository (e.g., "image-renamer")
    echo 3. Copy the repository URL
    echo 4. Run this command:
    echo    git remote add origin YOUR_REPO_URL
    echo.
    pause
    exit /b
)

echo.
echo Current status:
git status --short

echo.
echo ========================================
echo  Ready to deploy!
echo ========================================
echo.
echo Choose an option:
echo 1. Add, commit, and push to GitHub
echo 2. Just push (if already committed)
echo 3. Cancel
echo.
set /p choice="Enter choice (1-3): "

if "%choice%"=="1" (
    echo.
    echo Adding files...
    git add .
    echo.
    set /p message="Enter commit message (or press Enter for default): "
    if "%message%"=="" set message=Update application
    git commit -m "%message%"
    echo.
    echo Pushing to GitHub...
    git push -u origin main
    if errorlevel 1 (
        git push -u origin master
    )
    echo.
    echo Done! Now enable GitHub Pages:
    echo 1. Go to your repository on GitHub
    echo 2. Settings ^> Pages
    echo 3. Source: main branch, / (root)
    echo 4. Save
) else if "%choice%"=="2" (
    echo.
    echo Pushing to GitHub...
    git push -u origin main
    if errorlevel 1 (
        git push -u origin master
    )
    echo.
    echo Done!
) else (
    echo Cancelled.
)

echo.
pause
