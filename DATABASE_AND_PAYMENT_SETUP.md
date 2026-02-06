# 🔧 دليل إعداد MongoDB و Stripe

## 📊 إعداد MongoDB Atlas (مجاني)

### الخطوة 1: أنشئ حسابك
1. اذهب إلى: https://www.mongodb.com/cloud/atlas
2. اضغط على "Sign Up"
3. عبئ بيانات حسابك وتسجيل الدخول

### الخطوة 2: أنشئ Cluster
1. بعد التسجيل، اضغط "Build a Cluster"
2. اختر الخطة المجانية "FREE"
3. اختر أقرب منطقة (مثل Europe)
4. اضغط "CREATE"

```
⏳ قد يستغرق 5-10 دقائق للإنشاء
```

### الخطوة 3: احصل على Connection String
1. بعد إنشاء Cluster، اضغط "Connect"
2. اختر "Connect your application"
3. انسخ الـ Connection String (يبدأ بـ mongodb+srv://)
4. استبدل `<password>` بـ كلمة مرور قوية

مثال:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ddm-store
```

### الخطوة 4: أضفها للـ .env
في ملف `backend/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ddm-store
```

### الخطوة 5: اختبر الاتصال
شغّل الـ Backend وتأكد من الرسالة:
```
✅ MongoDB Connected
```

---

## 💳 إعداد Stripe (مجاني)

### الخطوة 1: أنشئ حسابك
1. اذهب إلى: https://stripe.com
2. اضغط "Sign up"
3. أدخل بريدك الإلكتروني وكلمة السر

### الخطوة 2: تفعيل Mode التطوير
1. بعد أول تسجيل دخول
2. تأكد أنك في "Test Mode" (يجب أن تكون في الأعلى)
3. لن تحتاج لإدخال معلومات بنكية للعمل بـ Test Mode

### الخطوة 3: احصل على API Keys
1. اذهب إلى "Developers" > "API Keys"
2. انسخ:
   - **Secret Key** (يبدأ بـ `sk_test_`)
   - **Publishable Key** (يبدأ بـ `pk_test_`)

### الخطوة 4: ضعها في .env
في ملف `backend/.env`:
```
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxx
STRIPE_PUBLIC_KEY=pk_test_xxxxxxxxxxxxx
```

في ملف `frontend/.env` (if needed):
```
REACT_APP_STRIPE_KEY=pk_test_xxxxxxxxxxxxx
```

### الخطوة 5: بطاقات الاختبار
استخدم هذه البطاقات للاختبار:

| البطاقة | الحالة | استخدام |
|--------|---------|----------|
| `4242 4242 4242 4242` | ✅ ناجحة | اختبر عملية دفع ناجحة |
| `4000 0000 0000 0002` | ❌ مرفوضة | اختبر فشل الدفع |
| `4000 0025 0000 3155` | ⚠️ يحتاج 3D Secure | اختبر التحقق |

التاريخ والـ CVC: يمكن أي أرقام مستقبلية

### الخطوة 6: اختبر الدفع
في الموقع:
1. أنشئ طلب وجهز للدفع
2. اختر "دفع بالبطاقة"
3. أدخل: `4242 4242 4242 4242`
4. تاريخ: `12/25` (أي تاريخ مستقبل)
5. CVC: `123`
6. يجب أن يكون الدفع ناجح ✅

---

## 🔍 اختبر الاتصالات

### اختبر MongoDB:
```javascript
// في server.js نهاية الملف يجب أن تظهر:
✅ MongoDB Connected
```

### اختبر Stripe:
```javascript
// جرب POST على /api/payments/card
// يجب أن يعمل بدون أخطاء
```

### اختبر الـ API:
```bash
# في Postman أو Terminal:
curl http://localhost:5000/api/health
# يجب أن يرد:
{ "status": "✅ Server is running" }
```

---

## 🆘 مشاكل شائعة وحلولها

### ❌ "Failed to connect to MongoDB"
**السبب:** Connection String خاطئ أو IP مش مصرح
**الحل:**
- تأكد من الـ URL صحيح
- في MongoDB Atlas، روح Network Access > Add IP Address
- أضف `0.0.0.0/0` للسماح من كل IP

### ❌ "Invalid Stripe API Key"
**السبب:** API Key مش صحيح أو مش sk_test_
**الحل:**
- تأكد من استخدام `sk_test_` مش `pk_test_`
- أعد نسخ المفتاح من Stripe

### ❌ "Payment processing failed"
**السبب:** Stripe Key مش موجود أو خاطئ
**الحل:**
- قم بإعادة التحقق من المفاتيح
- تأكد من أنك في Test Mode

---

## ✅ بعد الإعداد الناجح

يجب أن تظهر لك:
```
✅ MongoDB Connected
🚀 Server running on port 5000
✅ Frontend running on port 3000
```

الآن أنت جاهز! 🚀

---

**ملاحظة:** هذه المفاتيح للاختبار فقط. عند الإطلاق الفعلي، احصل على مفاتيح حقيقية من Stripe.
