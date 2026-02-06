import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import '../styles/navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🛍️ DDM Store
        </Link>
        
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">الرئيسية</Link>
          </li>
          <li className="nav-item">
            <Link to="/products" className="nav-link">المنتجات</Link>
          </li>
          <li className="nav-item">
            <Link to="/cart" className="nav-link">السلة🛒</Link>
          </li>
          
          {isAuthenticated ? (
            <>
              <li className="nav-item">
                <Link to="/orders" className="nav-link">طلباتي</Link>
              </li>
              <li className="nav-item">
                <Link to="/profile" className="nav-link">الملف الشخصي</Link>
              </li>
              <li className="nav-item">
                <button onClick={handleLogout} className="nav-link logout-btn">
                  تسجيل الخروج
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-link">تسجيل الدخول</Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className="nav-link register-link">إنشاء حساب</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
