@echo off
REM 🚀 DDM Store Quick Setup Script for Windows
REM تشغيل سريع للموقع

echo.
echo ================================
echo 🛍️  DDM Store - بدء التشغيل
echo ================================
echo.

REM اختبر وجود Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js غير مثبت. يرجى تثبيته من https://nodejs.org
    pause
    exit /b 1
)

echo ✅ Node.js مثبت
echo.

REM إعداد Backend
echo 📦 تثبيت Backend...
cd backend
call npm install
echo ✅ Backend جاهز
echo.
cd ..

REM إعداد Frontend
echo 📦 تثبيت Frontend...
cd frontend
call npm install
echo ✅ Frontend جاهز
echo.
cd ..

echo ================================
echo ✅ تم الإعداد بنجاح!
echo ================================
echo.
echo 🚀 الآن لتشغيل الموقع:
echo.
echo 1️⃣  شغّل Backend (Command Prompt 1):
echo    cd backend
echo    npm run dev
echo.
echo 2️⃣  شغّل Frontend (Command Prompt 2):
echo    cd frontend
echo    npm start
echo.
echo 3️⃣  الموقع سيفتح على: http://localhost:3000
echo.
echo 💡 قبل البدء تأكد من:
echo    ✓ إنشاء MongoDB Atlas account
echo    ✓ إنشاء Stripe account
echo    ✓ تعبئة ملف .env
echo.
echo 📖 اقرأ SETUP_INSTRUCTIONS.md للتفاصيل الكاملة
echo.
pause
