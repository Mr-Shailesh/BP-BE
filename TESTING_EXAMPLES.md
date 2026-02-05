# API Testing Examples

This document provides practical examples for testing the authentication API using various tools.

## cURL Examples

### 1. Health Check
```bash
curl -X GET http://localhost:5000/api/health
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

### 2. Register a New User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "password": "SecurePassword123!",
    "passwordConfirm": "SecurePassword123!"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1YTBmMzEyMzQ1Njc4OWFiYzEyMzQ1NiIsImlhdCI6MTcwNTMxNDYwMCwiZXhwIjoxNzA2MjAyNjAwfQ.xyz123...",
  "user": {
    "_id": "65a0f312345678abc123456",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 3. Login with Credentials
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "SecurePassword123!"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1YTBmMzEyMzQ1Njc4OWFiYzEyMzQ1NiIsImlhdCI6MTcwNTMxNDYwMCwiZXhwIjoxNzA2MjAyNjAwfQ.xyz123...",
  "user": {
    "_id": "65a0f312345678abc123456",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 4. Get Current User Profile (Protected Route)
```bash
# Replace TOKEN with the JWT token from login/register response
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...."

curl -X GET http://localhost:5000/api/auth/me \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN"
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User profile retrieved successfully",
  "user": {
    "_id": "65a0f312345678abc123456",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 5. Update User Profile (Protected Route)
```bash
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...."

curl -X PUT http://localhost:5000/api/auth/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane.smith@example.com"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User profile updated successfully",
  "user": {
    "_id": "65a0f312345678abc123456",
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane.smith@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:35:00.000Z"
  }
}
```

---

## Error Response Examples

### Missing Required Fields
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "email": "john@example.com"
  }'
```

**Response (400):**
```json
{
  "success": false,
  "message": "Please provide all required fields: firstName, lastName, email, password, passwordConfirm"
}
```

---

### Password Mismatch
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123",
    "passwordConfirm": "differentPassword"
  }'
```

**Response (400):**
```json
{
  "success": false,
  "message": "Passwords do not match"
}
```

---

### Duplicate Email
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Another",
    "lastName": "User",
    "email": "john@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }'
```

**Response (400):**
```json
{
  "success": false,
  "message": "Email already exists. Please use a different email or log in."
}
```

---

### Invalid Credentials
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "wrongPassword"
  }'
```

**Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### Missing Authorization Token
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Content-Type: application/json"
```

**Response (401):**
```json
{
  "success": false,
  "message": "No token provided. Please include Authorization header with Bearer token."
}
```

---

### Invalid Token
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer invalid_token_here"
```

**Response (401):**
```json
{
  "success": false,
  "message": "Invalid token. Authorization failed."
}
```

---

### Expired Token
```bash
# After the JWT expiration time has passed
curl -X GET http://localhost:5000/api/auth/me \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer expired_token_here"
```

**Response (401):**
```json
{
  "success": false,
  "message": "Token has expired. Please log in again."
}
```

---

## Postman Collection

### Setting Up Postman

1. **Create a new collection** called "Express Auth API"

2. **Create environment variables:**
   - `base_url`: `http://localhost:5000`
   - `token`: (empty initially)

3. **Create requests:**

#### Request 1: Health Check
- **Method:** GET
- **URL:** `{{base_url}}/api/health`

#### Request 2: Register
- **Method:** POST
- **URL:** `{{base_url}}/api/auth/register`
- **Body (JSON):**
  ```json
  {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }
  ```
- **Tests Tab:**
  ```javascript
  if (pm.response.code === 201) {
    pm.environment.set("token", pm.response.json().token);
  }
  ```

#### Request 3: Login
- **Method:** POST
- **URL:** `{{base_url}}/api/auth/login`
- **Body (JSON):**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Tests Tab:**
  ```javascript
  if (pm.response.code === 200) {
    pm.environment.set("token", pm.response.json().token);
  }
  ```

#### Request 4: Get Me (Protected)
- **Method:** GET
- **URL:** `{{base_url}}/api/auth/me`
- **Headers:**
  - **Key:** Authorization
  - **Value:** Bearer {{token}}

#### Request 5: Update Profile (Protected)
- **Method:** PUT
- **URL:** `{{base_url}}/api/auth/profile`
- **Headers:**
  - **Key:** Authorization
  - **Value:** Bearer {{token}}
- **Body (JSON):**
  ```json
  {
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane@example.com"
  }
  ```

---

## JavaScript/Node.js Fetch Examples

### Register
```javascript
const response = await fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    password: 'password123',
    passwordConfirm: 'password123'
  })
});

const data = await response.json();
console.log(data);
```

### Login
```javascript
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'password123'
  })
});

const data = await response.json();
const token = data.token;
localStorage.setItem('token', token);
```

### Get User Profile
```javascript
const token = localStorage.getItem('token');

const response = await fetch('http://localhost:5000/api/auth/me', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  }
});

const data = await response.json();
console.log(data.user);
```

### Update Profile
```javascript
const token = localStorage.getItem('token');

const response = await fetch('http://localhost:5000/api/auth/profile', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com'
  })
});

const data = await response.json();
console.log(data.user);
```

---

## Testing Workflow

### Complete User Flow
1. ✅ Register a new user → Get JWT token
2. ✅ Login with the same credentials → Get JWT token
3. ✅ Use token to access `/api/auth/me` → Get user profile
4. ✅ Update profile with new info → Verify changes
5. ✅ Try accessing protected route without token → Should fail
6. ✅ Try with expired/invalid token → Should fail

---

## Tips for Testing

1. **Save tokens**: Copy the token from responses for testing protected routes
2. **Test error cases**: Try invalid inputs, missing fields, wrong credentials
3. **Check MongoDB**: Verify users are being stored correctly
4. **Monitor logs**: Watch server console for detailed error messages
5. **Use Postman environment**: Automate token extraction and reuse

---

## Troubleshooting Tests

**Token not working:**
- Ensure token is copied correctly (no extra spaces)
- Check if token has expired (7 days by default)
- Verify JWT_SECRET in .env matches server configuration

**Database errors:**
- Ensure MongoDB is running
- Check MongoDB connection string
- Verify collection exists

**CORS errors:**
- Update CORS_ORIGIN in .env if testing from different domain
- Check browser console for specific errors

---

Good luck testing! 🚀
