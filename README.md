# User Management Service

A comprehensive Express.js service for user management with authentication and authorization features.

## Features

- User registration and authentication
- JWT-based authorization
- Role-based access control (admin/user)
- User CRUD operations
- Input validation
- Error handling
- Security middleware

## Project Structure

```
├── server.js                 # Main server file
├── package.json             # Dependencies and scripts
├── config.env              # Environment variables
├── models/
│   └── User.js             # User model with methods
├── services/
│   ├── userService.js      # User business logic
│   └── authService.js      # Authentication logic
├── controllers/
│   ├── authController.js   # Authentication handlers
│   └── userController.js   # User management handlers
├── middleware/
│   ├── auth.js             # Authentication middleware
│   ├── validation.js       # Input validation
│   └── errorHandler.js     # Error handling
├── routes/
│   ├── auth.js             # Authentication routes
│   └── users.js            # User management routes
└── README.md               # Documentation
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `config.env`
4. Start the server:
   ```bash
   npm start
   # or for development
   npm run dev
   ```

## API Endpoints

### Authentication

#### POST /api/auth/register

Register a new user.

**Request Body:**

```json
{
  "fullName": "John Doe",
  "dateOfBirth": "1990-01-01",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

**Response:**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "fullName": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "isActive": true
    },
    "token": "jwt_token_here"
  }
}
```

#### POST /api/auth/login

Authenticate user and get access token.

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "fullName": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "isActive": true
    },
    "token": "jwt_token_here"
  }
}
```

### User Management

#### GET /api/users/:id

Get user by ID (admin or user themselves).

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "fullName": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### GET /api/users

Get all users (admin only).

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response:**

```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "fullName": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "isActive": true
    },
    {
      "id": 2,
      "fullName": "Admin User",
      "email": "admin@example.com",
      "role": "admin",
      "isActive": true
    }
  ]
}
```

#### PUT /api/users/:id

Update user (admin or user themselves).

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Request Body:**

```json
{
  "fullName": "John Updated",
  "email": "john.updated@example.com"
}
```

#### PATCH /api/users/:id/toggle-status

Toggle user status (admin or user themselves).

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response:**

```json
{
  "success": true,
  "message": "User deactivated successfully",
  "data": {
    "id": 1,
    "fullName": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": false
  }
}
```

## Authorization Rules

The service implements the following authorization rules:

### User Access Control

- **Users can access their own profile**: Users can view, update, and toggle their own status
- **Users cannot access other users' profiles**: Attempting to access another user's data returns 403 Forbidden
- **Users cannot view all users list**: Only admins can access the list of all users

### Admin Access Control

- **Admins can access any user's profile**: Admins can view, update, and toggle any user's status
- **Admins can view all users**: Admins can get the complete list of all users
- **Admins can delete users**: Only admins can delete user accounts

### Authentication Requirements

- All user management endpoints require a valid JWT token
- Tokens are obtained through login or registration
- Tokens expire after 24 hours (configurable)

## Default Admin User

The service automatically creates a default admin user on startup:

- **Email**: admin@example.com
- **Password**: admin123
- **Role**: admin

## Error Handling

The service includes comprehensive error handling for:

- Validation errors
- Authentication errors
- Authorization errors
- Database errors
- General server errors

## Environment Variables

Configure the following variables in `config.env`:

- `PORT`: Server port (default: 3000)
- `JWT_SECRET`: Secret key for JWT tokens
- `JWT_EXPIRES_IN`: Token expiration time (default: 24h)
- `NODE_ENV`: Environment (development/production)

## Testing

The service includes comprehensive testing scripts:

### Test API functionality

```bash
npm run test:api
```

### Test authorization scenarios

```bash
npm run test:auth
```

### Run complete demo

```bash
npm run demo
```

The authorization test specifically verifies:

- Users can access their own profiles
- Users cannot access other users' profiles
- Admins can access any user's profile
- Only admins can view all users
- Users can toggle their own status
- Admins can toggle any user's status
- Only admins can delete users
