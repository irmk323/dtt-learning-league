# Learning League — Book Club App

Spring Boot + React + PostgreSQL book reading progress tracker.

## Quick Start

### 1. Start PostgreSQL
```bash
docker-compose up -d
```

### 2. Start backend
```bash
cd backend
./mvnw spring-boot:run
# Runs on http://localhost:8080
```

### 3. Start frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

Open http://localhost:5173, register an account, and start tracking!

## Features

- **User registration & login** (JWT auth)
- **Progress Leaderboard** — horizontal chapter-by-chapter bar chart for all members
- **Progress slider** — drag to update which chapter you've finished
- **Discussion tab** (placeholder, ready to extend)

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/progress/leaderboard/1` | Yes | All users' progress |
| GET | `/api/progress/me/1` | Yes | Your own progress |
| PUT | `/api/progress` | Yes | Update chapter progress |

## Tech Stack

- **Backend**: Spring Boot 3.2, Spring Security (JWT), Spring Data JPA, PostgreSQL
- **Frontend**: React 18, React Router 6, Vite, CSS Modules, Axios
