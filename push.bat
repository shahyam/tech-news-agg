@echo off
cd /d "%~dp0"

:: ── Ensure git repo ───────────────────────────────────────────────────────────
git rev-parse --git-dir >nul 2>&1
if errorlevel 1 (
    git init
    echo Initialized git repo.
)

:: ── Add .gitignore if missing ─────────────────────────────────────────────────
if not exist ".gitignore" (
    echo node_modules/> .gitignore
    echo dist/>> .gitignore
    echo .env>> .gitignore
    echo .env.local>> .gitignore
    echo .firebase/>> .gitignore
    git add .gitignore
    git commit -m "chore: add .gitignore"
    echo Created .gitignore
)

:: ── Micro commits: one commit per changed file ────────────────────────────────
for /f "delims=" %%F in ('git diff --name-only HEAD 2^>nul') do (
    git add "%%F"
    git commit -m "update: %%F"
    echo Committed: %%F
)

:: ── New/untracked files ───────────────────────────────────────────────────────
for /f "delims=" %%F in ('git ls-files --others --exclude-standard 2^>nul') do (
    git add "%%F"
    git commit -m "add: %%F"
    echo Committed: %%F
)

:: ── Push ─────────────────────────────────────────────────────────────────────
git push -u origin main 2>nul || git push -u origin master
echo Done.
