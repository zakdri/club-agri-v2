@echo off
setlocal EnableExtensions
cd /d "%~dp0" || goto :failed

git rev-parse --is-inside-work-tree >nul 2>&1
if errorlevel 1 (
    echo This folder is not a Git project.
    goto :done
)

set "V2_REMOTE="
for /f "delims=" %%R in ('git remote get-url preview-v2 2^>nul') do set "V2_REMOTE=%%R"
if /I not "%V2_REMOTE%"=="https://github.com/zakdri/club-agri-v2.git" (
    echo V2 remote was not found or does not match the Club AGRI V2 repository.
    goto :done
)

set "CURRENT_BRANCH="
for /f "delims=" %%B in ('git branch --show-current 2^>nul') do set "CURRENT_BRANCH=%%B"
if /I not "%CURRENT_BRANCH%"=="codex/preview-v2" (
    echo Switch to the codex/preview-v2 branch before publishing.
    goto :done
)

echo Preparing Club AGRI V2 changes...
git add -u -- .
if errorlevel 1 goto :failed

rem Stage project files and generated site files, while leaving loose source videos and documents unstaged.
git add -A -- push.bat AGENTS.md ARCHITECTURE.md README.md DESIGN.md *.html assets src scripts docs .github package.json package-lock.json .gitignore
if errorlevel 1 goto :failed

git diff --cached --quiet
if errorlevel 2 goto :failed
if errorlevel 1 goto :commit

echo No project changes to publish.
goto :done

:commit
git commit -m "Update Club AGRI V2 preview"
if errorlevel 1 goto :failed

git push preview-v2 HEAD:main
if errorlevel 1 goto :failed

echo Changes pushed to V2. GitHub Pages will publish them automatically.
goto :done

:failed
echo Publishing stopped because Git reported an error.

:done
echo.
pause
endlocal
