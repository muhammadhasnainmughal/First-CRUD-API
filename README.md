# 🚀 Task Management CRUD API

A complete, in-memory RESTful API built with Node.js and Express for managing tasks. This project is part of the Week 2 backend development track for my Flyrank Internship, demonstrating core CRUD operations, input validation, and interactive documentation using Swagger UI.

## ⚙️ Installation & Running

To run this API on your local machine, follow these steps:

1. **Clone the repository and install dependencies:**
   ```bash
   npm install express swagger-ui-express 
   nodemon
   ```
   
2. **Run the server:**
   ```bash
   node index.js
   ```

## 📁 Project Structure

- `index.js`: The main server file containing all endpoints, middleware, and Swagger configuration.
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

- **CRUD Operations**: Full support for Create, Read, Update, and Delete operations.
- **Input Validation**: Robust validation for task titles and request bodies.
- **Error Handling**: Custom error messages for 400 (Bad Request) and 404 (Not Found) scenarios.
- **Interactive Documentation**: Built-in Swagger UI for easy API testing and exploration.
- **RESTful Architecture**: Proper use of HTTP methods, status codes, and response formats.

## Screenshot of Swagger UI

![Swagger UI](swagger-screenshot.png)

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

Developed as part of the Backend Track - Week 2.

## 📝 License

ISC