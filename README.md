# Placement Application Tracker

## About the Project

The Placement Application Tracker is a web application developed to make it easier for students to keep track of their job and internship applications.

While applying to different companies, it can become difficult to remember which positions we applied for, what stage of the selection process we are in, and other application details. This project provides a single place to manage all that information.

## Features

- **Add Applications:** Enter the company name, job role, application date, current status, and notes.
- **Update Applications:** Edit the details whenever there is a change in an application.
- **Delete Applications:** Remove applications that are no longer needed.
- **Search:** Find applications using the company name or job role.
- **Filter:** View applications based on their current status.
- **Dashboard:** Get a quick overview of total applications, applied positions, interviews, and selections.

## Application Screenshot

![Placement Application Tracker Dashboard](screenshots/dashboard.png)

## Application Screenshots

### Dashboard

![Placement Application Tracker Dashboard](screenshots/dashboard.png)

### Application Management

![Application Management](screenshots/application-management.png)

## Technologies Used

- **Frontend:** React, HTML, CSS, JavaScript
- **Backend:** Node.js and Express.js
- **Database:** MongoDB Atlas
- **Development Tools:** VS Code, Code0, Git and GitHub

## Project Structure

```text
Placement-Application-Tracker/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── .oxlintrc.json
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── screenshots/
│   ├── dashboard.png
│   └── application-management.png
│
├── .gitignore
└── README.md
```
## How to Run the Project

### Requirements

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Download the project

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Placement-Application-Tracker
```

### 2. Start the backend

Open a terminal and run:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your MongoDB connection details:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the backend server:

```bash
node server.js
```

### 3. Start the frontend

Open another terminal and run:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in the terminal to use the application.

## Testing

I tested the main features of the application to make sure they work as expected.

- Added a sample job application and checked whether it was saved.
- Updated the job role and application status.
- Used the search option to find an application.
- Checked the status filter.
- Deleted an application and verified that the dashboard statistics were updated.
- Checked the connection between the backend and MongoDB Atlas.

## Code0 Assistance

During development, I used Code0 to assist with selected implementation and code-review tasks. I independently checked the suggestions and verified the application by running and testing it.

The following activities were completed:

1. **Backend setup:** Used Code0 to understand the Express backend structure and server configuration. Independently verified that the backend connected to MongoDB and started successfully.

2. **Mongoose model review:** Used Code0 to review the Application schema, including required fields, data types, allowed status values, defaults, and timestamps. Compared its explanation with the actual model code.

3. **Frontend code review:** Used Code0 to review the React application, including CRUD operations, search, status filtering, dashboard statistics, and frontend-backend API communication. Independently verified the main application features by testing them in the browser.

Code0 was used as a development assistant, while I reviewed the suggestions and tested the application functionality.

## Future Improvements

There are a few features I would like to add in future versions:

- User registration and login.
- Separate application records for each user.
- Email reminders for interviews and deadlines.
- Resume uploads.
- Deployment so that students can access the application online.

## Author

Developed as a full-stack MERN stack project.