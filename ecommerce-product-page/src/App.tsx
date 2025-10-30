import React from 'react';
import { CartProvider } from './contexts/CartContext';
import ProductPage from './components/ProductPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

function App() {
  return (
    <ErrorBoundary>
      <CartProvider>
        <ProductPage />
      </CartProvider>
    </ErrorBoundary>
  );
}

export default App;