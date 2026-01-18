import { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const Reports = () => {
  const { transactions, balance, income, expense } = useTransactions();
  const [dateRange, setDateRange] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const filterTransactionsByDate = () => {
    if (dateRange === 'all') return transactions;

    const now = new Date();
    let filtered = transactions;

    if (dateRange === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      filtered = transactions.filter(t => new Date(t.id) >= weekAgo);
    } else if (dateRange === 'month') {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      filtered = transactions.filter(t => new Date(t.id) >= monthAgo);
    } else if (dateRange === 'custom' && startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      end.setHours(23, 59, 59);
      filtered = transactions.filter(t => {
        const date = new Date(t.id);
        return date >= start && date <= end;
      });
    }

    return filtered;
  };

  const filteredTransactions = filterTransactionsByDate();
  const reportIncome = filteredTransactions.filter(t => t.amount > 0).reduce((acc, t) => acc + t.amount, 0);
  const reportExpense = filteredTransactions.filter(t => t.amount < 0).reduce((acc, t) => acc + Math.abs(t.amount), 0);
  const reportBalance = filteredTransactions.reduce((acc, t) => acc + t.amount, 0);

  const getCategoryBreakdown = () => {
    const categories = {};
    filteredTransactions.forEach(t => {
      const type = t.amount > 0 ? 'Income' : 'Expense';
      if (!categories[type]) categories[type] = 0;
      categories[type] += Math.abs(t.amount);
    });
    return categories;
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setTextColor(147, 51, 234);
    doc.text('Expense Tracker Report', 14, 20);
    
    // Date range
    doc.setFontSize(10);
    doc.setTextColor(100);
    const dateText = dateRange === 'custom' && startDate && endDate
      ? `Period: ${startDate} to ${endDate}`
      : `Period: ${dateRange.charAt(0).toUpperCase() + dateRange.slice(1)}`;
    doc.text(dateText, 14, 28);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 33);
    
    // Summary
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Summary', 14, 45);
    
    doc.setFontSize(11);
    doc.setTextColor(34, 197, 94);
    doc.text(`Total Income: $${reportIncome.toFixed(2)}`, 14, 53);
    doc.setTextColor(239, 68, 68);
    doc.text(`Total Expense: $${reportExpense.toFixed(2)}`, 14, 60);
    
    // Set color based on balance
    if (reportBalance >= 0) {
      doc.setTextColor(34, 197, 94);
    } else {
      doc.setTextColor(239, 68, 68);
    }
    doc.text(`Net Balance: $${reportBalance.toFixed(2)}`, 14, 67);
    
    // Transactions table
    doc.setTextColor(0);
    doc.setFontSize(14);
    doc.text('Transactions', 14, 80);
    
    const tableData = filteredTransactions.map(t => [
      new Date(t.id).toLocaleDateString(),
      t.description,
      t.amount > 0 ? 'Income' : 'Expense',
      `$${Math.abs(t.amount).toFixed(2)}`
    ]);
    
    doc.autoTable({
      startY: 85,
      head: [['Date', 'Description', 'Type', 'Amount']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [147, 51, 234] },
      styles: { fontSize: 9 },
      columnStyles: {
        2: { cellWidth: 25 },
        3: { halign: 'right' }
      }
    });
    
    doc.save(`expense-report-${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const exportToCSV = () => {
    const headers = ['Date', 'Description', 'Type', 'Amount'];
    const rows = filteredTransactions.map(t => [
      new Date(t.id).toLocaleDateString(),
      t.description,
      t.amount > 0 ? 'Income' : 'Expense',
      t.amount.toFixed(2)
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expense-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const categoryBreakdown = getCategoryBreakdown();

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Reports & Analytics</h3>
      
      {/* Date Range Filter */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <label className="block text-sm font-medium text-gray-700 mb-3">Select Period</label>
        <div className="flex flex-wrap gap-2 mb-4">
          {['all', 'week', 'month', 'custom'].map(range => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                dateRange === range
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {range === 'all' ? 'All Time' : range === 'week' ? 'Last 7 Days' : range === 'month' ? 'Last 30 Days' : 'Custom Range'}
            </button>
          ))}
        </div>
        
        {dateRange === 'custom' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-600 mb-1">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-600 mb-1">End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
          <p className="text-sm text-green-700 font-medium mb-1">Total Income</p>
          <p className="text-2xl font-bold text-green-600">${reportIncome.toFixed(2)}</p>
        </div>
        <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-xl border border-red-200">
          <p className="text-sm text-red-700 font-medium mb-1">Total Expense</p>
          <p className="text-2xl font-bold text-red-600">${reportExpense.toFixed(2)}</p>
        </div>
        <div className={`bg-gradient-to-br ${reportBalance >= 0 ? 'from-blue-50 to-blue-100 border-blue-200' : 'from-orange-50 to-orange-100 border-orange-200'} p-4 rounded-xl border`}>
          <p className={`text-sm font-medium mb-1 ${reportBalance >= 0 ? 'text-blue-700' : 'text-orange-700'}`}>Net Balance</p>
          <p className={`text-2xl font-bold ${reportBalance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>${reportBalance.toFixed(2)}</p>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-gray-800 mb-3">Category Breakdown</h4>
        <div className="space-y-2">
          {Object.entries(categoryBreakdown).map(([category, amount]) => (
            <div key={category} className="flex justify-between items-center">
              <span className="text-gray-700">{category}</span>
              <span className={`font-semibold ${category === 'Income' ? 'text-green-600' : 'text-red-600'}`}>
                ${amount.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction Count */}
      <div className="mb-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
        <p className="text-sm text-purple-700 font-medium">Total Transactions</p>
        <p className="text-3xl font-bold text-purple-600">{filteredTransactions.length}</p>
      </div>

      {/* Export Buttons */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={exportToPDF}
          disabled={filteredTransactions.length === 0}
          className="flex-1 min-w-[150px] bg-gradient-to-r from-red-600 to-pink-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-red-700 hover:to-pink-700 transition transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd" />
          </svg>
          Export PDF
        </button>
        <button
          onClick={exportToCSV}
          disabled={filteredTransactions.length === 0}
          className="flex-1 min-w-[150px] bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-green-700 hover:to-teal-700 transition transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          Export CSV
        </button>
      </div>

      {filteredTransactions.length === 0 && (
        <p className="text-center text-gray-500 mt-4">No transactions found for the selected period.</p>
      )}
    </div>
  );
};

export default Reports;
