# Express MongoDB JWT Authentication API

A scalable Node.js backend boilerplate with Express.js, MongoDB, and JWT-based authentication.

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection configuration
│   ├── controllers/
│   │   └── authController.js    # Authentication controller with login, register, etc.
│   ├── models/
│   │   └── User.js              # Mongoose User model with password hashing
│   ├── middleware/
│   │   ├── authMiddleware.js    # JWT token verification middleware
│   │   └── errorMiddleware.js   # Global error handling
│   ├── routes/
│   │   └── authRoutes.js        # Authentication routes
│   ├── utils/
│   │   └── jwt.js               # JWT token generation and verification
│   └── server.js                # Main Express server
├── .env.example                 # Environment variables template
├── package.json                 # Project dependencies
└── API_DOCUMENTATION.md         # This file
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables** in `.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/express-auth-app
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:5173
   ```

5. **Start the server**
   ```bash
   # Development mode (with hot reload)
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check

**GET** `/api/health`

Returns server status.

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

### Authentication Endpoints

#### Register User

**POST** `/api/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "passwordConfirm": "securePassword123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Email already exists. Please use a different email or log in."
}
```

---

#### Login User

**POST** `/api/auth/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "User logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

#### Get Current User Profile

**GET** `/api/auth/me`

Retrieve authenticated user's profile (protected route).

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "User profile retrieved successfully",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "No token provided. Please include Authorization header with Bearer token."
}
```

---

#### Update User Profile

**PUT** `/api/auth/profile`

Update authenticated user's profile information (protected route).

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Request Body:**
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane@example.com"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "User profile updated successfully",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane@example.com",
    "updatedAt": "2024-01-15T10:35:00.000Z"
  }
}
```

---

## Key Features

### 🔐 Security Features

1. **Password Hashing**: Passwords are hashed using bcryptjs with 10 salt rounds before storage
2. **JWT Authentication**: Secure token-based authentication with configurable expiration
3. **Protected Routes**: Middleware validates JWT tokens for protected endpoints
4. **Input Validation**: Mongoose schema validation and email format validation
5. **Error Handling**: Comprehensive error handling with specific error messages
6. **CORS**: Configured to accept requests from specified origins

### 🏗️ Architecture

- **Separation of Concerns**: Controllers, models, routes, and middleware are organized separately
- **Middleware Pattern**: Reusable middleware for authentication and error handling
- **Mongoose Schemas**: Structured data modeling with validation
- **Configuration Management**: Environment variables for all sensitive data

### 🚀 Scalability

The project structure is designed to easily add new features:
- Create new models in `src/models/`
- Add controllers in `src/controllers/`
- Define routes in `src/routes/`
- Add new middleware in `src/middleware/` as needed

### 🛠️ Future Enhancements

The codebase is ready for adding:
- Password reset functionality
- Email verification
- User roles and permissions
- Two-factor authentication
- OAuth integrations
- Rate limiting
- API request logging
- Database migrations

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "statusCode": 400
}
```

### Common Error Codes

| Code | Message | Resolution |
|------|---------|-----------|
| 400 | Please provide all required fields | Check request body has all required fields |
| 400 | Passwords do not match | Ensure password and passwordConfirm are identical |
| 400 | Invalid email or password | Verify credentials are correct |
| 401 | No token provided | Include Authorization header with Bearer token |
| 401 | Token has expired | Log in again to get a new token |
| 401 | Invalid token | Ensure token is valid and not tampered with |
| 404 | User not found | User may have been deleted |
| 500 | Internal Server Error | Check server logs for details |

## Testing with cURL

### Register a user
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "securePassword123",
    "passwordConfirm": "securePassword123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securePassword123"
  }'
```

### Get current user profile
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer <YOUR_JWT_TOKEN>"
```

## Environment Variables Reference

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/express-auth-app` |
| `JWT_SECRET` | Secret key for signing JWT tokens | `your_super_secret_jwt_key_change_this_in_production` |
| `JWT_EXPIRE` | Token expiration time | `7d` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment (development/production) | `development` |
| `CORS_ORIGIN` | CORS origin for frontend | `http://localhost:5173` |

## Database Schema

### User Model

```javascript
{
  firstName: String (required, 2-50 chars),
  lastName: String (required, 2-50 chars),
  email: String (required, unique, valid email format),
  password: String (required, hashed, min 6 chars),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## License

ISC

## Support

For issues or questions, please create an issue in your repository.
