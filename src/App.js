import React from 'react';
import { CartProvider } from './context/CartContext';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './App.css';

function App() {
  return (
    <CartProvider>
      <div style={styles.appContainer}>
        <div style={styles.contentContainer}>
          <header style={styles.header}>
            <h1 style={styles.title}>
              Shopping online
            </h1>
          </header>

          <div style={styles.gridContainer}>
            <div style={styles.productListContainer}>
              <ProductList />
            </div>
            <div style={styles.cartContainer}>
              <Cart />
            </div>
          </div>
        </div>
      </div>
    </CartProvider>
  );
}

export default App;
