const express = require('express');
const session = require('express-session');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
    secret: 'session-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
}));

// In-memory data storage (in production, use a database)
let users = [];
let books = [
    {
        id: 1,
        isbn: "978-0-7475-3269-9",
        title: "Harry Potter and the Philosopher's Stone",
        author: "J.K. Rowling",
        year: 1997,
        genre: "Fantasy"
    },
    {
        id: 2,
        isbn: "978-0-7475-3849-3",
        title: "Harry Potter and the Chamber of Secrets",
        author: "J.K. Rowling",
        year: 1998,
        genre: "Fantasy"
    },
    {
        id: 3,
        isbn: "978-0-7475-4624-5",
        title: "Harry Potter and the Prisoner of Azkaban",
        author: "J.K. Rowling",
        year: 1999,
        genre: "Fantasy"
    },
    {
        id: 4,
        isbn: "978-0-7475-5100-3",
        title: "Harry Potter and the Goblet of Fire",
        author: "J.K. Rowling",
        year: 2000,
        genre: "Fantasy"
    },
    {
        id: 5,
        isbn: "978-0-7475-8108-6",
        title: "Harry Potter and the Order of the Phoenix",
        author: "J.K. Rowling",
        year: 2003,
        genre: "Fantasy"
    },
    {
        id: 6,
        isbn: "978-0-7475-8109-3",
        title: "Harry Potter and the Half-Blood Prince",
        author: "J.K. Rowling",
        year: 2005,
        genre: "Fantasy"
    },
    {
        id: 7,
        isbn: "978-0-7475-8107-9",
        title: "Harry Potter and the Deathly Hallows",
        author: "J.K. Rowling",
        year: 2007,
        genre: "Fantasy"
    },
    {
        id: 8,
        isbn: "978-0-141-03254-5",
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        year: 1937,
        genre: "Fantasy"
    },
    {
        id: 9,
        isbn: "978-0-261-10295-3",
        title: "The Lord of the Rings",
        author: "J.R.R. Tolkien",
        year: 1954,
        genre: "Fantasy"
    },
    {
        id: 10,
        isbn: "978-0-06-112008-4",
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        year: 1960,
        genre: "Fiction"
    }
];

let reviews = [];

// Authentication middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid token' });
        }
        req.user = user;
        next();
    });
};

// Task 1: Get all books (General users)
app.get('/api/books', async (req, res) => {
    try {
        // Using async/await as required
        const allBooks = await getAllBooksAsync();
        res.json({
            success: true,
            message: 'Books retrieved successfully',
            data: allBooks
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving books',
            error: error.message
        });
    }
});

// Task 2: Get books by ISBN (General users)
app.get('/api/books/isbn/:isbn', async (req, res) => {
    try {
        const { isbn } = req.params;
        const book = await searchByISBNPromise(isbn);
        
        if (book) {
            res.json({
                success: true,
                message: 'Book found',
                data: book
            });
        } else {
            res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error searching for book',
            error: error.message
        });
    }
});

// Task 3: Get books by Author (General users)
app.get('/api/books/author/:author', async (req, res) => {
    try {
        const { author } = req.params;
        const authorBooks = await searchByAuthorAsync(author);
        
        res.json({
            success: true,
            message: 'Books by author retrieved successfully',
            data: authorBooks
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error searching for books by author',
            error: error.message
        });
    }
});

// Task 4: Get books by Title (General users)
app.get('/api/books/title/:title', async (req, res) => {
    try {
        const { title } = req.params;
        const titleBooks = await searchByTitleAsync(title);
        
        res.json({
            success: true,
            message: 'Books by title retrieved successfully',
            data: titleBooks
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error searching for books by title',
            error: error.message
        });
    }
});

// Task 5: Get book reviews (General users)
app.get('/api/books/:bookId/reviews', (req, res) => {
    const { bookId } = req.params;
    const bookReviews = reviews.filter(review => review.bookId == bookId);
    
    res.json({
        success: true,
        message: 'Book reviews retrieved successfully',
        data: bookReviews
    });
});

// Task 6: Register new user
app.post('/api/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Username, email, and password are required'
            });
        }
        
        // Check if user already exists
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User already exists'
            });
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create new user
        const newUser = {
            id: uuidv4(),
            username,
            email,
            password: hashedPassword,
            createdAt: new Date()
        };
        
        users.push(newUser);
        
        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: {
                id: newUser.id,
                username: newUser.username,
                email: newUser.email
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error registering user',
            error: error.message
        });
    }
});

// Task 7: Login user
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }
        
        // Find user
        const user = users.find(u => u.email === email);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }
        
        // Check password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }
        
        // Create JWT token
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: '24h' }
        );
        
        // Set session
        req.session.userId = user.id;
        
        res.json({
            success: true,
            message: 'Login successful',
            data: {
                token,
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email
                }
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error during login',
            error: error.message
        });
    }
});

// Task 8: Add/Modify book review (Registered users only)
app.post('/api/books/:bookId/reviews', authenticateToken, async (req, res) => {
    try {
        const { bookId } = req.params;
        const { rating, comment } = req.body;
        const userId = req.user.userId;
        
        if (!rating || !comment) {
            return res.status(400).json({
                success: false,
                message: 'Rating and comment are required'
            });
        }
        
        if (rating < 1 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: 'Rating must be between 1 and 5'
            });
        }
        
        // Check if book exists
        const book = books.find(b => b.id == bookId);
        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }
        
        // Check if user already reviewed this book
        const existingReviewIndex = reviews.findIndex(
            review => review.bookId == bookId && review.userId === userId
        );
        
        if (existingReviewIndex !== -1) {
            // Update existing review
            reviews[existingReviewIndex] = {
                ...reviews[existingReviewIndex],
                rating,
                comment,
                updatedAt: new Date()
            };
            
            res.json({
                success: true,
                message: 'Review updated successfully',
                data: reviews[existingReviewIndex]
            });
        } else {
            // Create new review
            const newReview = {
                id: uuidv4(),
                bookId: parseInt(bookId),
                userId,
                rating,
                comment,
                createdAt: new Date(),
                updatedAt: new Date()
            };
            
            reviews.push(newReview);
            
            res.status(201).json({
                success: true,
                message: 'Review added successfully',
                data: newReview
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error adding/updating review',
            error: error.message
        });
    }
});

// Task 9: Delete book review (Registered users only - their own reviews)
app.delete('/api/books/:bookId/reviews/:reviewId', authenticateToken, async (req, res) => {
    try {
        const { bookId, reviewId } = req.params;
        const userId = req.user.userId;
        
        const reviewIndex = reviews.findIndex(
            review => review.id === reviewId && 
                     review.bookId == bookId && 
                     review.userId === userId
        );
        
        if (reviewIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Review not found or you do not have permission to delete it'
            });
        }
        
        const deletedReview = reviews.splice(reviewIndex, 1)[0];
        
        res.json({
            success: true,
            message: 'Review deleted successfully',
            data: deletedReview
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting review',
            error: error.message
        });
    }
});

// Task 10: Get all books using async callback function
async function getAllBooksAsync() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(books);
        }, 100);
    });
}

// Task 11: Search by ISBN using Promises
function searchByISBNPromise(isbn) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const book = books.find(b => b.isbn === isbn);
            resolve(book);
        }, 100);
    });
}

// Task 12: Search by Author using async/await
async function searchByAuthorAsync(author) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const authorBooks = books.filter(book => 
                book.author.toLowerCase().includes(author.toLowerCase())
            );
            resolve(authorBooks);
        }, 100);
    });
}

// Task 13: Search by Title using async/await
async function searchByTitleAsync(title) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const titleBooks = books.filter(book => 
                book.title.toLowerCase().includes(title.toLowerCase())
            );
            resolve(titleBooks);
        }, 100);
    });
}

// Logout endpoint
app.post('/api/logout', (req, res) => {
    req.session.destroy();
    res.json({
        success: true,
        message: 'Logged out successfully'
    });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Book Review Application server is running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
    console.log(`API Documentation:`);
    console.log(`- GET /api/books - Get all books`);
    console.log(`- GET /api/books/isbn/:isbn - Get book by ISBN`);
    console.log(`- GET /api/books/author/:author - Get books by author`);
    console.log(`- GET /api/books/title/:title - Get books by title`);
    console.log(`- GET /api/books/:bookId/reviews - Get book reviews`);
    console.log(`- POST /api/register - Register new user`);
    console.log(`- POST /api/login - Login user`);
    console.log(`- POST /api/books/:bookId/reviews - Add/modify review (authenticated)`);
    console.log(`- DELETE /api/books/:bookId/reviews/:reviewId - Delete review (authenticated)`);
    console.log(`- POST /api/logout - Logout user`);
});

module.exports = app;
