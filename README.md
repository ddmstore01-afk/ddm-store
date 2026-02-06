# 🛍️ DDM Store - متجر إلكتروني جزائري

## نظرة عامة
Ecommerce platform كاملة ومتكاملة للتجارة الإلكترونية في الجزائر مع دعم 3 طرق دفع.

## المميزات الرئيسية

✅ **نظام المستخدمين**
- تسجيل حساب جديد
- تسجيل دخول آمن مع JWT
- إدارة الملف الشخصي
- تشفير كلمات المرور

✅ **نظام المنتجات**
- عرض جميع المنتجات
- البحث والفلترة حسب الفئة
- إدارة المخزون

✅ **سلة التسوق**
- إضافة المنتجات للسلة
- تعديل الكمية
- حساب السعر النهائي

✅ **نظام الطلبات**
- إنشاء وتتبع الطلبات
- عرض تاريخ الطلبات

✅ **طرق الدفع الثلاثة**
- 💳 بطاقة بنكية (Stripe)
- 📮 البريد الجزائري (Bpost)
- 🏪 الدفع عند الاستلام (COD)

✅ **الأمان**
- Authentication مع JWT
- تشفير البيانات الحساسة
- حماية من الثغرات الشائعة

## البنية التقنية

### Backend
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Payment**: Stripe API
- **Email**: NodeMailer

### Frontend
- **Library**: React
- **Routing**: React Router v6
- **Styling**: CSS3
- **State Management**: Context API

## التثبيت والتشغيل

### 1️⃣ تثبيت Backend

```bash
cd backend
npm install
```

**أنشئ ملف `.env`:**
```
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/ddm-store
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLIC_KEY=pk_test_your_key
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

**شغّل الـ Backend:**
```bash
npm run dev
```

### 2️⃣ تثبيت Frontend

```bash
cd frontend
npm install
```

**شغّل الـ Frontend:**
```bash
npm start
```

## استخدام قاعدة البيانات MongoDB

### الخطوة 1: أنشئ حساب مجاني على MongoDB Atlas
- اذهب إلى https://www.mongodb.com/cloud/atlas
- أنشئ حساب مجاني
- أنشئ Cluster جديد

### الخطوة 2: احصل على connection string
```
mongodb+srv://username:password@cluster.mongodb.net/dbname
```

### الخطوة 3: ضع الـ connection string في ملف `.env`

## إضافة منتجات تجريبية

استخدم Postman أو cURL لإضافة منتجات:

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "اسم المنتج",
    "description": "وصف المنتج",
    "price": 5000,
    "category": "electronics",
    "stock": 10,
    "image": "url_of_image"
  }'
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - تسجيل
- `POST /api/auth/login` - تسجيل الدخول
- `GET /api/auth/me` - الملف الشخصي
- `PUT /api/auth/profile` - تحديث الملف

### Products
- `GET /api/products` - جميع المنتجات
- `GET /api/products/:id` - منتج واحد
- `POST /api/products` - إنشاء منتج
- `PUT /api/products/:id` - تعديل منتج
- `DELETE /api/products/:id` - حذف منتج

### Cart
- `GET /api/cart` - عرض السلة
- `POST /api/cart` - إضافة للسلة
- `PUT /api/cart/:productId` - تعديل الكمية
- `DELETE /api/cart/:productId` - حذف من السلة

### Orders
- `GET /api/orders` - طلباتي
- `POST /api/orders` - إنشاء طلب
- `GET /api/orders/:id` - تفاصيل الطلب

### Payments
- `POST /api/payments/card` - دفع بالبطاقة
- `POST /api/payments/postal` - دفع بريدي
- `POST /api/payments/cod` - دفع عند الاستلام

## الترخيص
MIT

## الدعم الفني
للمساعدة والاستفسارات، تواصل معنا عبر البريد الإلكتروني.

---
🚀 **الموقع قيد التطوير والتحديث المستمر**
