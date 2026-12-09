import React, { useState, useMemo } from 'react';

const Transactions = ({
  transactions,
  onAddTransaction,
  onDeleteTransaction,
  searchQuery,
  setSearchQuery,
}) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('Expense');
  const [category, setCategory] = useState('Groceries');
  const [payment, setPayment] = useState('Bank');

  const [filterType, setFilterType] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(transactions.map((t) => t.category)));
    return ['All', ...unique];
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch =
        t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'All' || t.type === filterType;
      const matchesCategory = filterCategory === 'All' || t.category === filterCategory;
      return matchesSearch && matchesType && matchesCategory;
    });
  }, [transactions, searchQuery, filterType, filterCategory]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!description.trim() || Number.isNaN(num) || num <= 0) return;

    onAddTransaction({
      description: description.trim(),
      amount: num,
      type,
      category,
      subcategory: category,
      payment,
      date: new Date().toISOString().slice(0, 10),
    });

    setDescription('');
    setAmount('');
  };

  return (
    <div className="space-y-6">
      
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Transactions</h1>
        <p className="text-xs text-slate-500 mt-1">
          Add, filter, search, and remove income or expense records.
        </p>
      </div>

      {/* Add Transaction Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-5">
        <h2 className="text-xs font-semibold text-slate-900 mb-3">Record New Entry</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Description</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Grocery store or Salary"
              className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Amount ($)</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Type</label>
            <select
              value={type}
              onChange={(e) => {
                const nextType = e.target.value;
                setType(nextType);
                setCategory(nextType === 'Income' ? 'Salary' : 'Groceries');
              }}
              className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            >
              <option value="Expense">Expense</option>
              <option value="Income">Income</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            >
              {type === 'Income' ? (
                <>
                  <option value="Salary">Salary</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Refund">Refund</option>
                </>
              ) : (
                <>
                  <option value="Groceries">Groceries</option>
                  <option value="Housing">Housing</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Transport">Transport</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Dining">Dining</option>
                </>
              )}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs py-2 rounded-lg transition cursor-pointer"
            >
              Add Entry
            </button>
          </div>
        </div>
      </form>

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-72">
          <svg className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by description or category..."
            className="w-full bg-slate-50 text-xs text-slate-900 placeholder-slate-400 pl-8 pr-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-sky-500 focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500"
          >
            <option value="All">All Types</option>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>

          <select
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            className="bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500"
            title="Default payment method for new entries"
          >
            <option value="Bank">Default: Bank</option>
            <option value="Card">Default: Card</option>
            <option value="Cash">Default: Cash</option>
          </select>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-xs font-semibold text-slate-900">Transaction Ledger</h2>
          <span className="text-[11px] text-slate-500">
            Showing {filteredTransactions.length} of {transactions.length} records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50/70 text-slate-500 border-b border-slate-200">
                <th className="py-2.5 px-5 font-medium">Description</th>
                <th className="py-2.5 px-4 font-medium">Category</th>
                <th className="py-2.5 px-4 font-medium">Payment</th>
                <th className="py-2.5 px-4 font-medium">Date</th>
                <th className="py-2.5 px-4 font-medium text-right">Amount</th>
                <th className="py-2.5 px-5 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400">
                    No transactions match your current filters.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-5 font-medium text-slate-900">{tx.description}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                          tx.type === 'Income'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-sky-50 text-sky-700'
                        }`}
                      >
                        {tx.category}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium">
                        {tx.payment}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500">{tx.date}</td>
                    <td
                      className={`py-3 px-4 text-right font-semibold tabular-nums ${
                        tx.type === 'Income' ? 'text-emerald-600' : 'text-slate-900'
                      }`}
                    >
                      {tx.type === 'Income' ? '+' : '-'}${tx.amount.toLocaleString()}
                    </td>
                    <td className="py-3 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteTransaction(tx.id)}
                        className="text-rose-500 hover:text-rose-700 font-medium cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Transactions;
