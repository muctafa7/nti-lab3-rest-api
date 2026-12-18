# NTI Lab 3 - Express + MongoDB REST API

A REST API for users and to-dos on Express and MongoDB (Mongoose). Every todo belongs to a user through `userId`, which references the `User` model. Built as Lab 3 of the Node.js part of the NTI MEAN-stack course (Benha).

## Stack

Node.js, Express 5 (ES modules), MongoDB with Mongoose, dotenv. Tested with Postman, collections checked in MongoDB Compass.

## Files

| File | What it does |
| --- | --- |
| `index.js` | The app: `express.json()`, mounts the routers, connects to MongoDB, then listens. |
| `config/db.js` | Mongoose connection using `MONGODB_URI`. |
| `models/User.js` | `username` (unique), `password`, `firstName`, `lastName`, `dob`. |
| `models/Todo.js` | `userId` (ref `User`), `title`, `status`. |
| `controllers/userController.js` | Create, list, update, delete users. |
| `controllers/todoController.js` | Create, list, update, delete todos; the todos of one user; `status` filter; `limit` and `skip`. |
| `routes/userRoutes.js` | The `/users` routes. |
| `routes/todoRoutes.js` | The `/todos` routes and `/users/:userId/todos`. |
| `.env.example` | The two variables it needs. Copy it to `.env`. |

## Routes

| Method and route | What it does |
| --- | --- |
| `POST /users` | Create a user. |
| `GET /users` | List users (the password is not returned). |
| `PATCH /users/:id` | Update a user. |
| `DELETE /users/:id` | Delete a user. |
| `POST /todos` | Create a todo for a user (`userId` in the body). |
| `GET /todos` | List todos. Supports `?status=`, `?limit=`, `?skip=`. |
| `GET /users/:userId/todos` | All the todos of one user. |
| `PATCH /todos/:id` | Update a todo. |
| `DELETE /todos/:id` | Delete a todo. |

Status codes used: `200`, `201` created, `400` invalid input or invalid id, `404` not found, `409` username already exists.

## Run

```
npm install
cp .env.example .env      # then put your own connection string in MONGODB_URI
npm start                 # or: npm run dev (nodemon)
```

The server listens on http://localhost:4000 (or `PORT` from `.env`). Send the requests from Postman; the collections show up in MongoDB Compass.

## Example requests

```bash
# create a user
curl -X POST http://localhost:4000/users \
  -H "Content-Type: application/json" \
  -d '{"username":"mustafa","password":"123456","firstName":"Mustafa","lastName":"Farag"}'

# create a todo for that user
curl -X POST http://localhost:4000/todos \
  -H "Content-Type: application/json" \
  -d '{"userId":"<user _id>","title":"Study Mongoose","status":"to-do"}'

# filter and paginate
curl "http://localhost:4000/todos?status=to-do&limit=5&skip=0"
curl "http://localhost:4000/users/<user _id>/todos"
```
