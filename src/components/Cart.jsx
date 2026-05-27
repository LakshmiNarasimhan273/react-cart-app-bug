import React from 'react';

function Cart({ cartItems, onRemoveFromCart }) {
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
        <p className="text-xl text-gray-500 font-medium">Your cart is empty.</p>
        <p className="text-gray-400 mt-1">Go back to the homepage to add some items!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Your Shopping Cart</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item, index) => (
            <div key={`${item.id}-${index}`} className="flex items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 gap-4">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
              <div className="flex-1">
                <span className="text-xs text-indigo-600 font-semibold tracking-wider uppercase">{item.category}</span>
                <h3 className="text-base font-bold text-gray-900">{item.name}</h3>
                <p className="text-lg font-extrabold text-gray-900 mt-0.5">${item.price}</p>
              </div>
              <button 
                onClick={() => onRemoveFromCart(item.id)}
                className="text-sm font-medium text-red-500 hover:text-red-700 hover:bg-red-50 bg-gray-50 p-2 rounded-lg transition-colors"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h3>
          <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
            <span className="text-gray-600">Total Items:</span>
            <span className="font-bold text-gray-900">{cartItems.length}</span>
          </div>
          <div className="flex justify-between items-center text-xl font-black text-gray-900 mb-6">
            <span>Total:</span>
            <span>${totalPrice}</span>
          </div>
          <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md shadow-green-100">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;    