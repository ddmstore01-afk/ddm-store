c:\Users\aouis\Desktop\ddm-store# 🎬 🎬 ابدأ الآن! (خطوات 3 فقط)

## الخطوة 1️⃣: انسخ ملف البيئة

افتح مجلد `backend` في VS Code وأنشئ ملف `.env`:

```
PORT=5000
MONGODB_URI=mongodb+srv://testuser:testpass@cluster0.xxx.mongodb.net/ddm-store
JWT_SECRET=your_secret_key_here_123456
STRIPE_SECRET_KEY=sk_test_51234567890
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

**💾 احفظ الملف**

---

## الخطوة 2️⃣: ثبّت الحزم

افتح Terminal في مجلد المشروع:

```bash
# Backend
cd backend
npm install

# (انتظر الانتهاء)

# Frontend
cd ../frontend  
npm install

# (انتظر الانتهاء)
```

---

## الخطوة 3️⃣: شغّل الموقع

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**يجب تظهر:**
```
🚀 Server running on port 5000
```

---

**Terminal 2 - Frontend** (اضغط Ctrl+Shift+T):
```bash
cd frontend
npm start
```

**المتصفح سيفتح تلقائياً على:**
```
http://localhost:3000
```

---

## ✅ تم!

**موقعك الآن تشتغل!** 🎉

---

## 🧪 اختبر سريع:

1. **اضغط "إنشاء حساب"**
2. **أدخل بيانات وهمية**
3. **اضغط "إنشاء الحساب"**

**يجب يقول "✅ تم بنجاح"**

---

## 📖 للمزيد من التفاصيل:

- **QUICK_START.md** - بدء سريع
- **BEGINNERS_GUIDE.md** - شرح مفصل
- **DATABASE_AND_PAYMENT_SETUP.md** - إعداد MongoDB و Stripe

---

**🎉 تهانينا!**  
**موقعك الآن حي وجاهز للعمل!**

---

## 🆘 إذا واجهت مشاكل:

```bash
# المشكلة: "Port already in use"
# الحل: غيّر PORT في .env إلى 5001

# المشكلة: "npm command not found"
# الحل: ثبّت Node.js من nodejs.org

# المشكلة: "Cannot find module"
# الحل: تأكد من npm install في كل مجلد
```

---

**الآن أنت جاهز!** 💪
