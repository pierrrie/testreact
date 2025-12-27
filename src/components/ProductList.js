import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/api';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Загрузка...</div>;

  return (
    <div className="product-list">
      <h2>Список товаров</h2>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <Link to={`/product/${product.id}`}>
              {product.colors.length > 0 && (
                <img 
                  src={product.colors[0].images[0]} 
                  alt={product.name}
                  className="product-image"
                />
              )}
              <h3>{product.name}</h3>
              {product.colors.length > 0 && (
                <p>От {product.colors[0].price} ₽</p>
              )}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;