const router = require('express').Router();
const Task = require('../models/Task');
const auth = require('../middleware/auth');

// GET all tasks for user
router.get('/', auth, async (req, res) => {
  try {
    const { status, priority, category } = req.query;
    let filter = { userId: req.user.id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;

    const tasks = await Task.find(filter).sort({ dueDate: 1, createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching tasks' });
  }
});

// GET single task
router.get('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user.id });
    if (!task) return res.status(404).json({ msg: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching task' });
  }
});

// CREATE task
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, priority, dueDate, category, tags } = req.body;
    if (!title) return res.status(400).json({ msg: 'Title is required' });

    const task = await Task.create({
      userId: req.user.id,
      title,
      description,
      priority,
      dueDate,
      category,
      tags: tags || []
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ msg: 'Error creating task' });
  }
});

// UPDATE task
router.put('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user.id });
    if (!task) return res.status(404).json({ msg: 'Task not found' });

    const { title, description, status, priority, dueDate, category, tags } = req.body;
    if (title) task.title = title;
    if (description !== undefined) task.description = description;
    if (status) {
      task.status = status;
      if (status === 'completed' && !task.completedAt) {
        task.completedAt = new Date();
      } else if (status !== 'completed') {
        task.completedAt = null;
      }
    }
    if (priority) task.priority = priority;
    if (dueDate) task.dueDate = dueDate;
    if (category) task.category = category;
    if (tags) task.tags = tags;

    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ msg: 'Error updating task' });
  }
});

// DELETE task
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!task) return res.status(404).json({ msg: 'Task not found' });
    res.json({ msg: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Error deleting task' });
  }
});

// GET task stats
router.get('/stats/summary', auth, async (req, res) => {
  try {
    const total = await Task.countDocuments({ userId: req.user.id });
    const completed = await Task.countDocuments({ userId: req.user.id, status: 'completed' });
    const pending = await Task.countDocuments({ userId: req.user.id, status: 'pending' });
    const inProgress = await Task.countDocuments({ userId: req.user.id, status: 'in-progress' });

    res.json({ total, completed, pending, inProgress });
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching stats' });
  }
});

module.exports = router;
