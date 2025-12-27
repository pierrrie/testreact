import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import { CartProvider } from './context/CartContext';
import './styles/index.css';

const rootView = document.getElementById('root');

if (rootView) {
  ReactDOM.render(
    <React.StrictMode>
      <CartProvider>
        <App />
      </CartProvider>
    </React.StrictMode>,
    rootView
  );
}