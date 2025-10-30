const db = require('../db/db');

function createTask({ title, description = '', priority, due_date, status = 'Open' }) {
  const created_at = new Date().toISOString();
  const stmt = db.prepare(`INSERT INTO tasks (title, description, priority, due_date, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?)`);
  const info = stmt.run(title, description, priority, due_date, status, created_at);
  return getTaskById(info.lastInsertRowid);
}

function getTaskById(id) {
  return db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
}

function getTasks({ status, priority, sortByDue = false }) {
  let sql = 'SELECT * FROM tasks';
  const clauses = [];
  const params = [];

  if (status) {
    clauses.push('status = ?');
    params.push(status);
  }
  if (priority) {
    clauses.push('priority = ?');
    params.push(priority);
  }
  if (clauses.length) sql += ' WHERE ' + clauses.join(' AND ');
  if (sortByDue) sql += ' ORDER BY due_date ASC';
  else sql += ' ORDER BY created_at DESC';

  return db.prepare(sql).all(...params);
}

function updateTask(id, updates = {}) {
  const allowed = ['status', 'priority', 'title', 'description', 'due_date'];
  const setParts = [];
  const params = [];

  for (const key of allowed) {
    if (updates[key] !== undefined) {
      setParts.push(`${key} = ?`);
      params.push(updates[key]);
    }
  }
  if (setParts.length === 0) return getTaskById(id);

  const sql = `UPDATE tasks SET ${setParts.join(', ')} WHERE id = ?`;
  params.push(id);
  db.prepare(sql).run(...params);
  return getTaskById(id);
}

function deleteTask(id) {
  return db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
}

// Insight helpers
function countOpenTasks() {
  return db.prepare(`SELECT COUNT(*) as count FROM tasks WHERE status = 'Open'`).get().count;
}
function countByPriority() {
  return db.prepare(`SELECT priority, COUNT(*) as count FROM tasks GROUP BY priority`).all();
}
function tasksDueWithinDays(days) {
  const now = new Date();
  const end = new Date(now.getTime() + days * 86400000);
  // store dates as ISO strings; compare lexicographically
  return db.prepare(`SELECT * FROM tasks WHERE due_date <= ? AND status != 'Done'`).all(end.toISOString());
}

module.exports = {
  createTask,
  getTaskById,
  getTasks,
  updateTask,
  deleteTask,
  countOpenTasks,
  countByPriority,
  tasksDueWithinDays
};
