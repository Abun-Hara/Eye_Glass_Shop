import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import AuthPage from './pages/AuthPage';
import MessageToast from './components/MessageToast';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'auto';
  });

  // Apply theme when component mounts or theme changes
  useEffect(() => {
    const root = document.documentElement;
    
    const applyTheme = (themeMode) => {
      if (themeMode === 'dark' || (themeMode === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        root.classList.add('dark-theme');
        root.classList.remove('light-theme');
      } else {
        root.classList.add('light-theme');
        root.classList.remove('dark-theme');
      }
    };

    applyTheme(theme);
    localStorage.setItem('theme', theme);

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e) => {
      if (theme === 'auto') {
        applyTheme('auto');
      }
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, [theme]);

  const handleThemeToggle = (newTheme) => {
    setTheme(newTheme);
  };

  const showMessage = (text, type = 'info') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    showMessage(`${product.name} added to cart!`, 'success');
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
    showMessage('Item removed from cart', 'warning');
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity === 0) {
      removeFromCart(productId);
      return;
    }
    setCart(cart.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'shop':
        return <ShopPage onProductSelect={setSelectedProduct} onNavigate={setCurrentPage} />;
      case 'product':
        return selectedProduct ? 
          <ProductDetail product={selectedProduct} onAddToCart={addToCart} onNavigate={setCurrentPage} /> 
          : <ShopPage onProductSelect={setSelectedProduct} onNavigate={setCurrentPage} />;
      case 'cart':
        return <CartPage 
          cart={cart} 
          onUpdateQuantity={updateQuantity} 
          onRemoveFromCart={removeFromCart}
          onNavigate={setCurrentPage}
        />;
      case 'auth':
        return <AuthPage onNavigate={setCurrentPage} showMessage={showMessage} />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="App">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        cartItemsCount={cart.reduce((total, item) => total + item.quantity, 0)}
        theme={theme}
        onThemeToggle={handleThemeToggle}
      />
      <main>
        {renderPage()}
      </main>
      <MessageToast message={message} />
    </div>
  );
}

export default App;