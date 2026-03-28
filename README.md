# Intern Assignment - Full Stack MERN App

This repository contains the backend and frontend code for the Backend Developer intern assignment.
It demonstrates a scalable REST API with authentication, role-based access control, and a modern React frontend.

## Features Let's Dive In!

### Backend (Node.js, Express, MongoDB)
- **Authentication**: JWT-based login and registration with Bcrypt password hashing.
- **Roles**: Distinct `user` and `admin` roles.
- **Secondary Entity (Tasks)**: CRUD operations on tasks. Users can only fetch/modify their own tasks, while Admins have full access.
- **Validation**: Zod schema validation applied via middleware.
- **Documentation**: Integrated Swagger API docs available at `/api-docs`.

### Frontend (React, Vite, TypeScript)
- **Aesthetic**: Modern, dark-themed, glassmorphism design approach using Vanilla CSS.
- **State Management**: React Context API for managing the authentication state.
- **HTTP Client**: Axios with interceptors to automatically embed the JWT token.
- **Routing**: Protected routes via `react-router-dom`.

## Getting Started

### Prerequisites
Make sure you have Docker and Docker Compose installed on your machine.
If you prefer running without Docker, you will need Node.js and a running local or remote MongoDB instance.

### Running with Docker (Recommended)
1. Open up your terminal in this repository.
2. Run the following command to build and attach containers:
```bash
docker-compose up --build
```
3. Once running, you can access:
   - **Frontend UI**: `http://localhost:80` (or `http://localhost`)
   - **Backend API**: `http://localhost:5000/api/v1`
   - **Swagger Docs**: `http://localhost:5000/api-docs`

### Running without Docker
**Backend**
1. `cd backend`
2. `npm install`
3. Setup your `.env` file (e.g. `PORT=5000`, `MONGO_URI=your_string`, `JWT_SECRET=your_secret`)
4. `npm run dev`

**Frontend**
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## Available API Endpoints
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/tasks` (Protected & Role-based)
- `POST /api/v1/tasks` (Protected)
- `PUT /api/v1/tasks/:id` (Protected)
- `DELETE /api/v1/tasks/:id` (Protected)

Check out the Swagger documentation locally at `/api-docs` for full details.
