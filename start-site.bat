@echo off
REM Double-click to start the site. It always runs from this folder and uses the local database.
cd /d "%~dp0"
set DATABASE_URL=
set DATABASE_AUTH_TOKEN=
echo Starting the site at http://localhost:3000 ...
call npm start
pause
