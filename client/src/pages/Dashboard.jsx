import React from 'react';
import StatCard from '../Components/StatCard.jsx';

const Dashboard = ({ transactions, totals, onOpenModal, setActivePage }) => {
  const incomeRows = transactions.filter((t) => t.type === 'Income');
  const expenseRows = transactions.filter((t) => t.type === 'Expense');

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Simple Finance Tracker + Analytics
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActivePage('analytics')}
            className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-medium transition cursor-pointer"
          >
            View Analytics
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('Expense')}
            className="px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium transition cursor-pointer"
          >
            + Add Entry
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Transactions"
          value={String(transactions.length)}
          tone="neutral"
          iconType="swap"
        />
        <StatCard
          title="Total Income"
          value={`$${(totals.income / 1000).toFixed(1)}K`}
          tone="income"
          iconType="up"
        />
        <StatCard
          title="Total Expense"
          value={`$${(totals.expense / 1000).toFixed(1)}K`}
          tone="expense"
          iconType="down"
        />
        <StatCard
          title="Net Cash Flow"
          value={`$${(totals.netCashFlow / 1000).toFixed(1)}K`}
          tone={totals.netCashFlow >= 0 ? 'income' : 'expense'}
          iconType="swap"
        />
      </div>

      {/* Income Table */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-medium">
            Income ({incomeRows.length})
          </span>
          <button
            type="button"
            onClick={() => setActivePage('transactions')}
            className="text-xs text-slate-500 hover:text-slate-900 font-medium cursor-pointer"
          >
            Manage all →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-slate-200">
                <th className="pb-2.5 font-medium w-10">#</th>
                <th className="pb-2.5 font-medium">Description</th>
                <th className="pb-2.5 font-medium">Date</th>
                <th className="pb-2.5 font-medium text-right pr-6">Amount</th>
                <th className="pb-2.5 font-medium">Category</th>
                <th className="pb-2.5 font-medium">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {incomeRows.map((row, index) => (
                <tr key={row.id} className="hover:bg-slate-50/70">
                  <td className="py-2.5 text-slate-400">{index + 1}</td>
                  <td className="py-2.5 font-medium text-slate-900">{row.description}</td>
                  <td className="py-2.5 text-slate-500">{row.date}</td>
                  <td className="py-2.5 text-right pr-6 font-semibold text-emerald-600 tabular-nums">
                    +${row.amount.toLocaleString()}
                  </td>
                  <td className="py-2.5">
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-medium">
                      {row.category}
                    </span>
                  </td>
                  <td className="py-2.5">
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[11px] font-medium">
                      {row.payment}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Expenses Table */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-medium">
            Expenses ({expenseRows.length})
          </span>
          <button
            type="button"
            onClick={() => setActivePage('transactions')}
            className="text-xs text-slate-500 hover:text-slate-900 font-medium cursor-pointer"
          >
            Manage all →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-slate-200">
                <th className="pb-2.5 font-medium w-10">#</th>
                <th className="pb-2.5 font-medium">Description</th>
                <th className="pb-2.5 font-medium">Date</th>
                <th className="pb-2.5 font-medium text-right pr-6">Amount</th>
                <th className="pb-2.5 font-medium">Category</th>
                <th className="pb-2.5 font-medium">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {expenseRows.map((row, index) => (
                <tr key={row.id} className="hover:bg-slate-50/70">
                  <td className="py-2.5 text-slate-400">{index + 1}</td>
                  <td className="py-2.5 font-medium text-slate-900">{row.description}</td>
                  <td className="py-2.5 text-slate-500">{row.date}</td>
                  <td className="py-2.5 text-right pr-6 font-semibold text-slate-900 tabular-nums">
                    -${row.amount.toLocaleString()}
                  </td>
                  <td className="py-2.5">
                    <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 text-[11px] font-medium">
                      {row.category}
                    </span>
                  </td>
                  <td className="py-2.5">
                    <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-700 text-[11px] font-medium">
                      {row.payment}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
