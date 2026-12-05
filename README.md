Student Skill & Project Tracker

About the Project

Student Skill & Project Tracker is a MERN stack web application that helps students manage and showcase their academic and personal projects in one place.

Features

- Add new projects
- View all saved projects
- Edit existing projects
- Delete projects
- Store project details in MongoDB
- Add GitHub and live project links
- Responsive user interface

Technologies Used

- Frontend: React.js, HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB
- ODM: Mongoose
- Development Tool: Visual Studio Code

Project Structure

student-skill-project/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
├── frontend/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md

How to Run the Project

1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

2. Start the backend

cd backend
npm install

Create a ".env" file inside the backend folder:

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
PORT=5000

Run:

node server.js

3. Start the frontend

Open a new terminal:

cd frontend
npm install
npm run dev

Open the local URL displayed by Vite in your browser.

API Endpoints

Method| Endpoint| Description
GET| /api/projects| View all projects
POST| /api/projects| Add a project
PUT| /api/projects/:id| Update a project
DELETE| /api/projects/:id| Delete a project

Database

MongoDB is used to store project details permanently.

Author

Anika H P