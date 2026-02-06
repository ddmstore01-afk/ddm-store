# 🛒 إضافة منتجات تجريبية

## أسهل طريقة: استخدام Postman

### خطوة 1: ثبّت Postman
- اذهب إلى https://www.postman.com/downloads/
- ثبّت وافتح Postman

### خطوة 2: سجّل حساب جديد أولاً

**في متصفحك:**
1. اذهب إلى http://localhost:3000
2. اضغط "إنشاء حساب"
3. ملئ البيانات:
```
الاسم: أحمد محمد
البريد: ahmed@store.com
الهاتف: 0123456789
كلمة المرور: 123456
```
4. انسخ `Authorization Token` من الكونسول (F12)

### خطوة 3: أضف منتج في Postman

**اضغط "+" لإنشاء request جديد**

#### Request الأول:
```
Method: POST
URL: http://localhost:5000/api/products

Headers:
- Content-Type: application/json
- Authorization: Bearer YOUR_TOKEN_HERE

Body (raw JSON):
{
  "name": "هاتف ذكي Samsung",
  "description": "هاتف حديث بأفضل مواصفات",
  "price": 45000,
  "category": "electronics",
  "image": "https://via.placeholder.com/300?text=Phone",
  "stock": 10
}
```

**اضغط Send**

---

## منتجات تجريبية جاهزة:

### المنتج 1: هاتف
```json
{
  "name": "هاتف ذكي Samsung Galaxy",
  "description": "شاشة AMOLED 6.1 بوصة - معالج قوي - كاميرا 48MP",
  "price": 45000,
  "category": "electronics",
  "image": "https://via.placeholder.com/300?text=Samsung",
  "stock": 15
}
```

### المنتج 2: حاسوب محمول
```json
{
  "name": "حاسوب محمول HP",
  "description": "معالج Intel i7 - ذاكرة 16GB - شاشة 15.6 بوصة",
  "price": 90000,
  "category": "electronics",
  "image": "https://via.placeholder.com/300?text=Laptop",
  "stock": 8
}
```

### المنتج 3: سماعات
```json
{
  "name": "سماعات بلوتوث Sony",
  "description": "صوت عالي الجودة - بطارية 30 ساعة - تقليل الضوضاء",
  "price": 12000,
  "category": "electronics",
  "image": "https://via.placeholder.com/300?text=Headphones",
  "stock": 25
}
```

### المنتج 4: قميص
```json
{
  "name": "قميص بولو أسود",
  "description": "قميص كتان 100% - مريح وعملي",
  "price": 3500,
  "category": "clothing",
  "image": "https://via.placeholder.com/300?text=Shirt",
  "stock": 50
}
```

### المنتج 5: عطر
```json
{
  "name": "عطر ديور",
  "description": "عطر فرنسي الأصلي - رائحة فخمة",
  "price": 8000,
  "category": "home",
  "image": "https://via.placeholder.com/300?text=Perfume",
  "stock": 20
}
```

---

## ✅ التحقق من المنتجات:

### في Postman:
```
Method: GET
URL: http://localhost:5000/api/products

Headers:
- Content-Type: application/json
```

**يجب ترى جميع المنتجات التي أضفتها**

---

## 🔄 أو في الموقع مباشرة:

1. سجّل الدخول
2. اذهب إلى "المنتجات"
3. يجب تظهر جميع المنتجات التي أضفتها

---

## 💡 نصائح:

1. **لكل منتج صورة مختلفة:**
   استخدم https://via.placeholder.com/300?text=NAME

2. **الأسعار بالدينار الجزائري**

3. **الفئات المتاحة:**
   - electronics
   - clothing
   - food
   - home

4. **Stock الكم المتوفر من المنتج**

---

## 🚀 بعد إضافة المنتجات:

### اختبر العملية كاملة:
1. **عرض المنتجات** ✅
2. **البحث** (Search functionality)
3. **إضافة للسلة**
4. **عرض السلة**
5. **الدفع** (COD للاختبار)

---

## 📊 عرض جميع المنتجات في الموقع:

URL: http://localhost:3000/products

يجب تظهر:
- صورة المنتج
- الاسم
- السعر
- المخزون
- زر "إضافة للسلة"

---

## ✨ لتحسين الموقع:

استخدم صور حقيقية من:
- https://unsplash.com (صور مجانية)
- https://pexels.com (صور مجانية)
- https://pixabay.com (صور مجانية)

---

**الآن الموقع لديه محتوى حقيقي!** 🎉
