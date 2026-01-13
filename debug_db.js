const db = require('./db');

async function test() {
    try {
        console.log("Testing connection...");
        const [rows] = await db.query('SELECT 1 as val');
        console.log("Connection success:", rows);

        console.log("Checking tables...");
        const [tables] = await db.query('SHOW TABLES');
        console.log("Tables:", tables);

        console.log("Checking contact_messages...");
        const [msgs] = await db.query('SELECT * FROM contact_messages');
        console.log("Messages count:", msgs.length);

        process.exit(0);
    } catch (err) {
        console.error("DB Error:", err);
        process.exit(1);
    }
}

test();
