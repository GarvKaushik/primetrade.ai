# Full-Stack Authentication Dashboard

A scalable full-stack web application built with React.js and Node.js that demonstrates secure authentication, protected routes, and CRUD operations with a clean dashboard UI.

---

## 🚀 Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (JSON Web Tokens)
- bcrypt for password hashing

---

## 📂 Project Structure

├── client/ # React frontend
│ ├── src/
│ ├── .env.example
│ └── package.json
│
├── server/ # Node.js backend
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ ├── .env.example
│ └── server.js


---

## 🔐 Authentication Features

- User **registration**
- User **login**
- JWT-based authentication
- Protected routes using JWT middleware
- Secure password hashing with bcrypt
- Logout by clearing JWT on the client

Authentication state is handled on the frontend using a protected routing mechanism and Axios interceptors.

---

## 📊 Dashboard Features

After login, users are redirected to a protected dashboard that includes:

- Create a task
- View all tasks (user-specific)
- Delete tasks
- Responsive and clean UI using Tailwind CSS
- Real-time UI updates after CRUD operations

Each user can only access their own data, enforced at the backend.

---

## 🔗 API Endpoints

### Authentication
| Method | Endpoint | Description |
|------|---------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |

### Tasks (Protected)
| Method | Endpoint | Description |
|------|---------|-------------|
| GET | `/api/tasks` | Fetch user tasks |
| POST | `/api/tasks` | Create a new task |
| DELETE | `/api/tasks/:id` | Delete a task |

All protected routes require:
Authorization: Bearer <JWT_TOKEN>

---
## 🧪 API Testing

All APIs were tested using Postman.

You can test the APIs by:
1. Registering a user
2. Logging in to receive a JWT
3. Using the JWT in the `Authorization` header for protected routes

---

## ⚙️ Environment Variables

### Backend (`server/.env.example`)
```env
MONGO_URI=
JWT_SECRET=
PORT=
```
### Frontend (client/.env.example)
```env
VITE_BACKEND_URI=http://localhost:5000
```
## Run the project locally
cd server
npm install
npm run dev

## Scalability & Production Considerations

To scale this application for production:

---Frontend

1.Use environment-specific API URLs
2.Code splitting and lazy loading
3.Deploy via CDN (Vercel / Netlify)

---Backend

1.Deploy backend independently (AWS / Render / Railway)
2.Use HTTPS and HttpOnly cookies for JWT
3.Add rate limiting and request validation
4.Implement role-based access control (RBAC)

---Infrastructure

1.Dockerize services
2.CI/CD pipelines
3.Centralized logging & monitoring
4.Database indexing and caching (Redis)

The project is modular and designed to scale with minimal refactoring.

