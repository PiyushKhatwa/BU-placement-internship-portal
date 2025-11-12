@echo off
echo Starting BU Placement Portal Services...
echo.

REM Start Auth Service
echo Starting Auth Service on port 4000...
start cmd /k "cd services\auth && npm install && npm start"
timeout /t 2 >nul

REM Start User Service
echo Starting User Service on port 4001...
start cmd /k "cd services\user && npm install && npm start"
timeout /t 2 >nul

REM Start Internship Service
echo Starting Internship Service on port 4002...
start cmd /k "cd services\internship && npm install && npm start"
timeout /t 2 >nul

REM Start Application Service
echo Starting Application Service on port 4003...
start cmd /k "cd services\application && npm install && npm start"
timeout /t 2 >nul

REM Start Admin Service
echo Starting Admin Service on port 4004...
start cmd /k "cd services\admin && npm install && npm start"
timeout /t 2 >nul

REM Start Notification Service
echo Starting Notification Service on port 4005...
start cmd /k "cd services\notification && npm install && npm start"
timeout /t 2 >nul

REM Start Frontend
echo Starting Frontend on port 3000...
start cmd /k "cd frontend && npm install && npm run dev"

echo.
echo All services are starting in separate windows...
echo Frontend will be available at: http://localhost:3000
echo.
echo Press any key to exit this window (services will continue running)
pause >nul
