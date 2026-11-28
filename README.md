# 🚀 Task Manager | PERN Stack

A full-stack Task Manager application built using the **PERN stack (PostgreSQL, Express.js, React.js, and Node.js)**. It allows users to create, manage, update, delete, filter, and organize tasks through a responsive and interactive interface.

## ✨ Features

### Task Management
- Create new tasks.
- View all tasks.
- Update existing tasks.
- Delete tasks with a confirmation dialog.
- Mark tasks as completed using a checkbox or double-click.

### Task Organization
- Manage task statuses:
  - Pending
  - In Progress
  - Completed
- Assign due dates to tasks.
- Filter tasks by status and due date.
- Sort tasks by title, due date, and creation date.

### User Interface
- Responsive design for desktop and mobile.
- Reusable React components.
- Controlled form inputs.
- Form validation and error messages.
- Interactive task management interface.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| PostgreSQL | Database |
| Express.js | Backend framework |
| React.js | Frontend library |
| Node.js | JavaScript runtime |
| Tailwind CSS | Styling |
| JavaScript | Application logic |
| Lucide React | Icons |

## 📁 Project Structure

```text
task_manager/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── db.js
│   ├── server.js
│   └── task_manager.sql
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd task_manager
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Configure your PostgreSQL database and create a `.env` file with the required database credentials.

Run the SQL script provided in `task_manager.sql` to create the database tables.

Start the backend:

```bash
npm run dev
```

### 3. Set Up the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🔗 API Endpoints

Base URL: `http://localhost:5000/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get a task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| PATCH | `/tasks/:id` | Partially update a task |
| DELETE | `/tasks/:id` | Delete a task |

## 🧠 What I Learned

- Building RESTful APIs using Express.js.
- Connecting React applications with backend APIs.
- Performing CRUD operations with PostgreSQL.
- Using middleware for request validation.
- Writing dynamic SQL queries.
- Managing React state and reusable components.
- Implementing filtering and sorting functionality.
- Handling API errors and form validation.
- Structuring a full-stack application.

## 🚀 Future Improvements

- User authentication and authorization.
- Individual task management for different users.
- Task priority levels.
- Dashboard with task statistics.
- Deployment and live hosting.

## 👩‍💻 Author

**Maryam Aslam**

If you find this project useful or have suggestions for improvement, feel free to explore the repository and share your feedback.