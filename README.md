# Student Management App (React + Express + MongoDB Atlas)

## What you get
- `backend/` - Node + Express API that connects to MongoDB Atlas
- `frontend/` - React app (Axios) that posts student records (name, email, course)

## Quick setup

### Backend
1. Open `backend/.env.example` and copy as `.env`. Set `MONGO_URI` to your MongoDB Atlas connection string.
2. Install dependencies and start:
   ```bash
   cd backend
   npm install
   npm start
   ```
   Server will run on port 5000 by default.

### Frontend
1. Open `frontend/.env.example` and copy as `.env` (optional). Default API url is `http://localhost:5000`.
2. Install dependencies and start:
   ```bash
   cd frontend
   npm install
   npm start
   ```
   React dev server will run on port 3000.

## Notes
- This project is intentionally minimal to be easy to run and understand.
- For production, add validation, CORS restrictions, proper error handling and security (rate-limiting, helmet, environment secrets).
