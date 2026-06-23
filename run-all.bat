@echo off
echo =========================================
echo   Starting Money Transfer System
echo =========================================

echo Starting Backend Server in the background...
start /B cmd /c "cd backend && ..\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run"

echo Starting Frontend Server...
cd frontend
npm start
