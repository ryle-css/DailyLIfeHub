const router = require('express').Router();
const Habit = require('../models/Habit');
const auth = require('../middleware/auth');

// GET all habits
router.get('/', auth, async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(habits);
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching habits' });
  }
});

// CREATE habit
router.post('/', auth, async (req, res) => {
  try {
    const { name, description, color, frequency } = req.body;
    if (!name) return res.status(400).json({ msg: 'Name is required' });

    const habit = await Habit.create({
      userId: req.user.id,
      name,
      description,
      color,
      frequency
    });

    res.status(201).json(habit);
  } catch (err) {
    res.status(500).json({ msg: 'Error creating habit' });
  }
});

// UPDATE habit
router.put('/:id', auth, async (req, res) => {
  try {
    const habit = await Habit.findOne({ _id: req.params.id, userId: req.user.id });
    if (!habit) return res.status(404).json({ msg: 'Habit not found' });

    const { name, description, color, frequency, isActive } = req.body;
    if (name) habit.name = name;
    if (description !== undefined) habit.description = description;
    if (color) habit.color = color;
    if (frequency) habit.frequency = frequency;
    if (isActive !== undefined) habit.isActive = isActive;

    await habit.save();
    res.json(habit);
  } catch (err) {
    res.status(500).json({ msg: 'Error updating habit' });
  }
});

// MARK habit as completed today
router.post('/:id/complete', auth, async (req, res) => {
  try {
    const habit = await Habit.findOne({ _id: req.params.id, userId: req.user.id });
    if (!habit) return res.status(404).json({ msg: 'Habit not found' });

    const today = new Date().toDateString();
    const lastCompleted = habit.lastCompletedDate ? new Date(habit.lastCompletedDate).toDateString() : null;

    if (lastCompleted === today) {
      return res.status(400).json({ msg: 'Already completed today' });
    }

    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();
    if (lastCompleted === yesterday) {
      habit.currentStreak += 1;
    } else {
      habit.currentStreak = 1;
    }

    if (habit.currentStreak > habit.longestStreak) {
      habit.longestStreak = habit.currentStreak;
    }

    habit.lastCompletedDate = new Date();
    habit.completedDates.push(new Date());

    await habit.save();
    res.json(habit);
  } catch (err) {
    res.status(500).json({ msg: 'Error completing habit' });
  }
});

// DELETE habit
router.delete('/:id', auth, async (req, res) => {
  try {
    const habit = await Habit.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!habit) return res.status(404).json({ msg: 'Habit not found' });
    res.json({ msg: 'Habit deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Error deleting habit' });
  }
});

module.exports = router;
