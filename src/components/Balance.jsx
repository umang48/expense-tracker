import { useTransactions } from '../context/TransactionContext';

const Balance = () => {
  const { balance } = useTransactions();

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
      <h2 className="text-gray-600 text-sm uppercase tracking-wide mb-2">Your Balance</h2>
      <h1 className={`text-4xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
        ${balance.toFixed(2)}
      </h1>
    </div>
  );
};

export default Balance;
