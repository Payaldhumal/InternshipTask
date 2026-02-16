# Internship Task Submission

Full-stack assignment implementation for a scalable REST API with authentication, role-based access, task CRUD, API docs, and React frontend integration.

## Assignment Task Description
Build a scalable REST API with authentication and role-based access, and a basic frontend UI to test all APIs.

### Core Backend Tasks
- User registration and login with password hashing and JWT
- Role-based access control (`user` and `admin`)
- CRUD APIs for a secondary entity (`tasks`)
- API versioning, input validation, and error handling
- API documentation using Swagger/Postman
- Database schema using MongoDB

### Core Frontend Tasks
- Build a simple React UI to:
  - Register and log in users
  - Access a protected dashboard using JWT
  - Perform task CRUD operations
  - Show success/error messages from API responses

### Security and Scalability Goals
- Secure JWT handling
- Input sanitization and validation
- Scalable, modular project structure
- Optional deployment-readiness additions (Docker, caching readiness)

### Deliverables
- GitHub-hosted backend project with setup docs
- Working auth and task CRUD APIs
- Frontend integrated with backend APIs
- Swagger and Postman API documentation
- Short scalability note

## Project Structure
- `backend/` Express + MongoDB API
- `frontend/` React (Vite) client

## Implemented Requirements
- User registration and login with bcrypt hashing + JWT
- Role-based access (`user` vs `admin`)
- CRUD APIs for tasks
- API versioning (`/api/v1`)
- Validation and centralized error handling
- Swagger documentation (`/api-docs`)
- Postman collection (`backend/postman/InternshipTask.postman_collection.json`)
- Basic frontend for register/login/protected dashboard/task CRUD
- Security-focused updates:
  - JWT auth middleware with strict bearer validation
  - Input validation/sanitization with `express-validator`
  - Update whitelist to prevent mass assignment
- Scalability notes included in `backend/README.md`

## Quick Start
1. Backend:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
2. Frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Default URLs
- Backend base: `http://localhost:5000/api/v1`
- Swagger: `http://localhost:5000/api-docs`
- Frontend: `http://localhost:5173`

## Admin Role Setup
Set admin values in `backend/.env`, then run:
```bash
cd backend
npm run seed:admin
```

## Scalability Note (Short)
- Stateless JWT auth enables horizontal scaling.
- Modular route/model/middleware layout supports adding modules cleanly.
- Redis can be introduced for caching hot reads.
- Dockerized deployment + load balancing can be added for production growth.
