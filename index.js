const express = require('express');
const { initDB } = require('./database');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./openapi.json');
const Database = require('better-sqlite3')

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Swagger UI Setup
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));



// ==========================================
// STAGE 1: Root and Health Endpoints
// ==========================================
app.get('/', (req, res) => {
    res.status(200).json({
        name: "Task API",
        version: "1.0",
        endpoints: ["/tasks"]
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: "ok" });
});


// =======================================================
// (Read) Endpoints 
// =======================================================
const { pool } = require('./database');

// 1. Get all tasks========================================
app.get('/tasks', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM tasks');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal server error" });
    }
});

// 2. Get a single task by ID========================================
app.get('/tasks/:id', async (req, res) => {
    try {
        const taskId = parseInt(req.params.id, 10);

        // Parameterized query using $1
        const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [taskId]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal server error" });
    }
});

// ==========================================
// Create Endpoint (POST)
// ==========================================
app.post('/tasks', (req, res) => {
    const { title } = req.body;

    // Validation
    if (!title || title.trim() === "") {
        return res.status(400).json({ error: "Title is required and cannot be empty" });
    }

    // Run an INSERT query. Let the database assign the id, set done to 0
    const stmt = db.prepare('INSERT INTO tasks (title, done) VALUES (?, ?)');

    // .run() returns an info object which contains the new id (lastInsertRowid)
    const info = stmt.run(title, 0);

    const newTask = {
        id: info.lastInsertRowid,
        title: title,
        done: 0
    };

    res.status(201).json(newTask);
});

// ==========================================
// Update Endpoints
// ==========================================
app.put('/tasks/:id', (req, res) => {
    const taskId = req.params.id;
    const { title, done } = req.body;


    if (title === undefined || done === undefined || title.trim() === '') {
        return res.status(400).json({ error: "Invalid body: title and done are required" });
    }


    const info = db.prepare('UPDATE tasks SET title = ?, done = ? WHERE id = ?').run(title, done, taskId);


    if (info.changes === 0) {
        return res.status(404).json({ error: "Task not found" });
    }

    const updatedTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(taskId);
    res.status(200).json(updatedTask);
});

// ==========================================
// Delete Endpoints
// ==========================================

app.delete('/tasks/:id', (req, res) => {
    const taskId = req.params.id;

    const info = db.prepare('DELETE FROM tasks WHERE id = ?').run(taskId);

    if (info.changes === 0) {
        return res.status(404).json({ error: "Task not found" });
    }

    res.status(204).send();
});


initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error("Failed to start server due to DB error:", err);
});
