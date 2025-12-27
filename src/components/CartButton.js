import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartButton() {
  const { cartItems } = useCart();
  const itemCount = cartItems.length;

  return (
    <Link to="/cart" className="cart-button">
      Корзина {itemCount > 0 && `(${itemCount})`}
    </Link>
  );
}

export default CartButton;