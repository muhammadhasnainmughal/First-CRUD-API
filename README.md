# 🚀 Task Management CRUD API (PostgreSQL & Docker Edition)

A complete RESTful API built with Node.js and Express for managing tasks. This project is part of the backend development track for my FlyRank Internship, upgrading our previous SQLite database to a robust, containerized PostgreSQL environment using Docker and Docker Compose. It demonstrates core CRUD operations, Docker networking, and interactive documentation using Swagger UI.

## 💾 Database Architecture

*   **Why PostgreSQL & Docker?** Transitioning to PostgreSQL provides a production-ready, highly scalable relational database. By containerizing both the Node.js API and the PostgreSQL database using Docker Compose, the development environment is standardized. It completely eliminates "it works on my machine" issues and manages internal port mapping seamlessly.
*   **Database Setup:** The database runs in an isolated container (`taskdb`). Table creation and initial data seeding are handled automatically by the application upon startup if the tables do not exist.

## ⚙️ Installation & Running

To run this API on your local machine, you only need Docker Desktop installed. Follow these steps:

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd <your-project-folder>
   ```
   
2. **Run the application via Docker Compose:**
   ```bash
   docker-compose up -d
   ```
   (This command pulls the Postgres image, builds the Node.js API image, and starts both containers in the background).

3. **Access the API:** The API will be live at `http://localhost:3000`

## 📁 Project Structure

- `index.js`: The main server file containing all endpoints, middleware, and Swagger configuration.
- `docker-compose.yml`: Defines the multi-container environment (API and Database) and internal networking.
- `Dockerfile`: Instructions for building the Node.js application image.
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
- **Containerization**: Fully Dockerized setup for consistent development and deployment.
- **PostgreSQL Persistence**: Robust relational data storage using the pg package.
- **Parameterized Queries**: Secure SQL execution preventing SQL injection attacks.
- **Auto-Initialization**: Automatically creates tables and seeds initial sample tasks on startup.
- **CRUD Operations**: Full support for Create, Read, Update, and Delete operations.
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

Run the containers and visit: http://localhost:3000/docs

Developed as part of the FlyRank Backend Track.

## 📝 License

ISC License

Copyright (c) 2026, Muhammad Hasnain Mughal (HM Developers)

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.