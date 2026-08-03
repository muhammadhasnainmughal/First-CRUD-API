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
app.post('/tasks', async (req, res) => {
    try {
        const { title } = req.body;

        if (!title) {
            return res.status(400).json({ error: "Title is required" });
        }

        const result = await pool.query(
            'INSERT INTO tasks (title) VALUES ($1) RETURNING *',
            [title]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal server error" });
    }
});

// ==========================================
// Update Endpoint (PUT)
// ==========================================
app.put('/tasks/:id', async (req, res) => {
    try {
        const taskId = parseInt(req.params.id, 10);
        const { title, done } = req.body;

        if (title === undefined || done === undefined) {
            return res.status(400).json({ error: "Title and done status are required" });
        }

        const result = await pool.query(
            'UPDATE tasks SET title = $1, done = $2 WHERE id = $3 RETURNING *',
            [title, done, taskId]
        );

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
// Delete Endpoint (DELETE)
// ==========================================
app.delete('/tasks/:id', async (req, res) => {
    try {
        const taskId = parseInt(req.params.id, 10);

        const result = await pool.query(
            'DELETE FROM tasks WHERE id = $1 RETURNING *',
            [taskId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json({ message: "Task deleted successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal server error" });
    }
});


initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error("Failed to start server due to DB error:", err);
});
