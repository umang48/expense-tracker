import { useTransactions } from '../context/TransactionContext';

const TransactionList = () => {
  const { transactions, deleteTransaction } = useTransactions();

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Transaction History</h3>
      {transactions.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No transactions yet. Add one above!</p>
      ) : (
        <ul className="space-y-2">
          {transactions.map((transaction) => (
            <li
              key={transaction.id}
              className={`flex justify-between items-center p-4 rounded-lg border-r-4 ${
                transaction.amount > 0
                  ? 'bg-green-50 border-green-500'
                  : 'bg-red-50 border-red-500'
              } hover:shadow-md transition`}
            >
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{transaction.description}</p>
              </div>
              <div className="flex items-center gap-4">
                <span
                  className={`font-bold text-lg ${
                    transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {transaction.amount > 0 ? '+' : ''}${transaction.amount.toFixed(2)}
                </span>
                <button
                  onClick={() => deleteTransaction(transaction.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-100 p-2 rounded-lg transition"
                  aria-label="Delete transaction"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TransactionList;
