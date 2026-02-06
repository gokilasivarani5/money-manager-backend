const mongoose = require('mongoose');

const transactionSchema = mongoose.Schema({
    type: {
        type: String,
        required: [true, 'Please add a transaction type'],
        enum: ['income', 'expense']
    },
    amount: {
        type: Number,
        required: [true, 'Please add a positive amount']
    },
    category: {
        type: String,
        required: [true, 'Please add a category']
    },
    division: {
        type: String,
        required: [true, 'Please select a division'],
        enum: ['Office', 'Personal']
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    date: {
        type: Date,
        required: [true, 'Please add a date']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Transaction', transactionSchema);
