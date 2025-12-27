import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProduct, getSize, getProductColor } from '../services/api';

function Cart() {
  const { cartItems, removeFromCart } = useCart();
  const [cartDetails, setCartDetails] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCartDetails();
  }, [cartItems]);

  const loadCartDetails = async () => {
    const details = [];
    
    for (const item of cartItems) {
      try {
        const product = await getProduct(item.productId);
        const color = await getProductColor(item.productId, item.colorId);
        const size = await getSize(item.sizeId);
        
        details.push({
          key: item.key,
          product,
          color,
          size,
          price: color.price
        });
      } catch (error) {
        console.error('Error loading item details:', error);
      }
    }
    
    setCartDetails(details);
    setLoading(false);
  };

  const handleRemove = (itemKey) => {
    removeFromCart(itemKey);
  };

  if (loading) return <div>Загрузка...</div>;

  return (
    <div className="cart">
      <h2>Корзина</h2>
      <Link to="/" className="back-link">Назад к покупкам</Link>
      
      {cartDetails.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <div className="cart-items">
          {cartDetails.map(item => (
            <div key={item.key} className="cart-item">
              <div className="cart-item-image">
                {item.color.images.length > 0 && (
                  <img src={item.color.images[0]} alt={item.product.name} />
                )}
              </div>
              
              <div className="cart-item-info">
                <h3>{item.product.name}</h3>
                <p>Цвет: {item.color.name}</p>
                <p>Размер: {item.size.label}</p>
                <p>Цена: {item.price} ₽</p>
              </div>
              
              <button 
                onClick={() => handleRemove(item.key)}
                className="remove-btn"
              >
                Удалить
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;