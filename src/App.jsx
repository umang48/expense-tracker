import { useState } from 'react';
import { TransactionProvider } from './context/TransactionContext';
import Header from './components/Header';
import Balance from './components/Balance';
import IncomeExpense from './components/IncomeExpense';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Reports from './components/Reports';
import Footer from './components/Footer';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <TransactionProvider>
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <Header />
          
          {/* Tab Navigation */}
          <div className="flex gap-2 mb-6 bg-white rounded-2xl shadow-xl p-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition ${
                activeTab === 'dashboard'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition ${
                activeTab === 'reports'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Reports
            </button>
          </div>

          {activeTab === 'dashboard' ? (
            <>
              <Balance />
              <IncomeExpense />
              <TransactionForm />
              <TransactionList />
            </>
          ) : (
            <Reports />
          )}
          
          <Footer />
        </div>
      </div>
    </TransactionProvider>
  );
}

export default App;
