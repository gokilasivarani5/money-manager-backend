const Transaction = require('../models/Transaction');

// @desc    Get all transactions
// @route   GET /api/transactions
const getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find().sort({ date: -1, createdAt: -1 });
        res.status(200).json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a transaction
// @route   POST /api/transactions
const addTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.create(req.body);
        res.status(201).json(transaction);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a transaction
// @route   PUT /api/transactions/:id
const updateTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({ message: 'Transaction not found' });
        }

        // 12-hour edit restriction logic
        const createdDate = new Date(transaction.createdAt);
        const currentDate = new Date();
        const diffInHours = Math.abs(currentDate - createdDate) / 36e5;

        if (diffInHours > 12) {
            return res.status(403).json({ message: 'Cannot edit transaction after 12 hours' });
        }

        const updatedTransaction = await Transaction.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(updatedTransaction);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get transaction summary
// @route   GET /api/transactions/summary
const getSummary = async (req, res) => {
    try {
        const summary = await Transaction.aggregate([
            {
                $group: {
                    _id: "$category",
                    type: { $first: "$type" },
                    totalAmount: { $sum: "$amount" },
                    count: { $sum: 1 }
                }
            },
            { $sort: { totalAmount: -1 } }
        ]);

        res.status(200).json(summary);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getTransactions,
    addTransaction,
    updateTransaction,
    getSummary
};
