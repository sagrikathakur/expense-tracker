import React from 'react';

/*
  Reusable Modal UI Template (Light Theme, No Images, No React State yet).
  When you learn React useState, render this component conditionally like:
  {isModalOpen && <TransactionModal />}
*/
const TransactionModal = () => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-xl space-y-5">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">Add New Transaction</h2>
            <p className="text-xs text-slate-500">Record an income or expense item</p>
          </div>
          <button
            type="button"
            className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-sm font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Transaction Type Selector */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            className="py-1.5 rounded-md bg-white text-rose-600 font-semibold text-xs shadow-xs cursor-pointer"
          >
            Expense
          </button>
          <button
            type="button"
            className="py-1.5 rounded-md text-slate-600 hover:text-slate-900 font-semibold text-xs cursor-pointer"
          >
            Income
          </button>
        </div>

        {/* Form Fields */}
        <form className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Title / Description</label>
            <input
              type="text"
              placeholder="e.g. Monthly Rent or Salary"
              className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:border-emerald-600 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Amount ($)</label>
              <input
                type="number"
                placeholder="0.00"
                className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:border-emerald-600 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Date</label>
              <input
                type="date"
                className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:border-emerald-600 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
            <select className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:border-emerald-600 focus:bg-white">
              <option>Groceries</option>
              <option>Housing</option>
              <option>Utilities</option>
              <option>Transportation</option>
              <option>Entertainment</option>
              <option>Salary</option>
              <option>Freelance</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Notes (Optional)</label>
            <textarea
              rows="2"
              placeholder="Add any extra details..."
              className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-600 focus:bg-white"
            ></textarea>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              className="px-4 py-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-semibold text-xs cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs cursor-pointer"
            >
              Save Transaction
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default TransactionModal;
