# Crowdfunding & Startup Investment App (Exercise 8)

This is a simple Node.js + Express server with MongoDB (Mongoose) for Exercise 8.

## Features
- Create (insert) projects
- List (fetch) projects
- Delete projects
- Simple frontend (static HTML + JS) to interact with API

## Setup
1. Copy `.env.example` to `.env` and set `MONGODB_URI` to your MongoDB connection string.

2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
# development (auto-restart)
npm run dev

# production
npm start
```

4. Open the frontend: http://localhost:5000/

## Notes
- This project uses a single collection `projects` with fields: title, description, goal, raised, createdAt.
- For production, secure your .env and use a real MongoDB Atlas connection string.
