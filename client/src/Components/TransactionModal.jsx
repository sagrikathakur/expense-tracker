import React, { useState } from 'react';

const TransactionModal = ({ isOpen, defaultType = 'Expense', onClose, onAddTransaction }) => {
  const [type, setType] = useState(defaultType);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(defaultType === 'Income' ? 'Salary' : 'Groceries');
  const [payment, setPayment] = useState('Bank');
  const [date, setDate] = useState('2026-11-21');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!description.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) return;

    onAddTransaction({
      description: description.trim(),
      amount: numericAmount,
      type,
      category,
      subcategory: category,
      payment,
      date,
    });

    setDescription('');
    setAmount('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-xl">
        
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">New Transaction</h2>
            <p className="text-xs text-slate-500">Add an income or expense entry</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-semibold cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => {
              setType('Expense');
              setCategory('Groceries');
            }}
            className={`py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
              type === 'Expense' ? 'bg-white text-rose-600 shadow-2xs' : 'text-slate-600'
            }`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => {
              setType('Income');
              setCategory('Salary');
            }}
            className={`py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
              type === 'Income' ? 'bg-white text-emerald-600 shadow-2xs' : 'text-slate-600'
            }`}
          >
            Income
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Description</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Grocery store or Monthly salary"
              className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Amount ($)</label>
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
              <label className="block text-xs font-medium text-slate-700 mb-1">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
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
                    <option value="Investment">Investment</option>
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

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Payment</label>
              <select
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
                className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
              >
                <option value="Bank">Bank</option>
                <option value="Card">Card</option>
                <option value="Cash">Cash</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-medium text-xs cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-medium text-xs cursor-pointer"
            >
              Save Entry
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default TransactionModal;
