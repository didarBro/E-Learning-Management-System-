# API Contract Documentation

## Auth Module

### Register User
**API Name:** `POST /api/auth/register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "firstName": "John",
  "lastName": "Doe",
  "role": "STUDENT"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "clxyz123abc456",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "STUDENT",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### Login
**API Name:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "clxyz123abc456",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "STUDENT"
    }
  }
}
```

---

### Refresh Token
**API Name:** `POST /api/auth/refresh`

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Logout
**API Name:** `POST /api/auth/logout`

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Logout successful",
  "data": null
}
```

---

### Forgot Password
**API Name:** `POST /api/auth/forgot-password`

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password reset email sent successfully",
  "data": null
}
```

---

### Reset Password
**API Name:** `POST /api/auth/reset-password`

**Request Body:**
```json
{
  "token": "reset-token-from-email",
  "newPassword": "NewSecurePassword123!",
  "confirmPassword": "NewSecurePassword123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password reset successfully",
  "data": null
}
```

---

### Verify Email
**API Name:** `POST /api/auth/verify-email`

**Request Body:**
```json
{
  "token": "email-verification-token"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Email verified successfully",
  "data": null
}
```

---

### Resend Verification Email
**API Name:** `POST /api/auth/resend-verification`

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Verification email sent successfully",
  "data": null
}
```

---

## User Profile Management Module

### Get User Profile
**API Name:** `GET /api/profile`

**Request Body:**
```
None (Requires Authentication Header: Bearer {accessToken})
```

**Response:**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "id": "clxyz123abc456",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "STUDENT",
    "phone": "+1234567890",
    "bio": "Software developer passionate about learning",
    "avatarUrl": "https://example.com/avatars/user.jpg",
    "dateOfBirth": "1990-01-15",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA"
    },
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-20T14:45:00.000Z"
  }
}
```

---

### Update User Profile
**API Name:** `PUT /api/profile`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "bio": "Updated bio information",
  "avatarUrl": "https://example.com/avatars/new-avatar.jpg",
  "dateOfBirth": "1990-01-15",
  "address": {
    "street": "456 Oak Avenue",
    "city": "Los Angeles",
    "state": "CA",
    "zipCode": "90001",
    "country": "USA"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "id": "clxyz123abc456",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "STUDENT",
    "phone": "+1234567890",
    "bio": "Updated bio information",
    "avatarUrl": "https://example.com/avatars/new-avatar.jpg",
    "dateOfBirth": "1990-01-15",
    "address": {
      "street": "456 Oak Avenue",
      "city": "Los Angeles",
      "state": "CA",
      "zipCode": "90001",
      "country": "USA"
    },
    "updatedAt": "2024-01-20T15:30:00.000Z"
  }
}
```

---

### Change Password
**API Name:** `POST /api/profile/change-password`

**Request Body:**
```json
{
  "currentPassword": "CurrentPassword123!",
  "newPassword": "NewSecurePassword123!",
  "confirmPassword": "NewSecurePassword123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password changed successfully",
  "data": null
}
```

---

### Update Email
**API Name:** `PUT /api/profile/email`

**Request Body:**
```json
{
  "newEmail": "newemail@example.com",
  "password": "CurrentPassword123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Email update request sent. Please verify your new email.",
  "data": null
}
```

---

### Upload Avatar
**API Name:** `POST /api/profile/avatar`

**Request Body:**
```
Content-Type: multipart/form-data
Form Data:
- file: (binary file - image)
```

**Response:**
```json
{
  "success": true,
  "message": "Avatar uploaded successfully",
  "data": {
    "avatarUrl": "https://example.com/avatars/uploaded-avatar.jpg"
  }
}
```

---

### Delete Account
**API Name:** `DELETE /api/profile`

**Request Body:**
```json
{
  "password": "CurrentPassword123!",
  "confirmDelete": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Account deleted successfully",
  "data": null
}
```

---

### Get User Activity/Stats
**API Name:** `GET /api/profile/stats`

**Request Body:**
```
None (Requires Authentication Header: Bearer {accessToken})
```

**Response:**
```json
{
  "success": true,
  "message": "User stats retrieved successfully",
  "data": {
    "totalCoursesEnrolled": 5,
    "coursesCompleted": 2,
    "coursesInProgress": 3,
    "totalHoursWatched": 45.5,
    "certificatesEarned": 2,
    "lastLoginAt": "2024-01-20T10:30:00.000Z"
  }
}
```

---

## Error Responses

All endpoints may return the following error responses:

**400 Bad Request:**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Email must be a valid email address"
    }
  ]
}
```

**401 Unauthorized:**
```json
{
  "success": false,
  "message": "Unauthorized. Please provide a valid token.",
  "data": null
}
```

**404 Not Found:**
```json
{
  "success": false,
  "message": "Resource not found",
  "data": null
}
```

**409 Conflict:**
```json
{
  "success": false,
  "message": "Email already exists",
  "data": null
}
```

**500 Internal Server Error:**
```json
{
  "success": false,
  "message": "Internal server error",
  "data": null
}
```

