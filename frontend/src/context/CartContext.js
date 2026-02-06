import React, { createContext, useState, useCallback } from 'react';
import axios from 'axios';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('token');

  const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });

  const getCart = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const response = await api.get('/cart');
      setCart(response.data);
      return response.data;
    } catch (err) {
      console.error('خطأ في جلب السلة:', err);
    } finally {
      setLoading(false);
    }
  }, [token, api]);

  const addToCart = useCallback(async (productId, quantity = 1) => {
    if (!token) {
      alert('يرجى تسجيل الدخول أولاً');
      return;
    }
    try {
      const response = await api.post('/cart', { productId, quantity });
      setCart(response.data.cart);
      return response.data;
    } catch (err) {
      console.error('خطأ في إضافة للسلة:', err);
      throw err;
    }
  }, [token, api]);

  const removeFromCart = useCallback(async (productId) => {
    if (!token) return;
    try {
      const response = await api.delete(`/cart/${productId}`);
      setCart(response.data.cart);
      return response.data;
    } catch (err) {
      console.error('خطأ في حذف من السلة:', err);
      throw err;
    }
  }, [token, api]);

  const updateCartItem = useCallback(async (productId, quantity) => {
    if (!token) return;
    try {
      const response = await api.put(`/cart/${productId}`, { quantity });
      setCart(response.data.cart);
      return response.data;
    } catch (err) {
      console.error('خطأ في تحديث السلة:', err);
      throw err;
    }
  }, [token, api]);

  const clearCart = useCallback(async () => {
    if (!token) return;
    try {
      await api.delete('/cart');
      setCart(null);
    } catch (err) {
      console.error('خطأ في مسح السلة:', err);
      throw err;
    }
  }, [token, api]);

  const value = {
    cart,
    loading,
    getCart,
    addToCart,
    removeFromCart,
    updateCartItem,
    clearCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
