import React from 'react';
import ChartCard from '../Components/ChartCard.jsx';

const Analytics = () => {
  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 tracking-tight">Analytics</h1>
          <p className="text-xs text-neutral-500 mt-1">
            Breakdown of spending categories and monthly cash flow trends.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 bg-white border border-neutral-200 p-1 rounded-lg text-xs">
          <button type="button" className="px-3 py-1 bg-neutral-900 text-white font-medium rounded-md cursor-pointer">
            Month
          </button>
          <button type="button" className="px-3 py-1 text-neutral-600 hover:text-neutral-900 cursor-pointer">
            Quarter
          </button>
          <button type="button" className="px-3 py-1 text-neutral-600 hover:text-neutral-900 cursor-pointer">
            Year
          </button>
        </div>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-neutral-200 rounded-xl p-5">
          <span className="text-xs text-neutral-500">Average Daily Spend</span>
          <div className="text-2xl font-bold text-neutral-900 mt-1">$94.50</div>
          <p className="text-xs text-emerald-600 mt-1">14% lower than last month</p>
        </div>

        <div className="bg-white border border-neutral-200 rounded-xl p-5">
          <span className="text-xs text-neutral-500">Savings Rate</span>
          <div className="text-2xl font-bold text-neutral-900 mt-1">42.5%</div>
          <p className="text-xs text-neutral-500 mt-1">Target: 40%</p>
        </div>

        <div className="bg-white border border-neutral-200 rounded-xl p-5">
          <span className="text-xs text-neutral-500">Top Expense</span>
          <div className="text-2xl font-bold text-neutral-900 mt-1">Housing</div>
          <p className="text-xs text-neutral-500 mt-1">38% of monthly spending</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Category Distribution */}
        <ChartCard
          title="Category Spending"
          subtitle="Share of total monthly expenses"
          badge="Nov 2026"
        >
          <div className="flex flex-col sm:flex-row items-center gap-6 pt-2">
            {/* Pure SVG Donut */}
            <svg viewBox="0 0 36 36" className="w-36 h-36 -rotate-90 flex-shrink-0">
              <circle cx="18" cy="18" r="14" fill="none" stroke="#f5f5f5" strokeWidth="4.5" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="#10b981" strokeWidth="4.5" strokeDasharray="34 88" strokeDashoffset="0" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="#0ea5e9" strokeWidth="4.5" strokeDasharray="22 88" strokeDashoffset="-34" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="#ec4899" strokeWidth="4.5" strokeDasharray="14 88" strokeDashoffset="-56" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="#8b5cf6" strokeWidth="4.5" strokeDasharray="10 88" strokeDashoffset="-70" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="8 88" strokeDashoffset="-80" />
            </svg>

            <div className="flex-1 w-full space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-neutral-700">
                  <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500"></span>Housing &amp; Rent
                </span>
                <span className="font-semibold text-neutral-900">$950 (38%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-neutral-700">
                  <span className="w-2.5 h-2.5 rounded-xs bg-sky-500"></span>Groceries
                </span>
                <span className="font-semibold text-neutral-900">$640 (25%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-neutral-700">
                  <span className="w-2.5 h-2.5 rounded-xs bg-pink-500"></span>Dining &amp; Leisure
                </span>
                <span className="font-semibold text-neutral-900">$340 (14%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-neutral-700">
                  <span className="w-2.5 h-2.5 rounded-xs bg-violet-500"></span>Utilities
                </span>
                <span className="font-semibold text-neutral-900">$180 (7%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-neutral-700">
                  <span className="w-2.5 h-2.5 rounded-xs bg-amber-500"></span>Transport
                </span>
                <span className="font-semibold text-neutral-900">$140 (6%)</span>
              </div>
            </div>
          </div>
        </ChartCard>

        {/* Cash Flow Bars */}
        <ChartCard
          title="Monthly Cash Flow"
          subtitle="Income vs. expenses over the last 4 months"
        >
          <div className="grid grid-cols-4 gap-4 h-44 items-end pt-4 border-b border-neutral-200 text-center">
            <div className="flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full flex items-end justify-center gap-1.5 h-32">
                <div className="w-3 bg-emerald-500 rounded-t h-[75%]"></div>
                <div className="w-3 bg-rose-400 rounded-t h-[45%]"></div>
              </div>
              <span className="text-[11px] text-neutral-500">Aug</span>
            </div>

            <div className="flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full flex items-end justify-center gap-1.5 h-32">
                <div className="w-3 bg-emerald-500 rounded-t h-[80%]"></div>
                <div className="w-3 bg-rose-400 rounded-t h-[50%]"></div>
              </div>
              <span className="text-[11px] text-neutral-500">Sep</span>
            </div>

            <div className="flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full flex items-end justify-center gap-1.5 h-32">
                <div className="w-3 bg-emerald-500 rounded-t h-[85%]"></div>
                <div className="w-3 bg-rose-400 rounded-t h-[55%]"></div>
              </div>
              <span className="text-[11px] text-neutral-500">Oct</span>
            </div>

            <div className="flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full flex items-end justify-center gap-1.5 h-32">
                <div className="w-3 bg-emerald-500 rounded-t h-[95%]"></div>
                <div className="w-3 bg-rose-400 rounded-t h-[40%]"></div>
              </div>
              <span className="text-[11px] text-neutral-900 font-semibold">Nov</span>
            </div>
          </div>

          <div className="flex justify-center gap-6 text-xs pt-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-xs"></span>
              <span className="text-neutral-600">Income</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-rose-400 rounded-xs"></span>
              <span className="text-neutral-600">Expenses</span>
            </div>
          </div>
        </ChartCard>

      </div>

    </div>
  );
};

export default Analytics;
