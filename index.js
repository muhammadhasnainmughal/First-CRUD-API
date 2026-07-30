const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());


// ==========================================
// STAGE 2: In-Memory Data
// ==========================================
let tasks = [
    { id: 1, title: "Buy Grossary", done: false },
    { id: 2, title: "Build CRUD API", done: true },
    { id: 3, title: "Publish to GitHub", done: false }
];
let nextId = 4;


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


// ==========================================
// STAGE 2: Read Endpoints
// ==========================================
app.get('/tasks', (req, res) => {
    res.status(200).json(tasks);
});

app.get('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    
    if (!task) {
        return res.status(404).json({ error: `Task ${taskId} not found` });
    }
    res.status(200).json(task);
});

// ==========================================
// STAGE 3: Create Endpoint (POST)
// ==========================================
app.post('/tasks', (req, res) => {
    const { title } = req.body;
    
    // Validation
    if (!title || title.trim() === "") {
        return res.status(400).json({ error: "Title is required and cannot be empty" });
    }
    
    const newTask = {
        id: nextId++,
        title: title.trim(),
        done: false
    };
    
    tasks.push(newTask);
    res.status(201).json(newTask);
});



app.listen(PORT, () => {
  console.log(`Hello, server! Server running on http://localhost:${PORT}`);
});
