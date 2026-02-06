import React from 'react';
import '../styles/home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero">
        <h1>أهلاً بك في متجر DDM 🛍️</h1>
        <p>متجرك الإلكتروني الموثوق - شراء آمن وسهل</p>
        <a href="/products" className="cta-button">ابدأ التسوق الآن</a>
      </div>

      <div className="features">
        <div className="feature">
          <h3>🚚 شحن سريع</h3>
          <p>نوصل منتجاتك بسرعة وأمان</p>
        </div>
        <div className="feature">
          <h3>💳 طرق دفع آمنة</h3>
          <p>بطاقة بنك / بريدي / الدفع عند الاستلام</p>
        </div>
        <div className="feature">
          <h3>🔒 حماية مشتري</h3>
          <p>ضمان رضاك أو استرجاع النقود</p>
        </div>
        <div className="feature">
          <h3>💬 دعم فني</h3>
          <p>نحن هنا لمساعدتك في أي وقت</p>
        </div>
      </div>

      <div className="about-section">
        <h2>عن متجر DDM</h2>
        <p>
          متجر DDM هو منصة تجارة إلكترونية جزائرية آمنة وموثوقة.
          نقدم لك مجموعة واسعة من المنتجات مع ضمان الجودة والأسعار المنافسة.
        </p>
      </div>
    </div>
  );
};

export default Home;
