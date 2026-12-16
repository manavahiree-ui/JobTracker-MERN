# JobTrack

A full-stack job application tracker built with the MERN stack (MongoDB, Express, React, Node.js). Keeps track of where I've applied, interview stages, and basic stats without needing a messy spreadsheet.

Built for the Frigga Cloud Software Developer Intern technical assessment.

## What it does

- Add, edit, and delete job applications (`Applied`, `Interview`, `Selected`, `Rejected`)
- Live count cards at the top showing total applications and status breakdown
- Search by company name or role, plus filter by application status
- Input validation on the backend so empty fields or invalid statuses get rejected cleanly

## Tech Stack

- **Frontend:** React (Vite), Axios, CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas (Mongoose)

## Folder Structure

```text
JobTracker/
├── backend/
│   ├── models/JobApplication.js
│   ├── Routes/jobRoutes.js
│   └── Server.js
├── frontend/
│   └── src/
│       ├── api/jobApi.js
│       ├── App.jsx
│       └── App.css
└── screenshots/
