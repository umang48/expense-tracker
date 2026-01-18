import { useTransactions } from '../context/TransactionContext';

const IncomeExpense = () => {
  const { income, expense } = useTransactions();

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 grid grid-cols-2 gap-4">
      <div className="border-r border-gray-200">
        <h3 className="text-gray-600 text-sm uppercase tracking-wide mb-2">Income</h3>
        <p className="text-2xl font-bold text-green-600">+${income.toFixed(2)}</p>
      </div>
      <div>
        <h3 className="text-gray-600 text-sm uppercase tracking-wide mb-2">Expense</h3>
        <p className="text-2xl font-bold text-red-600">-${expense.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default IncomeExpense;
