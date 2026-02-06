import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import '../styles/products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchProducts();
  }, [search, category]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category) params.append('category', category);
      
      const response = await axios.get(`http://localhost:5000/api/products?${params}`);
      setProducts(response.data);
    } catch (error) {
      console.error('خطأ في جلب المنتجات:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      await addToCart(productId, 1);
      alert('✅ تمت إضافة المنتج للسلة');
    } catch (error) {
      alert('❌ خطأ في إضافة المنتج');
    }
  };

  return (
    <div className="products-container">
      <h2>متجرنا</h2>
      
      <div className="filters">
        <input
          type="text"
          placeholder="ابحث عن منتج..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="category-select">
          <option value="">جميع الفئات</option>
          <option value="electronics">إلكترونيات</option>
          <option value="clothing">ملابس</option>
          <option value="food">طعام</option>
          <option value="home">منزل</option>
        </select>
      </div>

      {loading ? (
        <p>جاري التحميل...</p>
      ) : products.length === 0 ? (
        <p>لم يتم العثور على منتجات</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <div key={product._id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p className="description">{product.description}</p>
              <p className="price">{product.price} د.ج</p>
              <p className="stock">المخزون: {product.stock}</p>
              <button 
                onClick={() => handleAddToCart(product._id)}
                className="add-to-cart-btn"
              >
                إضافة للسلة 🛒
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
