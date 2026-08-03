const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./openapi.json');
const Database = require('better-sqlite3');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Swagger UI Setup
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// ==========================================
// Database Setup (Sqlite)
// ==========================================

// 1. Open (and create) the database file
const db = new Database('tasks.db');

// 2. Create the tasks table if it does not exist
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done INTEGER DEFAULT 0
  )
`);

// 3. Check row count to prevent duplicate seeding[cite: 1]
const rowCount = db.prepare('SELECT COUNT(*) AS count FROM tasks').get();

// 4. Seed three example tasks ONLY if the table is empty[cite: 1]
if (rowCount.count === 0) {
  const insert = db.prepare('INSERT INTO tasks (title, done) VALUES (?, ?)');
  
  // Seed examples
  insert.run('Learn SQLite', 0);
  insert.run('Build full-stack apps', 1);
  insert.run('Deploy NexityPOS', 0);
  
  console.log('Seeded 3 initial tasks into the database.');
} else {
  console.log(`Database ready. Current task count: ${rowCount.count}`);
}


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
// Select Specfic Task using ID (Read) Endpoints 
// =======================================================
app.get('/tasks', (req, res) => {
    const tasks = db.prepare('SELECT * FROM tasks').all();
    res.status(200).json(tasks);
});

app.get('/tasks/:id', (req, res) => {
    const taskId = req.params.id;
    
    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(taskId);
    
    if (!task) {
        return res.status(404).json({ error: `Task ${taskId} not found` });
    }
    res.status(200).json(task);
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
// STAGE 4: Update & Delete Endpoints
// ==========================================
app.put('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);  
    
    if (!task) {
        return res.status(404).json({ error: `Task ${taskId} not found` });
    }
    
    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: "Request body cannot be empty" });
    }

    if (req.body.title !== undefined) {
        if (req.body.title.trim() === "") {
            return res.status(400).json({ error: "Title cannot be empty" });
        }
        task.title = req.body.title.trim();
    }
    
    if (req.body.done !== undefined) {
        task.done = req.body.done;
    }
    
    res.status(200).json(task);
});

app.delete('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    
    if (taskIndex === -1) {
        return res.status(404).json({ error: `Task ${taskId} not found` });
    }
    
    tasks.splice(taskIndex, 1);
    res.status(204).send();
});



app.listen(PORT, () => {
  console.log(`Hello, server! Server running on http://localhost:${PORT}`);
});
