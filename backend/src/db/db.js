const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, '../../task_tracker.db');
const db = new Database(DB_PATH);

// initialize schema
db.exec(`
CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  priority TEXT NOT NULL CHECK (priority IN ('Low','Medium','High')),
  due_date TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('Open','In Progress','Done')) DEFAULT 'Open',
  created_at TEXT NOT NULL
);
`);

module.exports = db;
