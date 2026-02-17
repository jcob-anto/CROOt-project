@echo off
echo ===========================================
echo AI Recruiting Platform Setup
echo ===========================================

cd ai-recruiting-platform

echo.
echo [1/3] Installing dependencies...
call npm install

echo.
echo [2/3] Generating Database Client...
call npx prisma generate

echo.
echo [3/3] Starting Development Server...
echo.
echo Please ensure you have updated the .env file with your Database URL!
echo.
npm run dev
