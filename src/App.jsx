import React, { useState } from 'react';
import Home from './components/Home';
import Cart from './components/Cart';
import { PRODUCTS } from './data/products';

function App() {
  const [view, setView] = useState('home'); 
  const [cart, setCart] = useState([]);

  // ⚠️ THE BUG IS HIDDEN INSIDE THIS FUNCTION
  const addToCart = (product) => {
    // Learners need to figure out why direct mutations fail in React
    cart.push(product); 
    setCart(cart); 
    alert(`${product.name} added to cart!`);
  };

  const removeFromCart = (productId) => {
    const updatedCart = cart.filter(item => item.id !== productId);
    setCart(updatedCart);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600 tracking-tight cursor-pointer" onClick={() => setView('home')}>
            DebugShop
          </h1>
          <div className="flex gap-4">
            <button 
              onClick={() => setView('home')} 
              className={`px-4 py-2 rounded-md font-medium transition-colors ${view === 'home' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              Home
            </button>
            <button 
              onClick={() => setView('cart')} 
              className={`px-4 py-2 rounded-md font-medium transition-colors relative ${view === 'cart' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              Cart
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {view === 'home' ? (
          <Home products={PRODUCTS} onAddToCart={addToCart} />
        ) : (
          <Cart cartItems={cart} onRemoveFromCart={removeFromCart} />
        )}
      </main>
    </div>
  );
}

export default App;