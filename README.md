# 📚 Online Book Store - MERN Stack

## Features
- User Registration & Login (JWT Authentication)
- Book Listing & Search
- Shopping Cart Management
- User Dashboard
- Dark/Light Mode
- Responsive UI (Bootstrap)

## Tech Stack
- **Frontend**: React, Bootstrap, Axios
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Authentication**: JWT

## Setup Instructions

### Backend Setup
```bash
cd backend
npm install
# Update .env with your MongoDB URI
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Database Setup
1. Install MongoDB locally or use MongoDB Atlas
2. Update `backend/.env` with your MongoDB connection string
3. Server will run on http://localhost:5000
4. Frontend will run on http://localhost:3000

## API Endpoints

### Auth
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login user

### Books
- GET `/api/books` - Get all books (with search)
- GET `/api/books/:id` - Get single book
- POST `/api/books` - Create book

### Cart
- GET `/api/cart` - Get user cart
- POST `/api/cart` - Add to cart
- DELETE `/api/cart/:bookId` - Remove from cart

## Default Port
- Backend: 5000
- Frontend: 3000
