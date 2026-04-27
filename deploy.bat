@echo off
cd /d "%~dp0"
echo ============================================
echo  Tech Radar — Deploy
echo ============================================

:: ── 1. Git push (triggers Render auto-deploy) ────────────────────────────────
echo.
echo [1/3] Pushing to GitHub (triggers Render backend deploy)...
call push.bat
if errorlevel 1 ( echo ERROR: git push failed & pause & exit /b 1 )
echo Render will auto-deploy the backend from the latest commit.

:: ── 2. Build frontend ─────────────────────────────────────────────────────────
echo.
echo [2/3] Building frontend...
call npm run build
if errorlevel 1 ( echo ERROR: build failed & pause & exit /b 1 )

:: ── 3. Deploy to Firebase Hosting ────────────────────────────────────────────
echo.
echo [3/3] Deploying frontend to Firebase Hosting...
call firebase deploy --only hosting
if errorlevel 1 ( echo ERROR: Firebase deploy failed & pause & exit /b 1 )

echo.
echo ============================================
echo  Done!
echo  Backend:  https://tech-news-agg.onrender.com
echo  Frontend: https://tech-radar-f2952.web.app
echo ============================================
pause
