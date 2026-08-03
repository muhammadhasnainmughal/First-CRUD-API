require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

async function initDB() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS tasks (
                id SERIAL PRIMARY KEY,
                title TEXT NOT NULL,
                done BOOLEAN DEFAULT FALSE
            );
        `);

        const result = await pool.query('SELECT COUNT(*) FROM tasks');
        const count = parseInt(result.rows[0].count, 10);

        if (count === 0) {
            await pool.query(`
                INSERT INTO tasks (title, done) VALUES 
                ('Docker install karna', true),
                ('Postgres container setup karna', true),
                ('Express app ko DB se connect karna', false);
            `);
            console.log("3 example tasks successfully seeded.");
        }
        console.log("Database initialized successfully.");
    } catch (error) {
        console.error("Database initialization failed:", error);
    }
}

// initDB ko call na karein, sirf export karein
module.exports = {
    pool,
    initDB
};