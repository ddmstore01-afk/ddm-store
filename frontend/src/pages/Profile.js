import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import '../styles/profile.css';

const Profile = () => {
  const { user, token } = useContext(AuthContext);
  const [profileData, setProfileData] = useState({
    name: '',
    phone: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: ''
    }
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    if (user) {
      setProfileData({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || {}
      });
    }
  }, [user, token]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('address.')) {
      const addressField = name.split('.')[1];
      setProfileData({
        ...profileData,
        address: {
          ...profileData.address,
          [addressField]: value
        }
      });
    } else {
      setProfileData({
        ...profileData,
        [name]: value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.put(
        'http://localhost:5000/api/auth/profile',
        profileData,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      alert('✅ تم تحديث الملف الشخصي بنجاح');
    } catch (error) {
      alert('❌ خطأ في تحديث الملف الشخصي');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-container">
      <h2>الملف الشخصي</h2>
      <form onSubmit={handleSubmit} className="profile-form">
        <div className="form-group">
          <label>الاسم الكامل</label>
          <input
            type="text"
            name="name"
            value={profileData.name}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label>رقم الهاتف</label>
          <input
            type="tel"
            name="phone"
            value={profileData.phone}
            onChange={handleInputChange}
          />
        </div>

        <h3>عنوان التسليم</h3>

        <div className="form-group">
          <label>الشارع</label>
          <input
            type="text"
            name="address.street"
            value={profileData.address?.street || ''}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label>المدينة</label>
          <input
            type="text"
            name="address.city"
            value={profileData.address?.city || ''}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label>الولاية</label>
          <input
            type="text"
            name="address.state"
            value={profileData.address?.state || ''}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label>الرمز البريدي</label>
          <input
            type="text"
            name="address.zipCode"
            value={profileData.address?.zipCode || ''}
            onChange={handleInputChange}
          />
        </div>

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'جاري الحفظ...' : 'حفظ التغييرات'}
        </button>
      </form>
    </div>
  );
};

export default Profile;
