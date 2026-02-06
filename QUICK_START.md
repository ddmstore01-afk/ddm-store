# 🎯 دليل سريع 5 دقائق

## ⏱️ المتطلبات قبل البدء (1 دقيقة):
- ✅ Node.js مثبت (https://nodejs.org)
- ✅ حساب MongoDB Atlas (مجاني)
- ✅ حساب Stripe (مجاني)

---

## 📋 الخطوات (4 دقائق):

### 1️⃣ تنزيل المشروع (30 ثانية)
```bash
# المجلد موجود بالفعل!
cd c:\Users\aouis\Desktop\ddm-store
```

### 2️⃣ إنشاء ملف .env (30 ثانية)
**في مجلد `backend`:**
```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/ddm-store
JWT_SECRET=anySecretKeyChange123
STRIPE_SECRET_KEY=sk_test_xxxxx
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### 3️⃣ تثبيت الحزم (2 دقيقة)
```bash
# في مجلد backend
npm install

# في مجلد frontend (terminal جديد)
npm install
```

### 4️⃣ تشغيل الموقع (30 ثانية)
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend (اضغط Ctrl+Shift+T)
cd frontend
npm start
```

---

## ✅ سيفتح الموقع على:
```
http://localhost:3000
```

## 🧪 اختبر الموقع:
1. **إنشاء حساب** - Sign Up
2. **تصفح المنتجات** - Products (قد تكون فارغة في البداية)
3. **تسجيل الدخول** - Log In
4. **إضافة منتج** - نستطيع تحضيره الآن

---

## 🚨 أكثر مشاكل شائعة:

### ❌ "Cannot find module express"
```bash
# الحل:
cd backend
npm install
```

### ❌ "Port 5000 already in use"
```bash
# غير الـ PORT في .env
PORT=5001
```

### ❌ "MongoDB connection error"
```
- عطّل VPN أو Proxy
- تأكد من Internet Connection
- تحقق من الـ IP Whitelist في MongoDB
```

---

## 📞 إذا احتجت مساعدة:
1. اقرأ ملف SETUP_INSTRUCTIONS.md
2. اقرأ ملف DATABASE_AND_PAYMENT_SETUP.md
3. اعكس شاشتك وتحدث معي عن الخطأ

---

**تهانينا! أنت الآن لديك موقع متكامل! 🎉**
