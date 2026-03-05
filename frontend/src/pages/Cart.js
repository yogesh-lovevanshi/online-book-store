import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner';
import { useNotification } from '../context/NotificationContext';

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.get('http://localhost:5000/api/cart', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCart(data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (bookId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/cart/${bookId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      showSuccess('Item Removed', 'Item has been removed from your cart');
      fetchCart();
    } catch (error) {
      showError('Failed to Remove', 'Could not remove item from cart');
    }
  };

  const total = cart.reduce((sum, item) => sum + (item.book?.price || 0) * item.quantity, 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900 flex items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            🛒 Shopping Cart
          </h1>
          
          {cart.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-12 text-center border border-gray-100 dark:border-gray-700">
              <div className="text-6xl mb-4">🛍️</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Your cart is empty
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Start shopping to add items to your cart
              </p>
              <button
                onClick={() => navigate('/')}
                className="btn-primary"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Cart Items */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                      <tr>
                        <th className="p-4 text-left font-semibold">Book</th>
                        <th className="p-4 text-left font-semibold">Price</th>
                        <th className="p-4 text-left font-semibold">Quantity</th>
                        <th className="p-4 text-left font-semibold">Subtotal</th>
                        <th className="p-4 text-left font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cart.map(item => (
                        <tr key={item.book?._id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center space-x-3">
                              <img
                                src={item.book?.image || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=100'}
                                alt={item.book?.title}
                                className="w-12 h-16 object-cover rounded-lg"
                              />
                              <div>
                                <p className="font-semibold text-gray-900 dark:text-white">
                                  {item.book?.title}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  by {item.book?.author}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-gray-900 dark:text-white font-medium">
                            ${item.book?.price}
                          </td>
                          <td className="p-4 text-gray-900 dark:text-white font-medium">
                            {item.quantity}
                          </td>
                          <td className="p-4 font-bold text-green-600 dark:text-green-400">
                            ${(item.book?.price * item.quantity).toFixed(2)}
                          </td>
                          <td className="p-4">
                            <button
                              onClick={() => removeFromCart(item.book._id)}
                              className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg hover:from-red-600 hover:to-red-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Cart Summary */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-100 dark:border-gray-700">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-4 sm:space-y-0">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                      Total: <span className="text-green-600 dark:text-green-400">${total.toFixed(2)}</span>
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                      {cart.length} item{cart.length !== 1 ? 's' : ''} in your cart
                    </p>
                  </div>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => navigate('/')}
                      className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
                    >
                      Continue Shopping
                    </button>
                    <button
                      onClick={() => navigate('/checkout')}
                      className="btn-primary text-lg"
                    >
                      Proceed to Checkout →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
