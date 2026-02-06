# 📁 هيكل المشروع

```
ddm-store/
│
├── backend/                          # سيرفر التطبيق
│   ├── models/                       # نماذج قاعدة البيانات
│   │   ├── User.js                  # نموذج المستخدم
│   │   ├── Product.js               # نموذج المنتج
│   │   ├── Order.js                 # نموذج الطلب
│   │   └── Cart.js                  # نموذج السلة
│   │
│   ├── controllers/                  # منطق العمليات
│   │   ├── authController.js        # تسجيل وتسجيل الدخول
│   │   ├── productController.js     # إدارة المنتجات
│   │   ├── cartController.js        # إدارة السلة
│   │   ├── orderController.js       # إدارة الطلبات
│   │   └── paymentController.js     # معالجة الدفعات
│   │
│   ├── routes/                       # المسارات والـ API Endpoints
│   │   ├── auth.js                  # مسارات التسجيل
│   │   ├── products.js              # مسارات المنتجات
│   │   ├── cart.js                  # مسارات السلة
│   │   ├── orders.js                # مسارات الطلبات
│   │   └── payments.js              # مسارات الدفع
│   │
│   ├── middleware/                   # وسائط معالجة الطلبات
│   │   ├── auth.js                  # التحقق من JWT
│   │   └── errorHandler.js          # معالجة الأخطاء
│   │
│   ├── utils/                        # دوال مساعدة
│   │
│   ├── server.js                     # ملف تشغيل السيرفر
│   ├── package.json                  # حزم Node.js
│   └── .env.example                  # مثال متغيرات البيئة
│
├── frontend/                         # تطبيق React
│   ├── public/                       # ملفات عامة
│   │   └── index.html               # الصفحة الرئيسية
│   │
│   ├── src/                          # كود التطبيق
│   │   ├── components/               # مكونات إعادة الاستخدام
│   │   │   └── Navbar.js            # شريط التنقل
│   │   │
│   │   ├── pages/                    # صفحات رئيسية
│   │   │   ├── Home.js              # الصفحة الرئيسية
│   │   │   ├── Login.js             # صفحة تسجيل الدخول
│   │   │   ├── Register.js          # صفحة إنشاء حساب
│   │   │   ├── Products.js          # صفحة المنتجات
│   │   │   ├── Cart.js              # صفحة السلة
│   │   │   ├── Orders.js            # صفحة الطلبات
│   │   │   └── Profile.js           # صفحة الملف الشخصي
│   │   │
│   │   ├── context/                  # Context API للحالة
│   │   │   ├── AuthContext.js       # حالة التسجيل
│   │   │   └── CartContext.js       # حالة السلة
│   │   │
│   │   ├── styles/                   # ملفات CSS
│   │   │   ├── global.css           # التنسيقات العامة
│   │   │   ├── navbar.css           # تنسيق شريط التنقل
│   │   │   ├── auth.css             # تنسيق صفحات التسجيل
│   │   │   ├── home.css             # تنسيق الصفحة الرئيسية
│   │   │   ├── products.css         # تنسيق قائمة المنتجات
│   │   │   ├── cart.css             # تنسيق السلة
│   │   │   ├── orders.css           # تنسيق الطلبات
│   │   │   └── profile.css          # تنسيق الملف الشخصي
│   │   │
│   │   ├── App.js                   # الملف الرئيسي للتطبيق
│   │   └── index.js                 # نقطة البداية
│   │
│   └── package.json                  # حزم React
│
├── README.md                         # شرح المشروع
├── SETUP_INSTRUCTIONS.md             # تعليمات التثبيت
├── DATABASE_AND_PAYMENT_SETUP.md     # إعداد قاعدة البيانات والدفع
├── PAYMENT_GUIDE.md                  # شرح طرق الدفع
├── CHECKLIST.md                      # قائمة المهام
└── .gitignore                        # ملفات يتم تجاهلها

```

---

## 📊 شرح الأجزاء الرئيسية

### **Backend مهامه:**
1. ✅ تخزين البيانات في قاعدة البيانات
2. ✅ المصادقة والأمان
3. ✅ معالجة الدفعات
4. ✅ إرسال البيانات للـ Frontend

### **Frontend مهامه:**
1. ✅ عرض المنتجات والصفحات
2. ✅ التفاعل معها من المستخدم
3. ✅ إرسال الطلبات للـ Backend
4. ✅ عرض النتائج بتصميم جميل

### **قاعدة البيانات:**
1. ✅ حفظ المستخدمين
2. ✅ حفظ المنتجات
3. ✅ حفظ الطلبات والدفعات
4. ✅ السلات المحفوظة

---

## 🔄 كيف يعمل التطبيق:

```
المستخدم (Frontend)
        ↓
    يختار منتج
        ↓
    يضغط "إضافة للسلة"
        ↓
    React يرسل طلب للـ Backend
        ↓
    Backend يعدل قاعدة البيانات
        ↓
    Frontend يعرض رسالة "تم الإضافة" ✅
```

---

## 💾 قاعدة البيانات MongoDB:

### Collections (الجداول):
```
Users
├── id
├── name
├── email
├── password (مشفرة)
├── phone
└── address

Products
├── id
├── name
├── price
├── description
├── image
├── stock
└── seller

Orders
├── id
├── user
├── items
├── totalAmount
├── status
└── paymentMethod

Carts
├── user
├── items
└── totalPrice
```

---

## 🚀 كيفية الملفات تعمل معاً:

```
1. المستخدم يفتح Frontend في المتصفح
2. Frontend يحميل React App
3. عند التسجيل، يرسل البيانات للـ Backend
4. Backend يحفظها في MongoDB
5. Backend يرسل Token JWT
6. عند كل طلب، يرسل Token للتحقق
7. Backend يتحقق ويرسل البيانات
8. Frontend يعرضها بشكل جميل
```

---

## 📝 ملفات مهمة لتعديلها:

### للإضافات المستقبلية:
- `backend/.env` - المتغيرات الحساسة
- `backend/server.js` - إضافة middleware جديد
- `frontend/src/App.js` - إضافة صفحات جديدة
- `frontend/src/pages/` - صفحات جديدة

---

الآن فهمت البناء الكامل! 🎉
