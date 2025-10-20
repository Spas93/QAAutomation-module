const { test, expect } = require('@playwright/test');

// Base URL and test data
const BASE_URL = 'https://reqres.in/api';
const API_KEY = 'reqres-free-v1';
const TEST_USER = {
    name: 'John Doe',
    job: 'Software Tester'
};

// Common headers
const headers = {
    'x-api-key': API_KEY,
    'Content-Type': 'application/json'
};

test.describe('Reqres Users API Tests', () => {
    // GET - List Users
    test('should get list of users', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/users`, { headers });
        
        // Verify response status
        expect(response.status()).toBe(200);
        
        // Verify response structure
        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('page');
        expect(responseBody).toHaveProperty('per_page');
        expect(responseBody).toHaveProperty('total');
        expect(responseBody).toHaveProperty('data');
        expect(Array.isArray(responseBody.data)).toBeTruthy();
        
        // Verify user data structure
        if (responseBody.data.length > 0) {
            const firstUser = responseBody.data[0];
            expect(firstUser).toHaveProperty('id');
            expect(firstUser).toHaveProperty('email');
            expect(firstUser).toHaveProperty('first_name');
            expect(firstUser).toHaveProperty('last_name');
            expect(firstUser).toHaveProperty('avatar');
        }
    });

    // GET - Single User
    test('should get a single user', async ({ request }) => {
        const userId = 2; // Using a known valid user ID
        const response = await request.get(`${BASE_URL}/users/${userId}`, { headers });
        
        expect(response.status()).toBe(200);
        
        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('data');
        expect(responseBody.data).toHaveProperty('id', userId);
        expect(responseBody.data).toHaveProperty('email');
        expect(responseBody.data).toHaveProperty('first_name');
        expect(responseBody.data).toHaveProperty('last_name');
        expect(responseBody.data).toHaveProperty('avatar');
    });

    // GET - Single User Not Found
    test('should return 404 for non-existent user', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/users/999`, { headers });
        expect(response.status()).toBe(404);
    });

    // POST - Create User
    test('should create a new user', async ({ request }) => {
        const response = await request.post(`${BASE_URL}/users`, {
            headers,
            data: TEST_USER
        });
        
        expect(response.status()).toBe(201);
        
        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('name', TEST_USER.name);
        expect(responseBody).toHaveProperty('job', TEST_USER.job);
        expect(responseBody).toHaveProperty('id');
        expect(responseBody).toHaveProperty('createdAt');
    });

    // PUT - Update User
    test('should update user using PUT', async ({ request }) => {
        const userId = 2;
        const updatedData = {
            name: 'John Updated',
            job: 'Senior Software Tester'
        };

        const response = await request.put(`${BASE_URL}/users/${userId}`, {
            headers,
            data: updatedData
        });
        
        expect(response.status()).toBe(200);
        
        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('name', updatedData.name);
        expect(responseBody).toHaveProperty('job', updatedData.job);
        expect(responseBody).toHaveProperty('updatedAt');
    });

    // PATCH - Update User
    test('should update user using PATCH', async ({ request }) => {
        const userId = 2;
        const updatedData = {
            job: 'Lead Software Tester'
        };

        const response = await request.patch(`${BASE_URL}/users/${userId}`, {
            headers,
            data: updatedData
        });
        
        expect(response.status()).toBe(200);
        
        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('job', updatedData.job);
        expect(responseBody).toHaveProperty('updatedAt');
    });

    // DELETE - Delete User
    test('should delete user', async ({ request }) => {
        const userId = 2;
        const response = await request.delete(`${BASE_URL}/users/${userId}`, { headers });
        expect(response.status()).toBe(204);
    });

    // GET - List Users with Pagination
    test('should get paginated list of users', async ({ request }) => {
        const page = 2;
        const response = await request.get(`${BASE_URL}/users?page=${page}`, { headers });
        
        expect(response.status()).toBe(200);
        
        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('page', page);
        expect(responseBody).toHaveProperty('per_page');
        expect(responseBody).toHaveProperty('total');
        expect(responseBody).toHaveProperty('data');
        expect(Array.isArray(responseBody.data)).toBeTruthy();
    });
});