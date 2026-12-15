
const sqlite3 = require('sqlite3').verbose();

// Connect to SQLite database
const db = new sqlite3.Database('./certificates.db', (err) => {
    if (err) {
        console.log('Database connection failed:', err.message);
    } else {
        console.log('Database connected successfully!');
    }
});

// Create database tables
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS Applications (
            applicationId INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            phone TEXT NOT NULL,
            gender TEXT NOT NULL,
            city TEXT NOT NULL,
            state TEXT NOT NULL,
            status TEXT DEFAULT 'Pending',
            submittedAt TEXT DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS Certificates (
            certificateId INTEGER PRIMARY KEY AUTOINCREMENT,
            applicationId INTEGER,
            issuedOn TEXT DEFAULT CURRENT_TIMESTAMP,
            status TEXT DEFAULT 'Valid'
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS Admins (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL,
            password TEXT NOT NULL
        )
    `);
});

module.exports = db;
