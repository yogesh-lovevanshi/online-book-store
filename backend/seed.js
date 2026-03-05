require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('./models/Book');
const User = require('./models/User');

const books = [
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 12.99, description: 'A classic American novel set in the Jazz Age', image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300', category: 'Fiction', stock: 25 },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 14.99, description: 'A gripping tale of racial injustice and childhood innocence', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300', category: 'Fiction', stock: 30 },
  { title: '1984', author: 'George Orwell', price: 13.99, description: 'A dystopian social science fiction novel', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300', category: 'Science Fiction', stock: 20 },
  { title: 'Pride and Prejudice', author: 'Jane Austen', price: 11.99, description: 'A romantic novel of manners', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300', category: 'Romance', stock: 15 },
  { title: 'The Catcher in the Rye', author: 'J.D. Salinger', price: 10.99, description: 'A story about teenage rebellion and angst', image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300', category: 'Fiction', stock: 18 },
  { title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', price: 15.99, description: 'The magical beginning of Harry Potter\'s journey', image: 'https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=300', category: 'Fantasy', stock: 40 },
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', price: 14.99, description: 'A fantasy adventure in Middle-earth', image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=300', category: 'Fantasy', stock: 22 },
  { title: 'The Da Vinci Code', author: 'Dan Brown', price: 16.99, description: 'A mystery thriller involving secret societies', image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=300', category: 'Mystery', stock: 28 },
  { title: 'Sapiens', author: 'Yuval Noah Harari', price: 18.99, description: 'A brief history of humankind', image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300', category: 'Non-Fiction', stock: 35 },
  { title: 'Educated', author: 'Tara Westover', price: 17.99, description: 'A memoir about education and self-invention', image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=300', category: 'Biography', stock: 12 },
  { title: 'Atomic Habits', author: 'James Clear', price: 19.99, description: 'An easy and proven way to build good habits', image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300', category: 'Self-Help', stock: 50 },
  { title: 'The Alchemist', author: 'Paulo Coelho', price: 13.99, description: 'A philosophical story about following your dreams', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300', category: 'Fiction', stock: 33 }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Book.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    await Book.insertMany(books);
    console.log('Books added');

    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@bookstore.com',
      password: 'admin123',
      role: 'admin'
    });
    await adminUser.save();

    const regularUser = new User({
      name: 'John Doe',
      email: 'user@bookstore.com',
      password: 'user123',
      role: 'user'
    });
    await regularUser.save();

    console.log('Users created:');
    console.log('Admin - Email: admin@bookstore.com, Password: admin123');
    console.log('User - Email: user@bookstore.com, Password: user123');

    mongoose.connection.close();
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
