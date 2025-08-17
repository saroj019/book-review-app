# Testing Guide for Book Review Application

This guide provides step-by-step instructions for testing all the required tasks and taking screenshots for your final project submission.

## Prerequisites

1. **Install Node.js and npm** (if not already installed)
2. **Install Postman** for API testing
3. **Start the server**: `npm start` or `npm run dev`

## Server Setup Verification

### Step 1: Verify Server is Running
- **URL**: `GET http://localhost:3000/api/health`
- **Expected Response**: 
  ```json
  {
    "success": true,
    "message": "Server is running",
    "timestamp": "2025-08-17T11:29:39.744Z"
  }
  ```
- **Screenshot**: Take a screenshot of this response and name it `health-check.png`

## General User Tasks (Tasks 1-5)

### Task 1: Get All Books (2 Points)
- **URL**: `GET http://localhost:3000/api/books`
- **Method**: GET
- **Headers**: None required
- **Expected Response**: List of 10 books
- **Screenshot**: Name it `task1-get-all-books.png`

### Task 2: Get Book by ISBN (2 Points)
- **URL**: `GET http://localhost:3000/api/books/isbn/978-0-7475-3269-9`
- **Method**: GET
- **Headers**: None required
- **Expected Response**: Single book object
- **Screenshot**: Name it `task2-search-by-isbn.png`

### Task 3: Get Books by Author (2 Points)
- **URL**: `GET http://localhost:3000/api/books/author/J.K. Rowling`
- **Method**: GET
- **Headers**: None required
- **Expected Response**: Array of books by J.K. Rowling
- **Screenshot**: Name it `task3-search-by-author.png`

### Task 4: Get Books by Title (2 Points)
- **URL**: `GET http://localhost:3000/api/books/title/Harry Potter`
- **Method**: GET
- **Headers**: None required
- **Expected Response**: Array of Harry Potter books
- **Screenshot**: Name it `task4-search-by-title.png`

### Task 5: Get Book Reviews (2 Points)
- **URL**: `GET http://localhost:3000/api/books/1/reviews`
- **Method**: GET
- **Headers**: None required
- **Expected Response**: Array of reviews (initially empty)
- **Screenshot**: Name it `task5-get-book-reviews.png`

## User Registration and Authentication (Tasks 6-7)

### Task 6: Register New User (3 Points)
- **URL**: `POST http://localhost:3000/api/register`
- **Method**: POST
- **Headers**: 
  ```
  Content-Type: application/json
  ```
- **Body**:
  ```json
  {
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }
  ```
- **Expected Response**: User created successfully
- **Screenshot**: Name it `task6-register-user.png`

### Task 7: Login User (3 Points)
- **URL**: `POST http://localhost:3000/api/login`
- **Method**: POST
- **Headers**: 
  ```
  Content-Type: application/json
  ```
- **Body**:
  ```json
  {
    "email": "test@example.com",
    "password": "password123"
  }
  ```
- **Expected Response**: JWT token and user data
- **Important**: Save the JWT token for the next tasks
- **Screenshot**: Name it `task7-login-user.png`

## Authenticated User Tasks (Tasks 8-9)

### Task 8: Add/Modify Book Review (2 Points)
- **URL**: `POST http://localhost:3000/api/books/1/reviews`
- **Method**: POST
- **Headers**: 
  ```
  Content-Type: application/json
  Authorization: Bearer <your-jwt-token>
  ```
- **Body**:
  ```json
  {
    "rating": 5,
    "comment": "Excellent book! Highly recommended."
  }
  ```
- **Expected Response**: Review added successfully
- **Screenshot**: Name it `task8-add-review.png`

### Task 9: Delete Book Review (2 Points)
- **URL**: `DELETE http://localhost:3000/api/books/1/reviews/<review-id>`
- **Method**: DELETE
- **Headers**: 
  ```
  Authorization: Bearer <your-jwt-token>
  ```
- **Note**: Replace `<review-id>` with the actual review ID from Task 8
- **Expected Response**: Review deleted successfully
- **Screenshot**: Name it `task9-delete-review.png`

## Async/Await and Promise Tasks (Tasks 10-13)

### Task 10: Get All Books - Async/Await (2 Points)
- **File**: `test-async.js`
- **Command**: `node test-async.js`
- **Expected Output**: "All books retrieved successfully: 10 books found"
- **Screenshot**: Name it `task10-async-get-all-books.png`

### Task 11: Search by ISBN - Promises (2 Points)
- **File**: `test-async.js`
- **Command**: `node test-async.js`
- **Expected Output**: "Book found by ISBN: Harry Potter and the Philosopher's Stone"
- **Screenshot**: Name it `task11-promise-search-isbn.png`

### Task 12: Search by Author - Async/Await (2 Points)
- **File**: `test-async.js`
- **Command**: `node test-async.js`
- **Expected Output**: "Books found by author: 7 books"
- **Screenshot**: Name it `task12-async-search-author.png`

### Task 13: Search by Title - Async/Await (2 Points)
- **File**: `test-async.js`
- **Command**: `node test-async.js`
- **Expected Output**: "Books found by title: 7 books"
- **Screenshot**: Name it `task13-async-search-title.png`

## Postman Collection Setup

1. **Import the Postman Collection**:
   - Open Postman
   - Click "Import"
   - Select the file: `Book_Review_API.postman_collection.json`

2. **Set up Environment Variables**:
   - Create a new environment in Postman
   - Add variables:
     - `jwt_token`: Leave empty initially
     - `review_id`: Leave empty initially

3. **Update Variables**:
   - After login, copy the JWT token and set it as `jwt_token`
   - After adding a review, copy the review ID and set it as `review_id`

## Testing Workflow

### Phase 1: General User Testing
1. Test health endpoint
2. Test get all books
3. Test search by ISBN
4. Test search by author
5. Test search by title
6. Test get book reviews

### Phase 2: User Registration and Login
1. Register a new user
2. Login with the registered user
3. Save the JWT token

### Phase 3: Authenticated User Testing
1. Add a book review
2. Modify the same review
3. Delete the review
4. Verify the review is deleted

### Phase 4: Async/Await and Promise Testing
1. Run the test script: `node test-async.js`
2. Verify all async operations work correctly

## Screenshot Checklist

Make sure you have screenshots for all these tasks:

- [ ] `health-check.png`
- [ ] `task1-get-all-books.png`
- [ ] `task2-search-by-isbn.png`
- [ ] `task3-search-by-author.png`
- [ ] `task4-search-by-title.png`
- [ ] `task5-get-book-reviews.png`
- [ ] `task6-register-user.png`
- [ ] `task7-login-user.png`
- [ ] `task8-add-review.png`
- [ ] `task9-delete-review.png`
- [ ] `task10-async-get-all-books.png`
- [ ] `task11-promise-search-isbn.png`
- [ ] `task12-async-search-author.png`
- [ ] `task13-async-search-title.png`

## Common Issues and Solutions

### Issue 1: Port Already in Use
- **Solution**: Change the port in `server.js` or kill the existing process
- **Command**: `lsof -ti:3000 | xargs kill -9`

### Issue 2: JWT Token Expired
- **Solution**: Re-login to get a new token
- **Note**: Tokens expire after 24 hours

### Issue 3: CORS Errors
- **Solution**: Ensure the server is running and CORS is properly configured

### Issue 4: Authentication Errors
- **Solution**: Check the Authorization header format: `Bearer <token>`

## Multiple User Testing

To test multiple users accessing simultaneously:

1. **Register User 1**: Use the registration endpoint
2. **Register User 2**: Use different email/username
3. **Login Both Users**: Get JWT tokens for both
4. **Add Reviews**: Both users add reviews to the same book
5. **Verify Isolation**: Each user can only modify/delete their own reviews

## Final Verification

Before submission, verify:

1. ✅ All 13 tasks are working correctly
2. ✅ Screenshots are taken and properly named
3. ✅ JWT authentication is working
4. ✅ Session management is working
5. ✅ Async/await and Promise functions are working
6. ✅ Multiple users can access simultaneously
7. ✅ Error handling is working properly
8. ✅ All endpoints return appropriate HTTP status codes

## Submission Checklist

- [ ] All code files are committed to GitHub
- [ ] All screenshots are saved with correct names
- [ ] README.md is complete and accurate
- [ ] Postman collection is included
- [ ] Testing guide is complete
- [ ] GitHub repository URL is ready for submission

## GitHub Repository Submission

Your final submission should include:
1. Complete source code
2. README.md with setup instructions
3. Postman collection file
4. Testing guide
5. All required screenshots
6. Working application that meets all requirements

**Total Points: 30**
- Tasks 1-5: 10 points (General users)
- Tasks 6-7: 6 points (Registration/Login)
- Tasks 8-9: 4 points (Authenticated users)
- Tasks 10-13: 8 points (Async/Await/Promises)
- GitHub submission: 2 points
