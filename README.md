# TaskFlow — MERN Task Management App

TaskFlow is a full-stack task management application built using the MERN stack. It provides a clean dashboard to create, organize, track, and manage daily tasks.

## Features

- **Dashboard:** View task statistics and an overview of your tasks.
- **Task Management:** Create, edit, and delete tasks.
- **Task Status:** Organize tasks into Pending, In Progress, and Completed.
- **Priority Management:** Assign Low, Medium, or High priority.
- **Due Dates:** Set deadlines for individual tasks.
- **Search:** Find tasks using their titles.
- **Filtering:** Filter tasks by their current status.
- **Database Integration:** Store task information using MongoDB.
- **Responsive Interface:** Clean and organized user interface.

## Screenshots

### Dashboard
![TaskFlow Dashboard](screenshots/dashboard.png)

### Create New Task
![Create Task](screenshots/create-task.png)

### Edit Task
![Edit Task](screenshots/edit-task.png)

### Task List and Filters
![Task List](screenshots/task-list.png)

## Technology Stack

**Frontend**
- React.js
- Vite
- CSS
- Axios
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS

## Project Structure

```text
TaskFlow/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── services/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── screenshots/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/shady-me/TaskFlow.git
cd TaskFlow
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development
```

Replace the MongoDB placeholder with your own connection string. Never commit your actual `.env` file.

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5001`

### 3. Configure the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5001/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all tasks |
| GET | `/:id` | Retrieve a task by ID |
| POST | `/` | Create a new task |
| PUT | `/:id` | Update an existing task |
| DELETE | `/:id` | Delete a task |

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `NODE_ENV` | Application environment |

## Future Improvements

- User authentication and authorization
- Individual user task dashboards
- Task reminders and notifications
- Advanced sorting and filtering
- Deployment with a production database

## Author

**Abhishek Rakhonde**

GitHub: [shady-me](https://github.com/shady-me)

## Repository

[View TaskFlow on GitHub](https://github.com/shady-me/TaskFlow)

---

Built as a full-stack MERN application to practice frontend development, REST API design, backend development, and database integration.