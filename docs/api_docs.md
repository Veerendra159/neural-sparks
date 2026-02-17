# API Documentation

This document contains various API endpoints available in the application.

## Endpoints

### 1. User Registration
- **URL:** `/api/register`
- **Method:** `POST`
- **Description:** Registers a new user in the system.
- **Request Body:**
  ```json
  {
    "username": "string",
    "password": "string",
    "email": "string"
  }