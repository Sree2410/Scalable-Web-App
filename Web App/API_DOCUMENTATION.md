# Backend API Documentation

This document outlines the API endpoints your backend needs to implement for the frontend to work properly.

## Base URL
Replace `YOUR_API_URL` in `src/contexts/AuthContext.tsx` with your actual backend URL.

## Authentication Endpoints

### 1. User Signup
**Endpoint:** `POST /auth/signup`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response (201 Created):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id_123",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

**Security Requirements:**
- Hash passwords using bcrypt (min 10 rounds)
- Validate email format
- Check for duplicate emails
- Return JWT token with 7-day expiry

---

### 2. User Login
**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id_123",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

**Error Response (401 Unauthorized):**
```json
{
  "error": "Invalid credentials"
}
```

---

## Task Management Endpoints

### 3. Get All Tasks
**Endpoint:** `GET /tasks`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "tasks": [
    {
      "id": "task_123",
      "title": "Complete project documentation",
      "description": "Write comprehensive docs",
      "completed": false,
      "userId": "user_id_123",
      "createdAt": "2025-01-15T10:30:00Z",
      "updatedAt": "2025-01-15T10:30:00Z"
    }
  ]
}
```

---

### 4. Create Task
**Endpoint:** `POST /tasks`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "title": "New Task",
  "description": "Task description"
}
```

**Response (201 Created):**
```json
{
  "task": {
    "id": "task_124",
    "title": "New Task",
    "description": "Task description",
    "completed": false,
    "userId": "user_id_123",
    "createdAt": "2025-01-15T11:00:00Z",
    "updatedAt": "2025-01-15T11:00:00Z"
  }
}
```

---

### 5. Update Task
**Endpoint:** `PUT /tasks/:taskId`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "title": "Updated Task Title",
  "description": "Updated description",
  "completed": true
}
```

**Response (200 OK):**
```json
{
  "task": {
    "id": "task_123",
    "title": "Updated Task Title",
    "description": "Updated description",
    "completed": true,
    "userId": "user_id_123",
    "createdAt": "2025-01-15T10:30:00Z",
    "updatedAt": "2025-01-15T11:30:00Z"
  }
}
```

---

### 6. Delete Task
**Endpoint:** `DELETE /tasks/:taskId`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "message": "Task deleted successfully"
}
```

---

## Profile Endpoints

### 7. Get User Profile
**Endpoint:** `GET /profile`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "user": {
    "id": "user_id_123",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2025-01-01T00:00:00Z"
  }
}
```

---

### 8. Update User Profile
**Endpoint:** `PUT /profile`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

**Response (200 OK):**
```json
{
  "user": {
    "id": "user_id_123",
    "email": "jane@example.com",
    "name": "Jane Doe"
  }
}
```

---

## MongoDB Schema Examples

### User Schema
```javascript
{
  _id: ObjectId,
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Hashed with bcrypt
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}
```

### Task Schema
```javascript
{
  _id: ObjectId,
  title: { type: String, required: true },
  description: { type: String, required: true },
  completed: { type: Boolean, default: false },
  userId: { type: ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}
```

---

## Security Implementation

### JWT Middleware
```javascript
// Verify JWT token on protected routes
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};
```

### Password Hashing
```javascript
const bcrypt = require('bcrypt');

// Hash password before saving
const hashedPassword = await bcrypt.hash(password, 10);

// Compare password during login
const isValid = await bcrypt.compare(password, user.password);
```

---

## Error Handling

All endpoints should return appropriate HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (invalid/missing token)
- `404`: Not Found
- `500`: Internal Server Error

**Standard Error Response:**
```json
{
  "error": "Error message here",
  "details": "Additional details if needed"
}
```

---

## CORS Configuration

Enable CORS to allow frontend to connect:
```javascript
app.use(cors({
  origin: ['http://localhost:5173', 'https://your-frontend-domain.com'],
  credentials: true
}));
```

---

## Environment Variables

Required environment variables:
```
MONGODB_URI=mongodb://localhost:27017/your-database
JWT_SECRET=your-secret-key-here
PORT=3000
```

---

## Deployment Options

**Backend Hosting:**
- Heroku
- Railway
- Render
- DigitalOcean
- AWS/Azure/GCP

**Database Hosting:**
- MongoDB Atlas (recommended)
- mLab
- Self-hosted

---

## Testing with Postman

1. Import the API endpoints into Postman
2. Create an environment variable for `token`
3. After login/signup, save the token to the environment
4. Use `{{token}}` in Authorization headers for protected routes

---

## Scaling Recommendations

1. **Database Indexing**: Index email (unique) and userId fields
2. **Rate Limiting**: Implement rate limiting on auth endpoints
3. **Caching**: Use Redis for session management
4. **Load Balancing**: Deploy multiple backend instances
5. **Database Sharding**: Shard by userId for horizontal scaling
6. **API Gateway**: Use Kong or AWS API Gateway for traffic management
7. **Monitoring**: Implement logging with Winston/Morgan
8. **Error Tracking**: Use Sentry for error tracking
