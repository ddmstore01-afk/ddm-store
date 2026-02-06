## 🚀 خطوات التثبيت والتشغيل

### المتطلبات
- Node.js (v14 أو أحدث)
- npm أو yarn
- MongoDB Atlas (مجاني)

### الخطوة 1: استنساخ المشروع
```bash
git clone <repo-url>
cd ddm-store
```

### الخطوة 2: إعداد Backend

```bash
cd backend
npm install
```

**أنشئ ملف `.env` بالمعلومات التالية:**
```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ddm-store
JWT_SECRET=your_secret_key_here_change_this
JWT_EXPIRE=7d
STRIPE_SECRET_KEY=sk_test_xxxxx
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

**شغّل الـ Backend:**
```bash
npm run dev
```

### الخطوة 3: إعداد Frontend

**في terminal جديد:**
```bash
cd frontend
npm install
npm start
```

**الـ Frontend سيفتح على:** http://localhost:3000

### الخطوة 4: اختبر الموقع

1. **التسجيل:** اذهب إلى Sign Up وأنشئ حساب جديد
2. **التصفح:** اعرض المنتجات وأضفها للسلة
3. **الدفع:** اكمل عملية الشراء

---

## 📋 ما يجب عليك فعله الآن:

### 1️⃣ **إعداد MongoDB (مهم جداً)**
- اذهب إلى https://www.mongodb.com/cloud/atlas
- أنشئ حساب مجاني
- أنشئ Cluster
- احصل على connection string
- ضعها في `.env` 

### 2️⃣ **إعداد Stripe (للدفع بالبطاقة)**
- اذهب إلى https://stripe.com
- أنشئ حساب تطوير مجاني
- احصل على Secret Key و Public Key
- ضعهما في `.env`

### 3️⃣ **تثبيت Dependencies**
```bash
cd backend
npm install
cd ../frontend
npm install
```

### 4️⃣ **تشغيل الموقع**
- شغّل Backend: `npm run dev` (في مجلد backend)
- شغّل Frontend: `npm start` (في مجلد frontend)

### 5️⃣ **إضافة منتجات تجريبية**
يمكنك إضافة منتجات عبر POST request أو dashboard

---

## ✅ تم إنشاء:
✓ Backend كامل مع Express/MongoDB
✓ Frontend مع React
✓ نظام المستخدمين والمصادقة
✓ نظام المنتجات والسلة
✓ نظام الطلبات
✓ 3 طرق دفع
✓ واجهة مستخدم حديثة وجميلة

---

## 📞 إذا واجهت أي مشكلة:

أخبرني بـ:
1. **الخطأ الذي تظهر**
2. **السطر الذي يسبب المشكلة**
3. **ما الذي كنت تفعل عندما حدثت المشكلة**

سأساعدك في حلها! 💪
