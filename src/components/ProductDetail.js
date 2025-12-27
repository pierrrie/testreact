import React, { useState, useEffect } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { getProduct, getSizes, getProductColor } from '../services/api';
import { useCart } from '../context/CartContext';

function ProductDetail() {
  const { productId } = useParams();
  const history = useHistory();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [sizes, setSizes] = useState([]);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
    loadSizes();
  }, [productId]);

  useEffect(() => {
    if (product && product.colors.length > 0) {
      setSelectedColor(product.colors[0]);
    }
  }, [product]);

  const loadProduct = async () => {
    try {
      const data = await getProduct(productId);
      setProduct(data);
    } catch (error) {
      console.error('Error loading product:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadSizes = async () => {
    try {
      const data = await getSizes();
      setSizes(data);
    } catch (error) {
      console.error('Error loading sizes:', error);
    }
  };

  const handleColorSelect = (color) => {
    setSelectedColor(color);
    setSelectedSize(null);
    setCurrentImageIndex(0);
  };

  const handleSizeSelect = (sizeId) => {
    setSelectedSize(sizeId);
  };

  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize) {
      alert('Пожалуйста, выберите цвет и размер');
      return;
    }
    
    addToCart(product.id, selectedColor.id, selectedSize);
    history.push('/cart');
  };

  const nextImage = () => {
    if (selectedColor) {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === selectedColor.images.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedColor) {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === 0 ? selectedColor.images.length - 1 : prevIndex - 1
      );
    }
  };

  if (loading) return <div>Загрузка...</div>;
  if (!product) return <div>Товар не найден</div>;

  const availableSizes = selectedColor ? selectedColor.sizes : [];

  return (
    <div className="product-detail">
      <button onClick={() => history.goBack()} className="back-button">
        Назад
      </button>
      
      <div className="product-content">
        <div className="product-images">
          {selectedColor && selectedColor.images.length > 0 && (
            <>
              <img 
                src={selectedColor.images[currentImageIndex]} 
                alt={selectedColor.name}
                className="main-image"
              />
              <div className="image-controls">
                <button onClick={prevImage}>←</button>
                <span>{currentImageIndex + 1} / {selectedColor.images.length}</span>
                <button onClick={nextImage}>→</button>
              </div>
            </>
          )}
        </div>
        
        <div className="product-info">
          <h2>{product.name}</h2>
          
          {selectedColor && (
            <>
              <div className="color-selection">
                <h4>Цвет:</h4>
                <div className="color-options">
                  {product.colors.map(color => (
                    <button
                      key={color.id}
                      className={`color-option ${selectedColor.id === color.id ? 'selected' : ''}`}
                      onClick={() => handleColorSelect(color)}
                    >
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="price-section">
                <h3>Цена: {selectedColor.price} ₽</h3>
                <p>{selectedColor.description}</p>
              </div>
            </>
          )}
          
          <div className="size-selection">
            <h4>Размер:</h4>
            <div className="size-options">
              {sizes.map(size => {
                const isAvailable = availableSizes.includes(size.id);
                const isSelected = selectedSize === size.id;
                
                return (
                  <button
                    key={size.id}
                    className={`size-option ${isSelected ? 'selected' : ''} ${!isAvailable ? 'disabled' : ''}`}
                    onClick={() => isAvailable && handleSizeSelect(size.id)}
                    disabled={!isAvailable}
                  >
                    {size.label}
                  </button>
                );
              })}
            </div>
          </div>
          
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={!selectedColor || !selectedSize}
          >
            Добавить в корзину
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;