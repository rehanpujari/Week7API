# To-Do List REST API

A simple REST API for a collaborative to-do list, built with **Node.js**, **Express 5** and **MongoDB (Mongoose)**.

## Endpoints

| Method | Path | What it does | Success | Errors |
| --- | --- | --- | --- | --- |
| POST | `/api/tasks` | Create a task | 201 + task | 400 |
| GET | `/api/tasks` | All tasks (`?completed=true` or `false` to filter) | 200 + array | 400 |
| GET | `/api/tasks/:id` | One task | 200 + task | 404 |
| PATCH | `/api/tasks/:id` | Update a task | 200 + task | 400, 404 |
| DELETE | `/api/tasks/:id` | Delete a task | 204 | 404 |

Unexpected failures (for example the database going down) return `500 {"error":"Internal Server Error"}` with no stack trace.

### Task fields

| Field | Type | Rules |
| --- | --- | --- |
| `_id` | ObjectId | generated automatically |
| `title` | String | required, trimmed, max 100 characters |
| `description` | String | optional |
| `isCompleted` | Boolean | defaults to `false` |
| `dueDate` | Date | optional |
| `createdAt`, `updatedAt` | Date | automatic |

## Database setup

You need a MongoDB database. Choose one:

- **MongoDB Atlas (free cloud):** create a free cluster, add a database user, allow your IP under *Network Access*, click *Connect, Drivers*, and copy the connection string.
- **Local MongoDB:** install MongoDB Community Server and use `mongodb://127.0.0.1:27017/todo-api`.

## Environment variables

Create a file named `.env` in the project root (copy `.env.example`):

```
MONGODB_URI=mongodb://127.0.0.1:27017/todo-api
PORT=3000
```

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | Connection string for your MongoDB database (required) |
| `PORT` | Port for the server (optional, default 3000) |

`.env` is listed in `.gitignore`, so your password is never committed. Only commit `.env.example`, with placeholders.

## Run it

Requires Node.js 20.6 or newer (for `--env-file`).

```bash
npm install
npm run seed     # optional: adds 3 sample tasks
npm start        # or: npm run dev
```

You should see:

```
Connected to MongoDB: todo-api
Server is running on http://localhost:3000
```

## Try the endpoints

Open `request.http` in VS Code (REST Client extension) and click **Send Request** above each request, in order. The *CREATE* request saves the new task's id for the later requests.

## Project structure

```
server.js          app setup, JSON middleware, 404 and global error handler
db.js              connects to MongoDB
models/Task.js     Task schema
routes/tasks.js    the five endpoints
seed.js            sample data
request.http       sample requests for every endpoint
```
