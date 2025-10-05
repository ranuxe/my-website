@echo off
echo ========================================
echo   Ceylon Car Sale - Public Deployment
echo ========================================
echo.

echo Choose your deployment platform:
echo 1. Railway (Recommended - Free)
echo 2. Render (Free tier available)
echo 3. Heroku (Paid but reliable)
echo 4. DigitalOcean (Scalable)
echo 5. Vercel (Serverless)
echo.

set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" goto railway
if "%choice%"=="2" goto render
if "%choice%"=="3" goto heroku
if "%choice%"=="4" goto digitalocean
if "%choice%"=="5" goto vercel
goto invalid

:railway
echo.
echo ========================================
echo   Railway Deployment Instructions
echo ========================================
echo.
echo 1. Go to https://railway.app
echo 2. Sign up with GitHub
echo 3. Click "New Project"
echo 4. Select "Deploy from GitHub repo"
echo 5. Choose your repository
echo 6. Railway will automatically deploy!
echo.
echo Your app will be available at:
echo https://your-app-name.railway.app
echo.
echo Environment Variables to set:
echo - JWT_SECRET: Generate a secure random string
echo - NODE_ENV: production
echo.
goto end

:render
echo.
echo ========================================
echo   Render Deployment Instructions
echo ========================================
echo.
echo 1. Go to https://render.com
echo 2. Sign up with GitHub
echo 3. Click "New +" then "Web Service"
echo 4. Connect your GitHub repository
echo 5. Configure:
echo    - Build Command: npm install && npm run init-db
echo    - Start Command: npm start
echo    - Environment: Node
echo 6. Deploy!
echo.
echo Your app will be available at:
echo https://your-app-name.onrender.com
echo.
goto end

:heroku
echo.
echo ========================================
echo   Heroku Deployment Instructions
echo ========================================
echo.
echo 1. Go to https://heroku.com
echo 2. Create a new app
echo 3. Connect GitHub repository
echo 4. Set environment variables:
echo    - JWT_SECRET: Generate secure key
echo    - NODE_ENV: production
echo 5. Enable automatic deploys
echo 6. Deploy!
echo.
echo Your app will be available at:
echo https://your-app-name.herokuapp.com
echo.
goto end

:digitalocean
echo.
echo ========================================
echo   DigitalOcean Deployment Instructions
echo ========================================
echo.
echo 1. Go to https://digitalocean.com
echo 2. Create App Platform project
echo 3. Connect GitHub repository
echo 4. Configure:
echo    - Source: GitHub
echo    - Build Command: npm install && npm run init-db
echo    - Run Command: npm start
echo 5. Set environment variables
echo 6. Deploy!
echo.
goto end

:vercel
echo.
echo ========================================
echo   Vercel Deployment Instructions
echo ========================================
echo.
echo 1. Go to https://vercel.com
echo 2. Import your project
echo 3. Configure:
echo    - Framework: Other
echo    - Build Command: npm install
echo    - Output Directory: .
echo 4. Set environment variables
echo 5. Deploy!
echo.
goto end

:invalid
echo.
echo Invalid choice. Please run the script again.
echo.
goto end

:end
echo.
echo ========================================
echo   Important Security Notes
echo ========================================
echo.
echo 1. Change the default admin password
echo 2. Use a strong JWT_SECRET
echo 3. Enable HTTPS (most platforms do this automatically)
echo 4. Monitor your application logs
echo.
echo Your Ceylon Car Sale website will be live on the internet!
echo.
pause
