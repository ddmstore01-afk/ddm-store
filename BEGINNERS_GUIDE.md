# 🎓 دليل المبتدئين - شرح مفصل

إذا كنت جديداً على البرمجة، هذا الدليل لك! 🚀

---

## 📚 المصطلحات الأساسية:

### Backend (الخلفية)
- الجزء السري من الموقع
- يعالج الطلبات
- يحفظ البيانات
- يدير الأمان

### Frontend (الواجهة)
- الجزء الذي تراه
- الألوان والأزرار
- النقرات والتفاعل

### Database (قاعدة البيانات)
- مكان حفظ المعلومات
- المستخدمين
- المنتجات
- الطلبات

### API
- طريقة التواصل بين Frontend و Backend
- تبادل البيانات

---

## 🔧 ما الذي تحتاجه قبل البدء:

### 1. Node.js
**ما هو؟** برنامج يسمح بتشغيل JavaScript على الكمبيوتر

**كيف تثبته:**
1. اذهب إلى https://nodejs.org
2. اضغط على الإصدار LTS (الأخضر)
3. حمّل واتبع التعليمات

**اختبر التثبيت:**
```bash
node --version  # يجب أن يظهر رقم الإصدار
npm --version   # يجب أن يظهر رقم الإصدار
```

### 2. Text Editor أو IDE
**ما هو؟** برنامج لكتابة الكود

**اختيارات مجانية:**
- Visual Studio Code (الأفضل والأشهر)
- Sublime Text
- Atom

**نصيحة:** استخدم Visual Studio Code

### 3. Terminal/Command Prompt
**ما هو؟** برنامج سطر الأوامر لتنفيذ الأوامر

**كيفية الفتح:**
- **Windows:** اضغط `Windows Key + R` واكتب `cmd`
- **Mac:** Cmd + Space واكتب `Terminal`
- **Linux:** Ctrl + Alt + T

---

## 📝 فهم البنية الأساسية:

### مثال بسيط: متجر قهوة

```
Frontend (الموقع)
   ↓
المستخدم يزور الموقع
   ↓
يختار قهوة
   ↓
يضغط "أضف للسلة"
   ↓
Backend يستقبل الطلب
   ↓
Database يحفظ الطلب
   ↓
Frontend يعرض "تم الإضافة" ✅
```

---

## 🚀 الخطوات بالتفصيل:

### خطوة 1: فتح Terminal

**في Windows:**
```
1. اضغط Windows Key + R
2. اكتب: cmd
3. اضغط Enter
```

**ستظهر نافذة سوداء** - هذا هو Terminal

### خطوة 2: الذهاب لمجلد المشروع

```bash
cd C:\Users\aouis\Desktop\ddm-store
```

**شرح الأمر:**
- `cd` = غيّر المجلد (Change Directory)
- `C:\Users\aouis\Desktop\ddm-store` = اسم المجلد

اضغط Enter ✅

### خطوة 3: تثبيت Backend

```bash
cd backend
npm install
```

**شرح:**
- `cd backend` = ادخل مجلد backend
- `npm install` = ثبّت جميع الحزم المطلوبة

⏳ **قد يستغرق 2-3 دقائق** ✅

### خطوة 4: أنشئ ملف .env

**اذهب لـ Visual Studio Code:**

1. افتح مجلد `backend`
2. انقر اليمين على المجلد
3. اختر "New File"
4. اكتب `.env` كاسم الملف

**اكتب فيه هذا:**
```
PORT=5000
MONGODB_URI=mongodb+srv://testuser:testpass@cluster0.xxxxx.mongodb.net/ddm-store
JWT_SECRET=mySecretKey123456789
STRIPE_SECRET_KEY=sk_test_xxxxxxxx
STRIPE_PUBLIC_KEY=pk_test_xxxxxxxx
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

**احفظ الملف:** Ctrl + S

### خطوة 5: شغّل Backend

في نفس Terminal:
```bash
npm run dev
```

**يجب يظهر:**
```
🚀 Server running on port 5000
✅ MongoDB Connected
```

✅ **تم! Backend يعمل**

---

## 🌐 الخطوة 6: تشغيل Frontend

**افتح Terminal جديد:**
- اضغط Ctrl + Shift + T (إذا كان في VS Code)
- أو افتح CMD جديد

```bash
cd C:\Users\aouis\Desktop\ddm-store\frontend
npm install
npm start
```

⏳ **قد يستغرق دقيقة أو دقيقتين**

**بعد الانتهاء:**
- سيفتح المتصفح تلقائياً
- أو اذهب إلى: http://localhost:3000

✅ **تم! الموقع يعمل**

---

## 🎮 الآن اختبر الموقع:

### اختبار 1: التسجيل
1. اضغط "انشئ حساب" (Sign Up)
2. أدخل بيانات وهمية:
   - الاسم: أحمد
   - البريد: ahmed@example.com
   - الهاتف: 01234567890
   - كلمة المرور: 123456
3. اضغط "إنشاء الحساب"

**النتيجة:** يجب أن يقبل الحساب ✅

### اختبار 2: تسجيل الدخول
1. اضغط "تسجيل الدخول"
2. أدخل نفس البيانات
3. اضغط "تسجيل الدخول"

**النتيجة:** يجب أن يدخلك ✅

---

## 📂 فهم هيكل الملفات:

### `backend/`:
```
models/         - قاعدة البيانات
controllers/    - المنطق
routes/         - الروابط
middleware/     - الحماية
server.js       - تشغيل السيرفر
.env            - المتغيرات السرية
```

### `frontend/`:
```
public/         - الملفات العامة
src/
  components/   - الأزرار والعناصر
  pages/        - الصفحات الكاملة
  styles/       - الألوان والتصاميم
  context/      - إدارة الحالة
  App.js        - بداية التطبيق
```

---

## 🆘 أكثر الأخطاء وحلولها:

### ❌ "npm: command not found"
**السبب:** Node.js غير مثبت
**الحل:** ثبّت Node.js من nodejs.org

### ❌ "EADDRINUSE: address already in use"
**السبب:** الـ port 5000 مشغول
**الحل:** غيّر الـ PORT في `.env` إلى 5001

### ❌ "Cannot GET /api/health"
**السبب:** Backend معطل
**الحل:** تأكد من تشغيل Backend

### ❌ "MongoNetworkError"
**السبب:** قاعدة البيانات معطلة
**الحل:** تحقق من الـ MongoDB connection string

---

## 💡 نصائح مهمة:

### 1. الـ Terminal والمجلدات
- تأكد دائماً من أنك في المجلد الصحيح
- استخدم `pwd` لمعرفة المجلد الحالي

### 2. الأوامر الأساسية:
```bash
npm install     # ثبّت الحزم
npm start       # شغّل التطبيق
npm run dev     # شغّل في وضع التطوير
Ctrl + C        # أوقف التشغيل
```

### 3. حفظ الملفات:
- احفظ كل تغيير: Ctrl + S
- المتصفح سيعيد تحميل المشروع تلقائياً

---

## 🎓 تعلم أكثر:

### موارد مفيدة:
- **JavaScript:** https://www.w3schools.com/js/
- **React:** https://react.dev
- **Node.js:** https://nodejs.org/docs/
- **MongoDB:** https://docs.mongodb.com

---

## 🎉 تهانينا!

الآن أنت تفهم كيف يعمل الموقع! 
الخطوة التالية: **إضافة المنتجات والاختبار الفعلي**

---

**ملاحظة:** لا تتردد في السؤال إذا احتجت مساعدة! 💪
