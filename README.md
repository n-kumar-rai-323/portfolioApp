# Portfolio App

A modern portfolio web application built with the MERN stack.

## Features

- Landing page with hero, about, skills, projects, experience, education, contact
- Admin dashboard to manage projects, skills, experience, education, and messages
- JWT authentication with protected admin routes
- MongoDB data store with Mongoose models
- Responsive design with Tailwind CSS and dark/light mode
- Docker support with `docker-compose`

## Structure

- `client/` — React + Vite frontend
- `server/` — Express API backend
- `docker-compose.yml` — local development with MongoDB, server, client

## Quick Start

1. Install dependencies for both packages
   - `cd server && npm install`
   - `cd client && npm install`

2. Create environment variables
   - Copy `server/.env.example` to `server/.env`
   - Update `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`

3. Start locally
   - `cd server && npm run dev`
   - `cd client && npm run dev`

4. Docker
   - `docker-compose up --build`

## API Endpoints

- `POST /api/auth/login`
- `GET /api/projects`
- `POST /api/projects`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`
- `GET /api/skills`
- `POST /api/skills`
- `PUT /api/skills/:id`
- `DELETE /api/skills/:id`
- `GET /api/experience`
- `POST /api/experience`
- `PUT /api/experience/:id`
- `DELETE /api/experience/:id`
- `GET /api/education`
- `POST /api/education`
- `PUT /api/education/:id`
- `DELETE /api/education/:id`
- `POST /api/contact`
- `GET /api/contact`

## Admin Dashboard

- `/admin/login`
- `/admin/dashboard`
- Manage CRUD operations for projects, skills, experience, education, messages

## Notes

- The admin account is configured through environment variables.
- Production builds should use environment variables and host secure JWT secrets.
