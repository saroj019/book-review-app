# Online Book Review Application

A comprehensive Node.js and Express.js server-side application for managing book ratings and reviews. This application provides RESTful API endpoints for book management, user authentication, and review operations.

## Features

### General Users (Unauthenticated)
- ✅ Retrieve a list of all books available in the bookshop
- ✅ Search for specific books by ISBN code
- ✅ Search for books by author names
- ✅ Search for books by titles
- ✅ Retrieve reviews/comments for specified books

### Registered Users (Authenticated)
- ✅ Register as a new user
- ✅ Login to the application
- ✅ Add new reviews for books
- ✅ Modify their own book reviews
- ✅ Delete their own book reviews
- ✅ Multiple users can access simultaneously

## Technology Stack

- **Backend**: Node.js, Express.js
- **Authentication**: JWT (JSON Web Tokens) + Session Management
- **Password Hashing**: bcryptjs
- **Async Operations**: Promises, Async/Await, Callbacks
- **HTTP Client**: Axios
- **CORS**: Cross-Origin Resource Sharing enabled

## Project Structure

```
book-review-app/
├── server.js          # Main server file with all endpoints
├── package.json       # Dependencies and scripts
└── README.md         # This file
```

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)
- Postman (for API testing)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd book-review-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

4. **Verify the server is running**
   - Server will start on `http://localhost:3000`
   - Health check: `GET http://localhost:3000/api/health`

## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication
For protected endpoints, include the JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

### Endpoints

#### 1. Get All Books
- **URL**: `GET /books`
- **Description**: Retrieve all books available in the shop
- **Authentication**: Not required
- **Response**: List of all books

#### 2. Get Book by ISBN
- **URL**: `GET /books/isbn/:isbn`
- **Description**: Search for a specific book by ISBN
- **Authentication**: Not required
- **Parameters**: `isbn` (path parameter)
- **Example**: `GET /books/isbn/978-0-7475-3269-9`

#### 3. Get Books by Author
- **URL**: `GET /books/author/:author`
- **Description**: Search for books by author name
- **Authentication**: Not required
- **Parameters**: `author` (path parameter)
- **Example**: `GET /books/author/J.K. Rowling`

#### 4. Get Books by Title
- **URL**: `GET /books/title/:title`
- **Description**: Search for books by title
- **Authentication**: Not required
- **Parameters**: `title` (path parameter)
- **Example**: `GET /books/title/Harry Potter`

#### 5. Get Book Reviews
- **URL**: `GET /books/:bookId/reviews`
- **Description**: Retrieve all reviews for a specific book
- **Authentication**: Not required
- **Parameters**: `bookId` (path parameter)
- **Example**: `GET /books/1/reviews`

#### 6. Register New User
- **URL**: `POST /register`
- **Description**: Create a new user account
- **Authentication**: Not required
- **Body**:
  ```json
  {
    "username": "john_doe",
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```

#### 7. Login User
- **URL**: `POST /login`
- **Description**: Authenticate user and receive JWT token
- **Authentication**: Not required
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```
- **Response**: JWT token for authenticated requests

#### 8. Add/Modify Book Review
- **URL**: `POST /books/:bookId/reviews`
- **Description**: Add a new review or modify existing review for a book
- **Authentication**: Required (JWT token)
- **Parameters**: `bookId` (path parameter)
- **Body**:
  ```json
  {
    "rating": 5,
    "comment": "Excellent book! Highly recommended."
  }
  ```

#### 9. Delete Book Review
- **URL**: `DELETE /books/:bookId/reviews/:reviewId`
- **Description**: Delete a specific review (only own reviews)
- **Authentication**: Required (JWT token)
- **Parameters**: `bookId` and `reviewId` (path parameters)

#### 10. Logout User
- **URL**: `POST /logout`
- **Description**: Logout user and destroy session
- **Authentication**: Not required

#### 11. Health Check
- **URL**: `GET /health`
- **Description**: Check if server is running
- **Authentication**: Not required

## Testing with Postman

### Setup Postman Collection

1. **Import the following requests into Postman:**

#### General User Endpoints (No Authentication)
```
GET http://localhost:3000/api/health
GET http://localhost:3000/api/books
GET http://localhost:3000/api/books/isbn/978-0-7475-3269-9
GET http://localhost:3000/api/books/author/J.K. Rowling
GET http://localhost:3000/api/books/title/Harry Potter
GET http://localhost:3000/api/books/1/reviews
```

#### User Registration and Authentication
```
POST http://localhost:3000/api/register
Content-Type: application/json
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}

POST http://localhost:3000/api/login
Content-Type: application/json
{
  "email": "test@example.com",
  "password": "password123"
}
```

#### Authenticated Endpoints (Require JWT Token)
```
POST http://localhost:3000/api/books/1/reviews
Authorization: Bearer <your-jwt-token>
Content-Type: application/json
{
  "rating": 5,
  "comment": "Amazing book!"
}

DELETE http://localhost:3000/api/books/1/reviews/<review-id>
Authorization: Bearer <your-jwt-token>
```

### Testing Workflow

1. **Start the server**: `npm run dev`
2. **Test health endpoint**: Verify server is running
3. **Test general endpoints**: Get books, search by ISBN/author/title
4. **Register a user**: Create a new account
5. **Login**: Get JWT token
6. **Add a review**: Use the JWT token to add a review
7. **Modify review**: Update the same review
8. **Delete review**: Remove the review
9. **Test multiple users**: Register another user and test simultaneous access

## Implementation Details

### Async/Await and Promises Implementation

The application implements all required async patterns:

1. **Task 10**: `getAllBooksAsync()` - Uses async/await with Promise
2. **Task 11**: `searchByISBNPromise()` - Uses Promise-based approach
3. **Task 12**: `searchByAuthorAsync()` - Uses async/await with Promise
4. **Task 13**: `searchByTitleAsync()` - Uses async/await with Promise

### Authentication System

- **JWT Tokens**: For stateless authentication
- **Session Management**: For additional security
- **Password Hashing**: Using bcryptjs for secure password storage
- **Middleware**: Custom authentication middleware for protected routes

### Data Storage

- **In-Memory Storage**: For development and testing
- **Users Array**: Stores user information with hashed passwords
- **Books Array**: Pre-loaded with 10 popular books
- **Reviews Array**: Stores book reviews with user associations

## Sample Data

The application comes pre-loaded with 10 popular books including:
- Harry Potter series (7 books)
- The Hobbit
- The Lord of the Rings
- To Kill a Mockingbird

## Error Handling

The application includes comprehensive error handling:
- Input validation
- Authentication errors
- Resource not found errors
- Server errors with appropriate HTTP status codes

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Session management
- CORS enabled for cross-origin requests
- Input validation and sanitization

## Performance Features

- Async/await for non-blocking operations
- Promise-based operations for better performance
- Efficient data filtering and searching
- Support for multiple concurrent users

## Screenshots Required for Grading

When testing with Postman, take screenshots of:

1. **Task 1**: Get all books response
2. **Task 2**: Search by ISBN response
3. **Task 3**: Search by author response
4. **Task 4**: Search by title response
5. **Task 5**: Get book reviews response
6. **Task 6**: User registration response
7. **Task 7**: User login response
8. **Task 8**: Add/modify review response
9. **Task 9**: Delete review response
10. **Tasks 10-13**: Async operations responses

## Troubleshooting

### Common Issues

1. **Port already in use**: Change PORT in server.js or kill existing process
2. **JWT token expired**: Re-login to get a new token
3. **CORS errors**: Ensure CORS middleware is properly configured
4. **Authentication errors**: Check Authorization header format

### Development Tips

- Use `npm run dev` for development with auto-restart
- Check console logs for detailed error messages
- Use Postman's environment variables for JWT tokens
- Test all endpoints systematically

## License

MIT License - feel free to use this project for educational purposes.

## Contributing

This is a final project for Node.js and Express.js course. The implementation follows all requirements and best practices for a production-ready RESTful API.
