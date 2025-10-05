@echo off
echo ========================================
echo   Ceylon Car Sale - GitHub Upload
echo ========================================
echo.

echo This script will help you upload your project to GitHub
echo for public IP deployment.
echo.

echo Step 1: Create GitHub Repository
echo 1. Go to https://github.com
echo 2. Click "New repository"
echo 3. Name it: ceylon-car-sale
echo 4. Make it PUBLIC
echo 5. Don't initialize with README
echo.

echo Step 2: Upload Files
echo After creating the repository, GitHub will show you commands.
echo Use these commands in Git Bash or Command Prompt:
echo.

echo git init
echo git add .
echo git commit -m "Initial commit - Ceylon Car Sale"
echo git branch -M main
echo git remote add origin https://github.com/YOUR_USERNAME/ceylon-car-sale.git
echo git push -u origin main
echo.

echo Step 3: Deploy to Railway
echo 1. Go to https://railway.app
echo 2. Sign up with GitHub
echo 3. Click "New Project"
echo 4. Select "Deploy from GitHub repo"
echo 5. Choose ceylon-car-sale
echo 6. Wait for deployment!
echo.

echo Your public URL will be:
echo https://ceylon-car-sale-production.up.railway.app
echo.

echo ========================================
echo   Alternative: Manual File Upload
echo ========================================
echo.

echo If you don't have Git installed:
echo 1. Go to your GitHub repository
echo 2. Click "uploading an existing file"
echo 3. Drag and drop all your project files
echo 4. Commit the changes
echo 5. Follow Railway deployment steps
echo.

echo ========================================
echo   Files to Upload
echo ========================================
echo.

echo Make sure to upload these files:
echo - public/ (folder with index.html, styles.css, script.js)
echo - admin/ (folder with admin.html, admin.js)
echo - src/ (folder with server.js)
echo - database/ (folder with init-db.js, cars.db)
echo - package.json
echo - railway.json
echo - render.yaml
echo - All .md files
echo.

echo ========================================
echo   After Upload
echo ========================================
echo.

echo 1. Your website will be live at Railway URL
echo 2. Test the website from your phone
echo 3. Share the URL with customers
echo 4. Access admin panel at /admin
echo.

echo Your Ceylon Car Sale website will be accessible worldwide!
echo.

pause
