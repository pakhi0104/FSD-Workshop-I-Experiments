# FSD Workshop-I Experiments

Lab experiments for Full Stack Development Workshop-I (25VA351), B.Tech III Semester, 2026-27.

## Experiments

| Exp | Title | Description |
|---|---|---|
| 1 | Events and Event Loop | Used EventEmitter for custom events and observed the order of nextTick, setTimeout and setImmediate. |
| 2 | File System CRUD | Created, read, updated and deleted a text file using the `fs` module. |
| 3 | HTTP Server | Built a "Hello World" server with a status code and response headers. |
| 4 | GraphQL API | Queried student data using a schema and resolvers with Express. |
| 5 | HTTP Routing | Handled GET, POST, PUT and DELETE using the built-in `http` module. |
| 6 | Express HTML Pages | Served Home, About and Contact pages with a 404 response for unknown routes. |
| 7 | MongoDB Setup | Created the `studentDB` database and `students` collection. |
| 8 | MongoDB CRUD | Inserted, queried, updated and deleted student records using mongosh. |
| 9 | Student REST API | Built CRUD endpoints with Express and Mongoose, tested in Postman. |
| 10 | Git and GitHub | Pushed a project to GitHub with a README and `.gitignore`. |
| 11 | <!-- add title --> | <!-- add short description --> |
| 12 | Student Management System | Full-stack app to add, view and delete students, deployed on Render. |

## Experiment 11: <!-- add title -->
<!-- add explanation here -->

- **Deployed link:** <!-- add link here -->

## Experiment 12: Student Management System
A full-stack web application for managing student records (roll number, name, age and branch).

- **Frontend:** A React (Vite) page with a form to add students and a list with a Delete button for each.
- **Backend:** An Express REST API that validates data and also supports updating records.
- **Database:** MongoDB Atlas stores the records, so they remain after a page refresh.
- **Deployment:** The frontend runs as a Render Static Site and the backend as a Render Web Service.

**API endpoints**

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | List students |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |
| GET | `/health` | Check that the server is running |

**Deployed links**
- **Frontend:** https://fsd-workshop-i-experiments-1.onrender.com/
- **Backend health check:** https://fsd-workshop-i-experiments-6den.onrender.com/health

## Technologies
Node.js, Express, GraphQL, MongoDB, Mongoose, React, Vite, Docker, Git, Render

## How to Run
Open an experiment's folder, run `npm install` if it has a `package.json`, then run its main file with `node`. Experiment 12 needs the backend and frontend running in separate terminals with `npm run dev`, plus their `.env` files.