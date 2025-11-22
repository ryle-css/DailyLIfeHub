const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true, enum: ['food', 'transport', 'entertainment', 'utilities', 'health', 'shopping', 'other'] },
    description: { type: String, default: '' },
    date: { type: Date, default: Date.now },
    paymentMethod: { type: String, enum: ['cash', 'card', 'online'], default: 'cash' },
    notes: String
  },
  { timestamps: true }
);

module.exports = mongoose.model('Expense', expenseSchema);
