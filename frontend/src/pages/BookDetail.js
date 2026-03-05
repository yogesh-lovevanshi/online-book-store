import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import LoadingSpinner from '../components/LoadingSpinner';

const BookDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/books/${id}`);
        setBook(data);
      } catch (error) {
        showError('Book Not Found', 'The requested book could not be found');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id, navigate, showError]);

  const addToCart = async () => {
    if (!user) {
      showError('Login Required', 'Please login to add items to cart');
      navigate('/login');
      return;
    }

    setAddingToCart(true);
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
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  if (!book) return null;

  const getStockStatus = () => {
    if (book.stock === 0) return { text: 'Out of Stock', color: 'text-red-500', bgColor: 'bg-red-100 dark:bg-red-900' };
    if (book.stock <= 5) return { text: `Only ${book.stock} left`, color: 'text-orange-500', bgColor: 'bg-orange-100 dark:bg-orange-900' };
    return { text: `${book.stock} available`, color: 'text-green-500', bgColor: 'bg-green-100 dark:bg-green-900' };
  };

  const stockStatus = getStockStatus();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Books
          </button>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Book Image */}
          <div className="space-y-4">
            <div className="relative group">
              <img
                src={book.image || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600'}
                alt={book.title}
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute top-4 right-4">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-lg font-bold shadow-lg">
                  ${book.price}
                </div>
              </div>
            </div>
          </div>

          {/* Book Details */}
          <div className="space-y-6">
            {/* Category Badge */}
            {book.category && (
              <div>
                <span className="inline-block bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 text-purple-800 dark:text-purple-200 px-4 py-2 rounded-full text-sm font-semibold">
                  {book.category}
                </span>
              </div>
            )}

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              {book.title}
            </h1>

            {/* Author */}
            <p className="text-xl text-gray-600 dark:text-gray-400 font-medium">
              by <span className="text-blue-600 dark:text-blue-400">{book.author}</span>
            </p>

            {/* Rating (placeholder) */}
            <div className="flex items-center space-x-2">
              <div className="flex text-yellow-400 text-lg">
                {'★'.repeat(5)}
              </div>
              <span className="text-gray-600 dark:text-gray-400">(4.5 out of 5)</span>
              <span className="text-gray-500 dark:text-gray-500">• 1,234 reviews</span>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-4">
              <span className="text-4xl font-bold text-green-600 dark:text-green-400">
                ${book.price}
              </span>
              <span className="text-lg text-gray-500 dark:text-gray-400 line-through">
                ${(book.price * 1.2).toFixed(2)}
              </span>
              <span className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 px-3 py-1 rounded-full text-sm font-semibold">
                Save 20%
              </span>
            </div>

            {/* Stock Status */}
            <div className={`inline-flex items-center px-4 py-2 rounded-full ${stockStatus.bgColor}`}>
              <div className={`w-2 h-2 rounded-full mr-2 ${stockStatus.color.replace('text-', 'bg-')}`}></div>
              <span className={`font-semibold ${stockStatus.color}`}>
                {stockStatus.text}
              </span>
            </div>

            {/* Description */}
            {book.description && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  About this book
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {book.description}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              {user && user.role !== 'admin' && book.stock > 0 && (
                <button
                  onClick={addToCart}
                  disabled={addingToCart}
                  className="flex-1 btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addingToCart ? (
                    <div className="flex items-center justify-center">
                      <LoadingSpinner size="sm" className="mr-2" />
                      Adding to Cart...
                    </div>
                  ) : (
                    <span className="flex items-center justify-center">
                      <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9" />
                      </svg>
                      Add to Cart
                    </span>
                  )}
                </button>
              )}
              
              <button className="flex-1 sm:flex-none px-8 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200">
                <span className="flex items-center justify-center">
                  <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  Add to Wishlist
                </span>
              </button>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="text-center">
                <div className="text-2xl mb-1">🚚</div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Free Shipping</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">On orders over $25</p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-1">↩️</div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Easy Returns</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
