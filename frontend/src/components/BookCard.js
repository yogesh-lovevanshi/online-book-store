import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

const BookCard = ({ book }) => {
  const { user } = useContext(AuthContext);
  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const addToCart = async (e) => {
    e.stopPropagation();
    if (!user) {
      showError('Authentication Required', 'Please login to add items to cart');
      navigate('/login');
      return;
    }

    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:5000/api/cart',
        { bookId: book._id, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      showSuccess('Added to Cart', `${book.title} has been added to your cart`);
    } catch (error) {
      showError('Failed to Add', error.response?.data?.message || 'Could not add item to cart');
    } finally {
      setIsLoading(false);
    }
  };

  const getStockStatus = () => {
    if (book.stock === 0) return { text: 'Out of Stock', color: 'bg-red-500' };
    if (book.stock <= 5) return { text: `Only ${book.stock} left`, color: 'bg-orange-500' };
    return { text: 'In Stock', color: 'bg-green-500' };
  };

  const stockStatus = getStockStatus();

  return (
    <div 
      className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100 dark:border-gray-700 transform hover:-translate-y-2"
      onClick={() => navigate(`/book/${book._id}`)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img 
          src={book.image || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400'} 
          alt={book.title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
        
        {/* Price Badge */}
        <div className="absolute top-3 right-3">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            ${book.price}
          </div>
        </div>

        {/* Stock Status */}
        <div className="absolute top-3 left-3">
          <div className={`${stockStatus.color} text-white px-2 py-1 rounded-full text-xs font-semibold shadow-lg`}>
            {stockStatus.text}
          </div>
        </div>

        {/* Quick Actions */}
        {isHovered && (
          <div className="absolute bottom-3 left-3 right-3 flex space-x-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/book/${book._id}`);
              }}
              className="flex-1 bg-white/90 backdrop-blur-sm text-gray-800 py-2 px-3 rounded-lg font-medium hover:bg-white transition-all text-sm"
            >
              View Details
            </button>
            {user && user.role !== 'admin' && book.stock > 0 && (
              <button
                onClick={addToCart}
                disabled={isLoading}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : (
                  'Add to Cart'
                )}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        {book.category && (
          <div className="mb-2">
            <span className="inline-block bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-xs font-semibold">
              {book.category}
            </span>
          </div>
        )}

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {book.title}
        </h3>

        {/* Author */}
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 font-medium">
          by {book.author}
        </p>

        {/* Description */}
        {book.description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">
            {book.description}
          </p>
        )}

        {/* Rating (placeholder) */}
        <div className="flex items-center mb-4">
          <div className="flex text-yellow-400">
            {'★'.repeat(5)}
          </div>
          <span className="text-sm text-gray-500 ml-2">(4.5)</span>
        </div>

        {/* Action Button for Desktop */}
        {!isHovered && user && user.role !== 'admin' && book.stock > 0 && (
          <button
            onClick={addToCart}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Adding...
              </div>
            ) : (
              <span className="flex items-center justify-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9" />
                </svg>
                Add to Cart
              </span>
            )}
          </button>
        )}

        {/* Out of Stock Message */}
        {book.stock === 0 && (
          <div className="w-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 py-3 rounded-xl font-semibold text-center">
            Out of Stock
          </div>
        )}
      </div>

      {/* Wishlist Button (placeholder) */}
      <button 
        onClick={(e) => e.stopPropagation()}
        className="absolute top-3 right-12 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:text-red-500 hover:bg-white transition-all shadow-lg opacity-0 group-hover:opacity-100"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>
    </div>
  );
};

export default BookCard;
