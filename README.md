# Blog Platform with Comments

Full-stack blog app built with MERN (MongoDB, Express, React, Node.js).

## Features
- User registration, login, logout (JWT auth)
- Create, edit, delete blog posts (only your own)
- Comment on any post (logged-in users)
- RESTful API backend
- MongoDB database

---

## Prerequisites
Install these before starting:
1. **Node.js** — https://nodejs.org (v18 or above)
2. **MongoDB** — https://www.mongodb.com/try/download/community (or use free MongoDB Atlas cloud)

---

## Setup & Run

### Step 1 — Start MongoDB
If installed locally, open a terminal and run:
```
mongod
```
Or use MongoDB Atlas (cloud) — paste your connection string in `backend/.env` as MONGO_URI.

---

### Step 2 — Start the Backend
Open a terminal in the `backend/` folder:
```bash
cd backend
npm install
npm run dev
```
Backend will run on http://localhost:5000

---

### Step 3 — Start the Frontend
Open a SECOND terminal in the `frontend/` folder:
```bash
cd frontend
npm install
npm start
```
Frontend will open at http://localhost:3000

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |

### Posts
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/posts | Get all posts |
| GET | /api/posts/:id | Get single post |
| POST | /api/posts | Create post (auth) |
| PUT | /api/posts/:id | Update post (author only) |
| DELETE | /api/posts/:id | Delete post (author only) |

### Comments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/comments/:postId | Get comments for post |
| POST | /api/comments/:postId | Add comment (auth) |
| DELETE | /api/comments/:id | Delete comment (author only) |

---

## Project Structure
```
blog-platform/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   └── Comment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── posts.js
│   │   └── comments.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── context/AuthContext.js
    │   ├── components/Navbar.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── PostDetail.js
    │   │   ├── CreatePost.js
    │   │   └── EditPost.js
    │   ├── App.js
    │   ├── App.css
    │   ├── api.js
    │   └── index.js
    └── package.json
```
