# TaskFlow — MERN Task Management Application

A full-stack task management application built using the MERN stack. TaskFlow helps users create, organize, track, and manage daily tasks through a clean and responsive dashboard.

## Features

- **Dashboard:** View total, pending, in-progress, and completed tasks.
- **Task Management:** Create, view, edit, and delete tasks.
- **Status Tracking:** Move tasks between Pending, In Progress, and Completed.
- **Priority Management:** Assign Low, Medium, or High priority.
- **Due Dates:** Set and view task deadlines.
- **Search:** Find tasks using keywords.
- **Filtering:** Filter tasks by status.
- **Database Persistence:** Store tasks in MongoDB.
- **Validation and Error Handling:** Handle invalid input and API errors.
- **Responsive Interface:** Use the application across different screen sizes.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Styling | CSS |
| Icons | Lucide React |
| API Requests | Axios |
| Backend | Node.js |
| Server Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Version Control | Git and GitHub |

## Project Structure

```text
taskflow/
├── client/
│   └── src/
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env.example
│   └── server.js
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Node.js (version 24 recommended for this project)
- npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd taskflow
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory.

Add:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development
```

Replace the MongoDB placeholder with your own connection string.

Never commit your `.env` file or expose database credentials.

### 4. Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5001`

### 5. Install frontend dependencies

Open a second terminal:

```bash
cd taskflow/client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the Vite URL displayed in your terminal. The default is:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5001/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Supported Task Fields

- `title`
- `description`
- `status`
- `priority`
- `dueDate`

### Supported Status Values

- Pending
- In Progress
- Completed

### Supported Priority Values

- Low
- Medium
- High

## Database

TaskFlow uses MongoDB with Mongoose to store task information.

The task schema includes validation, default values, and automatic creation and update timestamps.

## Screenshots

Screenshots of the completed application will be added here.

## Development Tools and AI Assistance

ChatGPT was used to assist with development planning, code explanations, debugging, and documentation.

Code0 usage will be documented separately after completing and verifying the actual Code0 development activities.

## Future Improvements

- User authentication and authorization
- Individual user task management
- Deployment with a live database
- Task sorting and advanced filtering
- Improved dashboard analytics

## Author

**Abhishek Rakhonde**

GitHub: https://github.com/shady-me
