# Express MongoDB JWT Authentication Boilerplate

A production-ready Node.js backend boilerplate featuring Express.js, MongoDB, and JWT-based authentication. This project provides a scalable foundation for building secure REST APIs with user authentication.

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation & Setup

```bash
# 1. Navigate to backend directory
cd backend

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Configure MongoDB URI and JWT Secret in .env
nano .env  # or use your preferred editor

# 5. Start development server
npm run dev

# Server runs on http://localhost:5000
```

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection & management
│   ├── controllers/
│   │   └── authController.js    # Authentication business logic
│   ├── middleware/
│   │   ├── authMiddleware.js    # JWT verification for protected routes
│   │   └── errorMiddleware.js   # Centralized error handling
│   ├── models/
│   │   └── User.js              # User model with password hashing
│   ├── routes/
│   │   └── authRoutes.js        # Auth endpoints
│   ├── utils/
│   │   └── jwt.js               # JWT token utilities
│   └── server.js                # Express app initialization
├── .env.example                 # Environment variables template
├── package.json                 # Dependencies
├── API_DOCUMENTATION.md         # Complete API reference
└── README.md                    # This file
```

## ✨ Features

### Core Authentication
- ✅ User registration with validation
- ✅ Secure login with JWT token generation
- ✅ Protected routes with token verification
- ✅ User profile management
- ✅ Token expiration handling

### Security
- 🔒 Bcrypt password hashing (10 salt rounds)
- 🔑 JWT token-based authentication
- 🛡️ CORS protection
- ✓ Input validation
- ✓ Error handling with no sensitive data exposure

### Code Organization
- 📐 Clean separation of concerns (MVC pattern)
- 🔄 Reusable middleware
- 📦 Modular structure for easy expansion
- 💾 Mongoose schema validation

## 🔌 API Endpoints

### Public Routes
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - Authenticate and get JWT token
- `GET /api/health` - Health check

### Protected Routes (require JWT token)
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

**Full API documentation**: See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## 🔐 Authentication Flow

1. **Register**: User creates account → Password is hashed → User stored in DB
2. **Login**: User provides credentials → Password verified → JWT token generated
3. **Protected Access**: Include token in `Authorization: Bearer <token>` header
4. **Token Validation**: Middleware verifies token → User ID attached to request

## 📊 Environment Variables

Create a `.env` file in the backend directory:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/express-auth-app

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

## 🧪 Testing the API

### Using cURL

**Health Check:**
```bash
curl http://localhost:5000/api/health
```

**Register User:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Get User Profile (replace TOKEN with actual JWT):**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```

### Using Postman

1. Import the API endpoints into Postman
2. Set environment variables for `token` and `base_url`
3. Test each endpoint with the provided request bodies

## 🚀 Scaling the Project

### Add New Features

**Create a new route:**
1. Add model in `src/models/`
2. Add controller in `src/controllers/`
3. Add routes in `src/routes/`
4. Mount routes in `src/server.js`

**Example: Add password reset**
```javascript
// src/routes/passwordRoutes.js
router.post('/forgot-password', resetPasswordController.sendResetEmail);
router.post('/reset-password/:token', resetPasswordController.resetPassword);
```

### Common Additions
- 📧 Email verification
- 🔄 Password reset
- 👥 User roles & permissions
- 🔐 Two-factor authentication
- 📱 OAuth (Google, GitHub)
- 🚦 Rate limiting
- 📝 Request logging
- 🧪 Unit tests

## ⚙️ Configuration

### MongoDB Connection
Supports both local and cloud (MongoDB Atlas):

```env
# Local
MONGODB_URI=mongodb://localhost:27017/express-auth-app

# MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database-name
```

### JWT Configuration
```env
JWT_SECRET=your_secret_key_here  # Use a strong, random string
JWT_EXPIRE=7d                    # Token expiration (7 days, 24h, etc.)
```

## 🐛 Error Handling

The API provides clear error messages:

```json
{
  "success": false,
  "message": "Error description",
  "statusCode": 400
}
```

All errors are logged to the console in development mode.

## 📝 Scripts

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start

# Test
npm test
```

## 🔒 Security Best Practices

- ✅ Passwords never returned in responses
- ✅ Sensitive data in environment variables
- ✅ CORS configured for specific origins
- ✅ JWT validation on protected routes
- ✅ Input validation on all endpoints
- ✅ Error messages don't expose system details

## 🤝 Contributing

This is a boilerplate project. Feel free to:
- Add new features
- Improve error handling
- Add tests
- Optimize performance
- Enhance documentation

## 📄 License

ISC

## 🆘 Troubleshooting

**MongoDB connection failed:**
- Ensure MongoDB is running: `sudo systemctl start mongod` (Linux) or `brew services start mongodb-community` (macOS)
- Check connection string in `.env`
- Verify credentials for MongoDB Atlas

**JWT token errors:**
- Ensure `JWT_SECRET` is set in `.env`
- Check token format: `Authorization: Bearer <token>`
- Token may have expired - login again

**Port already in use:**
- Change `PORT` in `.env` or kill process on port 5000: `lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9`

## 📚 Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JWT Documentation](https://jwt.io/)
- [Bcrypt Documentation](https://github.com/kelektiv/node.bcrypt.js)

---

**Ready to extend?** Check the code structure and start adding your custom features! The foundation is solid and ready for production use.
