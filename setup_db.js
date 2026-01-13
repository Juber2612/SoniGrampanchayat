const mysql = require('mysql2/promise');
const fs = require('fs');
require('dotenv').config();

async function setup() {
    try {
        // Connect to MySQL server (without selecting DB first)
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASS,
            multipleStatements: true
        });

        console.log("Connected to MySQL server.");

        // Read schema.sql
        const schema = fs.readFileSync('schema.sql', 'utf8');

        // Run queries
        console.log("Executing schema...");
        await connection.query(schema);

        console.log("Database initialized successfully!");
        process.exit(0);
    } catch (err) {
        console.error("Setup failed:", err);
        process.exit(1);
    }
}

setup();
