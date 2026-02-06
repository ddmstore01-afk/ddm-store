import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import '../styles/cart.css';

const Cart = () => {
  const { cart, getCart, removeFromCart, updateCartItem, clearCart } = useContext(CartContext);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (token) {
      getCart();
    }
  }, [token]);

  if (!token) {
    return (
      <div className="cart-container">
        <p>يرجى <a href="/login">تسجيل الدخول</a> لعرض السلة</p>
      </div>
    );
  }

  if (!cart || cart.items?.length === 0) {
    return (
      <div className="cart-container">
        <h2>سلتك فارغة 😢</h2>
        <a href="/products" className="continue-shopping">العودة للتسوق</a>
      </div>
    );
  }

  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId);
    } catch (error) {
      alert('خطأ في حذف المنتج');
    }
  };

  const handleUpdateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    try {
      await updateCartItem(productId, quantity);
    } catch (error) {
      alert('خطأ في تحديث الكمية');
    }
  };

  const handleCheckout = async () => {
    // Will be implemented with payment integration
    alert('سيتم تحويلك لصفحة الدفع قريباً');
  };

  return (
    <div className="cart-container">
      <h2>سلة التسوق</h2>
      
      <div className="cart-items">
        {cart.items?.map((item) => (
          <div key={item.product?._id} className="cart-item">
            <img src={item.product?.image} alt={item.product?.name} />
            <div className="item-details">
              <h4>{item.product?.name}</h4>
              <p className="price">{item.price} د.ج</p>
            </div>
            <div className="item-quantity">
              <button onClick={() => handleUpdateQuantity(item.product?._id, item.quantity - 1)}>
                -
              </button>
              <input 
                type="number" 
                value={item.quantity} 
                onChange={(e) => handleUpdateQuantity(item.product?._id, parseInt(e.target.value))}
              />
              <button onClick={() => handleUpdateQuantity(item.product?._id, item.quantity + 1)}>
                +
              </button>
            </div>
            <p className="item-total">{item.price * item.quantity} د.ج</p>
            <button 
              onClick={() => handleRemove(item.product?._id)}
              className="remove-btn"
            >
              حذف ❌
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>ملخص الطلب</h3>
        <p>المجموع: <strong>{cart.totalPrice} د.ج</strong></p>
        <button onClick={handleCheckout} className="checkout-btn">
          متابعة الدفع 💳
        </button>
        <button onClick={clearCart} className="clear-cart-btn">
          مسح السلة
        </button>
      </div>
    </div>
  );
};

export default Cart;
