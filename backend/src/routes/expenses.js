const router = require('express').Router();
const Expense = require('../models/Expense');
const auth = require('../middleware/auth');

// GET all expenses
router.get('/', auth, async (req, res) => {
  try {
    const { category, startDate, endDate } = req.query;
    let filter = { userId: req.user.id };

    if (category) filter.category = category;
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const expenses = await Expense.find(filter).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching expenses' });
  }
});

// CREATE expense
router.post('/', auth, async (req, res) => {
  try {
    const { amount, category, description, paymentMethod, notes } = req.body;
    if (!amount || !category) return res.status(400).json({ msg: 'Amount and category required' });

    const expense = await Expense.create({
      userId: req.user.id,
      amount,
      category,
      description,
      paymentMethod,
      notes
    });

    res.status(201).json(expense);
  } catch (err) {
    res.status(500).json({ msg: 'Error creating expense' });
  }
});

// UPDATE expense
router.put('/:id', auth, async (req, res) => {
  try {
    const expense = await Expense.findOne({ _id: req.params.id, userId: req.user.id });
    if (!expense) return res.status(404).json({ msg: 'Expense not found' });

    const { amount, category, description, paymentMethod, notes } = req.body;
    if (amount) expense.amount = amount;
    if (category) expense.category = category;
    if (description !== undefined) expense.description = description;
    if (paymentMethod) expense.paymentMethod = paymentMethod;
    if (notes) expense.notes = notes;

    await expense.save();
    res.json(expense);
  } catch (err) {
    res.status(500).json({ msg: 'Error updating expense' });
  }
});

// DELETE expense
router.delete('/:id', auth, async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!expense) return res.status(404).json({ msg: 'Expense not found' });
    res.json({ msg: 'Expense deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Error deleting expense' });
  }
});

// GET expense summary
router.get('/summary/monthly', auth, async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user.id });
    const byCategory = {};
    let total = 0;

    expenses.forEach(exp => {
      byCategory[exp.category] = (byCategory[exp.category] || 0) + exp.amount;
      total += exp.amount;
    });

    res.json({ total, byCategory });
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching summary' });
  }
});

module.exports = router;
