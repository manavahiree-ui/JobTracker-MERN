# JobTrack — Job Application Management System (MERN Stack)

A full-stack **Job Application Management System** built with **MongoDB, Express.js, React (Vite), and Node.js**. JobTrack helps job seekers organize applications across stages (`Applied`, `Interview`, `Selected`, `Rejected`), monitor real-time pipeline metrics, and search or filter entries effortlessly.

Built as part of the **Software Developer Intern Technical Assessment** for **Frigga Cloud**.

---

## Features

- **Full CRUD Operations:** Add, view, update, and delete job applications with instant UI synchronization.
- **Real-Time Dashboard Statistics:** Live summary cards tracking Total, Applied, Interview, Selected, and Rejected counts.
- **Search & Status Filtering:** Case-insensitive search across company names and job titles combined with status-based filtering.
- **Schema Validation & Error Handling:** Server-side Mongoose validation (`required`, `enum`, `trim`) paired with clear HTTP status codes (`200`, `201`, `400`, `404`, `500`) and user-friendly frontend error banners.
- **Modular Service Architecture:** Clean separation between database models, Express route controllers, and a dedicated Axios API client layer on the frontend.

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React (Vite), Axios, CSS3 | Component-based UI, state management (`useState`, `useEffect`), REST client |
| **Backend** | Node.js, Express.js, CORS, dotenv | RESTful API routing, middleware, environment configuration |
| **Database** | MongoDB Atlas, Mongoose ODM | Cloud NoSQL storage, schema modeling, and input validation |
| **Tools** | VS Code, Code0 Extension, Postman, Git | AI-assisted code review, API endpoint testing, version control |

---

## Project Architecture

```text
JobTracker/
├── backend/
│   ├── models/
│   │   └── JobApplication.js   # Mongoose schema & validation rules
│   ├── Routes/
│   │   └── jobRoutes.js        # REST API endpoints (CRUD, search/filter, stats)
│   ├── .env                    # Environment variables (excluded from Git)
│   ├── package.json
│   └── Server.js               # Express app setup, middleware, MongoDB connection
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── jobApi.js       # Centralized Axios HTTP service layer
│   │   ├── App.jsx             # Main dashboard, form, search/filter, and table UI
│   │   ├── App.css             # Responsive styling and status badges
│   │   └── main.jsx            # React DOM entry point
│   └── package.json
├── screenshots/                # Application, Postman, and Code0 screenshots
├── .gitignore
└── ReadMe.md

---

## Screenshots

### Dashboard Overview & Application Form
![JobTrack Dashboard Overview](screenshots/Dashboard.png)

### Applications Table, Search & Status Filters
![JobTrack Applications Table](screenshots/Dashboardd.png)

### REST API Verification (Postman)
![Postman API Testing](screenshots/Postman.png)

### Code0 (CodeZero) AI Development Workflow
![Code0 Schema Validation Review](screenshots/code0-review.jpg)
![Code0 API Service Layer Review](screenshots/code0.jpg)
