const Database = require('better-sqlite3');

// Use an explicit database path
const db = new Database('./database.sqlite');

// Create table first
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL
  )
`);

console.log(
  db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all()
);

// Seed data
const count = db.prepare('SELECT COUNT(*) AS total FROM users').get();

if (count.total === 0) {
  const insert = db.prepare(`
    INSERT INTO users (name, email) VALUES (?, ?)
  `);

  const seed = db.transaction(() => {
    insert.run('John', 'john@example.com');
    insert.run('Mary', 'mary@example.com');
    insert.run('Peter', 'peter@example.com');
  });

  seed();
}

module.exports = db;