import { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';

const TransactionForm = () => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const { addTransaction } = useTransactions();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!description.trim() || !amount) return;

    addTransaction({
      description: description.trim(),
      amount: parseFloat(amount)
    });

    setDescription('');
    setAmount('');
  };

  const handleQuickFill = (desc, type) => {
    setDescription(desc);
    setAmount('');
    // Focus on amount input after filling description
    setTimeout(() => {
      document.querySelector('input[type="number"]')?.focus();
    }, 0);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Add New Transaction</h3>
      
      {/* Quick Fill Buttons */}
      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">Quick Fill (click to auto-fill description):</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleQuickFill('Salary', 'income')}
            className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm hover:bg-green-200 transition"
          >
            💰 Salary
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('Freelance', 'income')}
            className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm hover:bg-green-200 transition"
          >
            💼 Freelance
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('Groceries', 'expense')}
            className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200 transition"
          >
            🛒 Groceries
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('Transport', 'expense')}
            className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200 transition"
          >
            🚗 Transport
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('Entertainment', 'expense')}
            className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200 transition"
          >
            🎬 Entertainment
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('Bills', 'expense')}
            className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200 transition"
          >
            📄 Bills
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('Dining', 'expense')}
            className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200 transition"
          >
            🍽️ Dining
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('Shopping', 'expense')}
            className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200 transition"
          >
            🛍️ Shopping
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount (negative for expense, positive for income)
          </label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Add Transaction
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
