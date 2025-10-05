@echo off
echo ========================================
echo   Ceylon Car Sale - Database Setup
echo ========================================
echo.

echo Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo Error: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo Initializing database...
call npm run init-db

if %errorlevel% neq 0 (
    echo Error: Failed to initialize database
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Project Structure:
echo   public/     - Frontend files
echo   admin/      - Admin panel
echo   src/        - Backend server
echo   database/   - Database files
echo.
echo Default Admin Credentials:
echo   Username: admin
echo   Password: admin123
echo.
echo Access Points:
echo   Website: http://localhost:3000
echo   Admin:   http://localhost:3000/admin
echo.
echo Starting server...
echo Press Ctrl+C to stop the server
echo.

call npm start
