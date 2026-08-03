# 🚀 Task Management CRUD API (SQLite Edition)

A complete RESTful API built with Node.js and Express for managing tasks. This project is part of the Week 3 backend development track for my Flyrank Internship, upgrading our previous in-memory task list to a persistent SQLite database. It demonstrates core CRUD operations, input validation, and interactive documentation using Swagger UI.

## 💾 Database Architecture

*   **Why SQLite?** I chose SQLite because it is a serverless, zero-configuration database that lives entirely in a single file. It is extremely lightweight, requires no external background processes, and ensures our data survives server restarts perfectly.
*   **Database Location:** The database file is named `tasks.db`. It is created automatically the first time the server runs and seeds 3 initial tasks if the table is empty. It is added to `.gitignore` so that every new clone starts with a fresh slate.

## ⚙️ Installation & Running

To run this API on your local machine, follow these steps:

1. **Clone the repository and install dependencies:**
   ```bash
   npm install express better-sqlite3 swagger-ui-express nodemon
   ```
   
2. **Run the server:**
   ```bash
   node index.js
   ```

## 📁 Project Structure

- `index.js`: The main server file containing all endpoints, middleware, and Swagger configuration.
- `tasks.db`: The auto-generated SQLite database file (created on first run).
- `openapi.json`: The complete OpenAPI specification file defining all API endpoints, request/response schemas, and validation rules.

## 📍 Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Root/Home endpoint with a welcome message. |
| GET | `/tasks` | Retrieves the full list of tasks. |
| POST | `/tasks` | Creates a new task. Requires a JSON body with a `title`.
| GET | `/tasks/:id` | Retrieves a single task by its ID. |
| PUT | `/tasks/:id` | Updates an existing task by its ID. Can update `title` and/or `done` status.
| DELETE | `/tasks/:id` | Deletes a task by its ID. |
| GET | `/docs` | Interactive Swagger UI for API exploration and testing. |

## 🏗️ Features
- **Database Persistence**: Data outlives server restarts thanks to better-sqlite3.

- **Parameterized Queries**: Secure SQL execution preventing SQL injection attacks.

- **Auto-Seeding**: Injects 3 initial sample tasks automatically upon table creation.

- **CRUD Operations**: Full support for Create, Read, Update, and Delete operations.

- **Error Handling**: Custom error messages for 400 (Bad Request) and 404 (Not Found) scenarios.

- **Interactive Documentation**: Built-in Swagger UI for easy API testing and exploration.

### 🔍 Manual SQL Query Example
During the manual database exploration stage, I executed the following query directly in DB Browser to fetch only the tasks that have been marked as completed:
```bash
    SELECT * FROM tasks WHERE done = 1;
```

## Screenshot of Swagger UI

![Swagger UI](swagger-screenshot.png)

### Database Schema Screenshot
![Database Schema](db-screen.png)

## 💻 Sample curl Output
```bash
E:\First CRUD API>curl.exe -i http://localhost:3000/tasks/1
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 44
ETag: W/"2c-ycfUa1Y2nX8g8wwBBbM5EnX+tro"
Date: Thu, 30 Jul 2026 10:36:12 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":1,"title":"Buy Grossary","done":false}
   ```

📖 Swagger UI Documentation
Interactive API documentation is available via Swagger UI. You can test the full CRUD cycle directly from your browser without using terminal commands.

Run the server and visit: http://localhost:3000/docs

Developed as part of the Backend Track - Week 3 (Persistence).

## 📝 License

ISC