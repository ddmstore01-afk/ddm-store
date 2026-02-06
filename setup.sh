#!/bin/bash

# 🚀 DDM Store Quick Setup Script
# تشغيل سريع للموقع

echo "================================"
echo "🛍️  DDM Store - بدء التشغيل"
echo "================================"

# اختبر وجود Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js غير مثبت. يرجى تثبيته من https://nodejs.org"
    exit 1
fi

echo "✅ Node.js مثبت"
echo ""

# إعداد Backend
echo "📦 تثبيت Backend..."
cd backend
npm install
echo "✅ Backend جاهز"
echo ""

# إعداد Frontend  
echo "📦 تثبيت Frontend..."
cd ../frontend
npm install
echo "✅ Frontend جاهز"
echo ""

echo "================================"
echo "✅ تم الإعداد بنجاح!"
echo "================================"
echo ""
echo "🚀 الآن لتشغيل الموقع:"
echo ""
echo "1️⃣  شغّل Backend (Terminal 1):"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "2️⃣  شغّل Frontend (Terminal 2):"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "3️⃣  الموقع سيفتح على: http://localhost:3000"
echo ""
echo "💡 قبل البدء تأكد من:"
echo "   ✓ إنشاء MongoDB Atlas account"
echo "   ✓ إنشاء Stripe account"
echo "   ✓ تعبئة ملف .env"
echo ""
echo "📖 اقرأ SETUP_INSTRUCTIONS.md للتفاصيل الكاملة"
