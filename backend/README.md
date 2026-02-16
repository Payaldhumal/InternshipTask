# Internship Task Backend

Node.js + Express REST API with MongoDB, JWT auth, role-based access, task CRUD, API versioning, validation, error handling, and Swagger docs.

## Features
- User registration and login with `bcryptjs` password hashing
- JWT-based authentication
- Role-based access control (`user`, `admin`)
- Task CRUD APIs
- API versioning with `/api/v1`
- Request validation with `express-validator`
- Centralized error handling
- Swagger docs at `/api-docs`

## Tech Stack
- Node.js, Express
- MongoDB + Mongoose
- JWT (`jsonwebtoken`)
- Swagger (`swagger-jsdoc`, `swagger-ui-express`)

## Setup
1. Install backend dependencies:
   ```bash
   npm install
   ```
2. Create `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/internship_task
   JWT_SECRET=replace_with_strong_secret
   ADMIN_EMAIL=admin@example.com
   ADMIN_PASSWORD=password123
   ADMIN_USERNAME=admin
   ```
3. Start backend:
   ```bash
   npm run dev
   ```
4. (Optional, recommended) Seed an admin user:
   ```bash
   npm run seed:admin
   ```

## API Base URL
- `http://localhost:5000/api/v1`

## API Documentation
- Swagger UI: `http://localhost:5000/api-docs`
- Postman collection: `backend/postman/InternshipTask.postman_collection.json`

## Important Endpoints
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `GET /api/v1/tasks`
- `POST /api/v1/tasks`
- `PUT /api/v1/tasks/:id`
- `DELETE /api/v1/tasks/:id`
- `GET /api/v1/tasks/admin/all` (admin-only)

## Frontend Run (separate folder)
1. Go to `../frontend`
2. Install dependencies with `npm install`
3. Start with `npm run dev`
4. Open `http://localhost:5173`

## Docker (optional)
Build and run backend container:
```bash
docker build -t internship-task-backend .
docker run --env-file .env -p 5000:5000 internship-task-backend
```

## Scalability Note
- Modular route/model/middleware structure supports easy module expansion.
- Stateless JWT auth supports horizontal scaling behind a load balancer.
- Redis can be added for caching hot reads and rate-limit state.
- Docker + container orchestration can standardize deployment and scaling.
- For larger systems, split auth and task modules into separate services.
