import React from 'react';
import StatCard from '../Components/StatCard.jsx';

const Dashboard = () => {
  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">
            Simple Finance Tracker + Analytics
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#analytics"
            className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-neutral-50 text-neutral-700 border border-neutral-200 text-xs font-medium transition"
          >
            Export Report
          </a>
          <a
            href="#transactions"
            className="px-3.5 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white text-xs font-medium transition"
          >
            + Add Entry
          </a>
        </div>
      </div>

      {/* 4 Clean KPI Cards (Matching Notion Finance Tracker style) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Transactions" value="10" tone="neutral" iconType="swap" />
        <StatCard title="Total Income" value="$5.8K" tone="income" iconType="up" />
        <StatCard title="Total Expense" value="$2.0K" tone="expense" iconType="down" />
        <StatCard title="Net Cash Flow" value="$3.8K" tone="income" iconType="swap" />
      </div>

      {/* Income Database Table */}
      <div className="bg-white border border-neutral-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-medium">
            <svg className="w-3.5 h-3.5 text-neutral-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Income
          </span>

          <div className="flex items-center gap-3 text-neutral-400">
            <a href="#transactions" className="text-xs text-neutral-500 hover:text-neutral-900 font-medium">
              Filter
            </a>
            <a href="#transactions" className="text-xs text-neutral-500 hover:text-neutral-900 font-medium">
              View all
            </a>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-neutral-400 border-b border-neutral-200">
                <th className="pb-2.5 font-medium w-10">#</th>
                <th className="pb-2.5 font-medium">Date</th>
                <th className="pb-2.5 font-medium text-right pr-6">Amount</th>
                <th className="pb-2.5 font-medium">Category</th>
                <th className="pb-2.5 font-medium">Subcategory</th>
                <th className="pb-2.5 font-medium">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-neutral-700">
              <tr className="hover:bg-neutral-50/70">
                <td className="py-2.5 text-neutral-500">1</td>
                <td className="py-2.5 text-neutral-800">November 5, 2026</td>
                <td className="py-2.5 text-right pr-6 font-medium text-neutral-900">$5,000.00</td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-emerald-100/80 text-emerald-800 text-[11px] font-medium">
                    Salary
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-medium">
                    Work
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[11px] font-medium">
                    Bank
                  </span>
                </td>
              </tr>

              <tr className="hover:bg-neutral-50/70">
                <td className="py-2.5 text-neutral-500">2</td>
                <td className="py-2.5 text-neutral-800">November 18, 2026</td>
                <td className="py-2.5 text-right pr-6 font-medium text-neutral-900">$800.00</td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-emerald-100/80 text-emerald-800 text-[11px] font-medium">
                    Freelance
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-medium">
                    Client Work
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[11px] font-medium">
                    Bank
                  </span>
                </td>
              </tr>

              <tr className="hover:bg-neutral-50/70">
                <td className="py-2.5 text-neutral-500">3</td>
                <td className="py-2.5 text-neutral-800">November 20, 2026</td>
                <td className="py-2.5 text-right pr-6 font-medium text-neutral-900">$10.00</td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-amber-100/70 text-amber-800 text-[11px] font-medium">
                    Refund
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[11px] font-medium">
                    Refund
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-purple-100/70 text-purple-800 text-[11px] font-medium">
                    Cash
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Expenses Database Table */}
      <div className="bg-white border border-neutral-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-medium">
            <svg className="w-3.5 h-3.5 text-neutral-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Expenses
          </span>

          <div className="flex items-center gap-3 text-neutral-400">
            <a href="#transactions" className="text-xs text-neutral-500 hover:text-neutral-900 font-medium">
              Filter
            </a>
            <a href="#transactions" className="text-xs text-neutral-500 hover:text-neutral-900 font-medium">
              View all
            </a>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-neutral-400 border-b border-neutral-200">
                <th className="pb-2.5 font-medium w-10">#</th>
                <th className="pb-2.5 font-medium">Date</th>
                <th className="pb-2.5 font-medium text-right pr-6">Amount</th>
                <th className="pb-2.5 font-medium">Category</th>
                <th className="pb-2.5 font-medium">Subcategory</th>
                <th className="pb-2.5 font-medium">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-neutral-700">
              <tr className="hover:bg-neutral-50/70">
                <td className="py-2.5 text-neutral-500">1</td>
                <td className="py-2.5 text-neutral-800">November 17, 2026</td>
                <td className="py-2.5 text-right pr-6 font-medium text-neutral-900">-$200.00</td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-rose-100/80 text-rose-800 text-[11px] font-medium">
                    Entertainment
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 text-[11px] font-medium">
                    Movie ticket
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-purple-100/70 text-purple-800 text-[11px] font-medium">
                    Cash
                  </span>
                </td>
              </tr>

              <tr className="hover:bg-neutral-50/70">
                <td className="py-2.5 text-neutral-500">2</td>
                <td className="py-2.5 text-neutral-800">November 19, 2026</td>
                <td className="py-2.5 text-right pr-6 font-medium text-neutral-900">-$20.00</td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-orange-100/80 text-orange-800 text-[11px] font-medium">
                    Transport
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-orange-50 text-orange-700 text-[11px] font-medium">
                    Uber
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-purple-100/70 text-purple-800 text-[11px] font-medium">
                    Cash
                  </span>
                </td>
              </tr>

              <tr className="hover:bg-neutral-50/70">
                <td className="py-2.5 text-neutral-500">3</td>
                <td className="py-2.5 text-neutral-800">November 21, 2026</td>
                <td className="py-2.5 text-right pr-6 font-medium text-neutral-900">-$134.20</td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-sky-100/80 text-sky-800 text-[11px] font-medium">
                    Groceries
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-700 text-[11px] font-medium">
                    Supermarket
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[11px] font-medium">
                    Bank
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
