import React from 'react';

/*
  Reusable Modal UI Template (No React State yet).
  Render conditionally when you add useState: {isModalOpen && <TransactionModal />}
*/
const TransactionModal = () => {
  return (
    <div className="fixed inset-0 z-50 bg-neutral-900/30 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-neutral-200 rounded-2xl max-w-md w-full p-6 space-y-5">
        
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
          <div>
            <h2 className="text-sm font-semibold text-neutral-900">New Transaction</h2>
            <p className="text-xs text-neutral-500">Add an income or expense entry</p>
          </div>
          <button
            type="button"
            className="w-7 h-7 rounded-lg hover:bg-neutral-100 text-neutral-500 flex items-center justify-center text-xs font-semibold cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1.5 p-1 bg-neutral-100 rounded-lg">
          <button
            type="button"
            className="py-1.5 rounded-md bg-white text-rose-600 font-medium text-xs cursor-pointer"
          >
            Expense
          </button>
          <button
            type="button"
            className="py-1.5 rounded-md text-neutral-600 hover:text-neutral-900 font-medium text-xs cursor-pointer"
          >
            Income
          </button>
        </div>

        <form className="space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1">Title</label>
            <input
              type="text"
              placeholder="e.g. Grocery store or Monthly salary"
              className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Amount</label>
              <input
                type="number"
                placeholder="0.00"
                className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Date</label>
              <input
                type="date"
                className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Category</label>
              <select className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white">
                <option>Groceries</option>
                <option>Housing</option>
                <option>Entertainment</option>
                <option>Transport</option>
                <option>Salary</option>
                <option>Freelance</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Payment Method</label>
              <select className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white">
                <option>Bank</option>
                <option>Cash</option>
                <option>Card</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-neutral-100">
            <button
              type="button"
              className="px-4 py-2 rounded-lg bg-white hover:bg-neutral-50 text-neutral-700 border border-neutral-200 font-medium text-xs cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-medium text-xs cursor-pointer"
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
