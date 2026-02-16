# Internship Task Frontend

This is a simple React frontend for the Internship Task backend. It allows users to register, log in, and perform CRUD operations on tasks.

## Features
- User registration and login
- JWT-based authentication with protected dashboard
- Dashboard for full task CRUD (create, list, edit, delete)
- Session persistence with localStorage
- Logout support
- Error/success messages from API responses

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. The app will run at [http://localhost:5173](http://localhost:5173) by default.

## Configuration
- Optional `.env` in frontend root:
  ```env
  VITE_API_BASE_URL=http://localhost:5000/api/v1
  ```

---

**Note:** This is a basic UI for demonstration and testing purposes.
