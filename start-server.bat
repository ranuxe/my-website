@echo off
echo ========================================
echo   Ceylon Car Sale - Server Startup
echo ========================================
echo.

echo Project Structure:
echo   public/     - Frontend files
echo   admin/      - Admin panel
echo   src/        - Backend server
echo   database/   - Database files
echo.

echo Starting server...
echo.
echo Access Points:
echo   Website: http://localhost:3000
echo   Admin:   http://localhost:3000/admin
echo.
echo Default Admin Credentials:
echo   Username: admin
echo   Password: admin123
echo.
echo Press Ctrl+C to stop the server
echo.

node src/server.js
