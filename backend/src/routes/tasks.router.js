const express = require('express');
const router = express.Router();
const tasksService = require('../services/tasks.service');

// POST /tasks
router.post('/', (req, res) => {
  const { title, description, priority, due_date, status } = req.body;
  if (!title || !priority || !due_date) {
    return res.status(400).json({ error: 'title, priority and due_date are required' });
  }
  try {
    const task = tasksService.createTask({ title, description, priority, due_date, status });
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// GET /tasks
// Supports ?status=Open&priority=High&sortByDue=true
router.get('/', (req, res) => {
  const { status, priority, sortByDue } = req.query;
  const tasks = tasksService.getTasks({ status, priority, sortByDue: sortByDue === 'true' });
  res.json(tasks);
});

// PATCH /tasks/:id
router.patch('/:id', (req, res) => {
  const id = req.params.id;
  const updates = req.body;
  try {
    const task = tasksService.updateTask(id, updates);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// DELETE /tasks/:id (optional)
router.delete('/:id', (req, res) => {
  const id = req.params.id;
  const info = tasksService.deleteTask(id);
  if (info.changes === 0) return res.status(404).json({ error: 'Not found' });
  res.json({ deleted: true });
});

module.exports = router;
