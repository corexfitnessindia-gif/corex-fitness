@echo off
cd /d "%~dp0"
echo Starting CoreX Fitness at http://localhost:3000
call npm.cmd run dev
pause
