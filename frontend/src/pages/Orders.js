import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import '../styles/orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchOrders();
  }, [token]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data);
    } catch (error) {
      console.error('خطأ في جلب الطلبات:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="orders-container"><p>جاري التحميل...</p></div>;

  if (orders.length === 0) {
    return (
      <div className="orders-container">
        <h2>طلباتي</h2>
        <p>لم تقم بأي طلبات بعد</p>
        <a href="/products" className="continue-shopping">ابدأ التسوق</a>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <h2>طلباتي</h2>
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order._id} className="order-card">
            <div className="order-header">
              <h4>رقم الطلب: {order.orderNumber}</h4>
              <span className={`status ${order.orderStatus}`}>
                {order.orderStatus}
              </span>
            </div>
            <div className="order-details">
              <p><strong>المبلغ:</strong> {order.totalAmount} د.ج</p>
              <p><strong>طريقة الدفع:</strong> {order.paymentMethod}</p>
              <p><strong>حالة الدفع:</strong> {order.paymentStatus}</p>
              <p><strong>التاريخ:</strong> {new Date(order.createdAt).toLocaleDateString('ar-SA')}</p>
            </div>
            <div className="order-items">
              <h5>المنتجات:</h5>
              {order.items?.map((item, index) => (
                <p key={index}>
                  {item.product?.name} x {item.quantity}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
