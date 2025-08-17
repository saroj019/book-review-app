const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';

// Task 10: Get all books using async callback function
async function getAllBooksAsync() {
    try {
        console.log('Task 10: Getting all books using async/await...');
        const response = await axios.get(`${BASE_URL}/books`);
        console.log('✅ All books retrieved successfully:', response.data.data.length, 'books found');
        return response.data.data;
    } catch (error) {
        console.error('❌ Error getting all books:', error.message);
        throw error;
    }
}

// Task 11: Search by ISBN using Promises
function searchByISBNPromise(isbn) {
    console.log('Task 11: Searching by ISBN using Promises...');
    return new Promise((resolve, reject) => {
        axios.get(`${BASE_URL}/books/isbn/${isbn}`)
            .then(response => {
                console.log('✅ Book found by ISBN:', response.data.data.title);
                resolve(response.data.data);
            })
            .catch(error => {
                console.error('❌ Error searching by ISBN:', error.message);
                reject(error);
            });
    });
}

// Task 12: Search by Author using async/await
async function searchByAuthorAsync(author) {
    try {
        console.log('Task 12: Searching by author using async/await...');
        const response = await axios.get(`${BASE_URL}/books/author/${encodeURIComponent(author)}`);
        console.log('✅ Books found by author:', response.data.data.length, 'books');
        return response.data.data;
    } catch (error) {
        console.error('❌ Error searching by author:', error.message);
        throw error;
    }
}

// Task 13: Search by Title using async/await
async function searchByTitleAsync(title) {
    try {
        console.log('Task 13: Searching by title using async/await...');
        const response = await axios.get(`${BASE_URL}/books/title/${encodeURIComponent(title)}`);
        console.log('✅ Books found by title:', response.data.data.length, 'books');
        return response.data.data;
    } catch (error) {
        console.error('❌ Error searching by title:', error.message);
        throw error;
    }
}

// Test all async functions
async function runAllTests() {
    console.log('🚀 Starting Async/Await and Promise Tests...\n');
    
    try {
        // Test Task 10
        await getAllBooksAsync();
        console.log('');
        
        // Test Task 11
        await searchByISBNPromise('978-0-7475-3269-9');
        console.log('');
        
        // Test Task 12
        await searchByAuthorAsync('J.K. Rowling');
        console.log('');
        
        // Test Task 13
        await searchByTitleAsync('Harry Potter');
        console.log('');
        
        console.log('🎉 All async/await and Promise tests completed successfully!');
        
    } catch (error) {
        console.error('💥 Test failed:', error.message);
    }
}

// Run the tests if this file is executed directly
if (require.main === module) {
    runAllTests();
}

module.exports = {
    getAllBooksAsync,
    searchByISBNPromise,
    searchByAuthorAsync,
    searchByTitleAsync
};
