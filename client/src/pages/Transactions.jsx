import React from 'react';

const Transactions = () => {
  return (
    <div className="space-y-6">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 tracking-tight">Transactions</h1>
          <p className="text-xs text-neutral-500 mt-1">
            Add, search, and organize all income and expense entries.
          </p>
        </div>
      </div>

      {/* Add Entry Row */}
      <div className="bg-white border border-neutral-200 rounded-xl p-5">
        <h2 className="text-xs font-semibold text-neutral-900 mb-3">Record New Entry</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-medium text-neutral-500 mb-1">Description</label>
            <input
              type="text"
              placeholder="e.g. Grocery store or Freelance invoice"
              className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-neutral-500 mb-1">Amount</label>
            <input
              type="number"
              placeholder="0.00"
              className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-neutral-500 mb-1">Type</label>
            <select className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white">
              <option>Expense</option>
              <option>Income</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-neutral-500 mb-1">Category</label>
            <select className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white">
              <option>Groceries</option>
              <option>Housing</option>
              <option>Entertainment</option>
              <option>Transport</option>
              <option>Salary</option>
              <option>Freelance</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-medium text-xs py-2 rounded-lg transition cursor-pointer"
            >
              Add Entry
            </button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-neutral-200 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-72">
          <svg className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Filter by name or tag..."
            className="w-full bg-neutral-50 text-xs text-neutral-900 placeholder-neutral-400 pl-8 pr-3 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-sky-500 focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          <select className="bg-neutral-50 text-xs text-neutral-700 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500">
            <option>All Types</option>
            <option>Income</option>
            <option>Expense</option>
          </select>

          <select className="bg-neutral-50 text-xs text-neutral-700 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500">
            <option>All Categories</option>
            <option>Salary</option>
            <option>Freelance</option>
            <option>Groceries</option>
            <option>Housing</option>
            <option>Transport</option>
            <option>Entertainment</option>
          </select>

          <select className="bg-neutral-50 text-xs text-neutral-700 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500">
            <option>November 2026</option>
            <option>October 2026</option>
            <option>Year 2026</option>
          </select>
        </div>
      </div>

      {/* Full Table */}
      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-neutral-200 flex items-center justify-between">
          <h2 className="text-xs font-semibold text-neutral-900">All Transactions</h2>
          <span className="text-[11px] text-neutral-500">5 records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-neutral-50/70 text-neutral-500 border-b border-neutral-200">
                <th className="py-2.5 px-5 font-medium">Description</th>
                <th className="py-2.5 px-4 font-medium">Category</th>
                <th className="py-2.5 px-4 font-medium">Payment</th>
                <th className="py-2.5 px-4 font-medium">Date</th>
                <th className="py-2.5 px-4 font-medium text-right">Amount</th>
                <th className="py-2.5 px-5 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-neutral-700">
              <tr className="hover:bg-neutral-50/70">
                <td className="py-3 px-5 font-medium text-neutral-900">Monthly Salary - Tech Corp</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded bg-emerald-100/80 text-emerald-800 text-[11px] font-medium">
                    Salary
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[11px] font-medium">
                    Bank
                  </span>
                </td>
                <td className="py-3 px-4 text-neutral-500">Nov 20, 2026</td>
                <td className="py-3 px-4 text-right font-semibold text-emerald-600">+$4,800.00</td>
                <td className="py-3 px-5 text-right space-x-3">
                  <button type="button" className="text-neutral-500 hover:text-neutral-900 cursor-pointer">Edit</button>
                  <button type="button" className="text-rose-500 hover:text-rose-700 cursor-pointer">Delete</button>
                </td>
              </tr>

              <tr className="hover:bg-neutral-50/70">
                <td className="py-3 px-5 font-medium text-neutral-900">Costco Wholesale Groceries</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded bg-sky-100/80 text-sky-800 text-[11px] font-medium">
                    Groceries
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[11px] font-medium">
                    Bank
                  </span>
                </td>
                <td className="py-3 px-4 text-neutral-500">Nov 18, 2026</td>
                <td className="py-3 px-4 text-right font-semibold text-neutral-900">-$215.40</td>
                <td className="py-3 px-5 text-right space-x-3">
                  <button type="button" className="text-neutral-500 hover:text-neutral-900 cursor-pointer">Edit</button>
                  <button type="button" className="text-rose-500 hover:text-rose-700 cursor-pointer">Delete</button>
                </td>
              </tr>

              <tr className="hover:bg-neutral-50/70">
                <td className="py-3 px-5 font-medium text-neutral-900">Electric &amp; Gas Bill</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded bg-purple-100/80 text-purple-800 text-[11px] font-medium">
                    Utilities
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[11px] font-medium">
                    Bank
                  </span>
                </td>
                <td className="py-3 px-4 text-neutral-500">Nov 16, 2026</td>
                <td className="py-3 px-4 text-right font-semibold text-neutral-900">-$92.10</td>
                <td className="py-3 px-5 text-right space-x-3">
                  <button type="button" className="text-neutral-500 hover:text-neutral-900 cursor-pointer">Edit</button>
                  <button type="button" className="text-rose-500 hover:text-rose-700 cursor-pointer">Delete</button>
                </td>
              </tr>

              <tr className="hover:bg-neutral-50/70">
                <td className="py-3 px-5 font-medium text-neutral-900">UI Design Freelance</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded bg-emerald-100/80 text-emerald-800 text-[11px] font-medium">
                    Freelance
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[11px] font-medium">
                    Bank
                  </span>
                </td>
                <td className="py-3 px-4 text-neutral-500">Nov 14, 2026</td>
                <td className="py-3 px-4 text-right font-semibold text-emerald-600">+$650.00</td>
                <td className="py-3 px-5 text-right space-x-3">
                  <button type="button" className="text-neutral-500 hover:text-neutral-900 cursor-pointer">Edit</button>
                  <button type="button" className="text-rose-500 hover:text-rose-700 cursor-pointer">Delete</button>
                </td>
              </tr>

              <tr className="hover:bg-neutral-50/70">
                <td className="py-3 px-5 font-medium text-neutral-900">Uber Ride Downtown</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded bg-orange-100/80 text-orange-800 text-[11px] font-medium">
                    Transport
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded bg-purple-100/70 text-purple-800 text-[11px] font-medium">
                    Cash
                  </span>
                </td>
                <td className="py-3 px-4 text-neutral-500">Nov 10, 2026</td>
                <td className="py-3 px-4 text-right font-semibold text-neutral-900">-$20.00</td>
                <td className="py-3 px-5 text-right space-x-3">
                  <button type="button" className="text-neutral-500 hover:text-neutral-900 cursor-pointer">Edit</button>
                  <button type="button" className="text-rose-500 hover:text-rose-700 cursor-pointer">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Transactions;
