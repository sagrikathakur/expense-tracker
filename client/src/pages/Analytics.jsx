import React, { useState, useMemo } from 'react';
import ChartCard from '../Components/ChartCard.jsx';

const Analytics = ({ transactions, totals }) => {
  const [timeframe, setTimeframe] = useState('Month');

  const categoryBreakdown = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === 'Expense')
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });

    const totalExp = Object.values(map).reduce((sum, val) => sum + val, 0) || 1;
    const palette = ['bg-emerald-500', 'bg-sky-500', 'bg-pink-500', 'bg-violet-500', 'bg-amber-500', 'bg-rose-500'];

    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .map(([name, amount], idx) => ({
        name,
        amount,
        pct: Math.round((amount / totalExp) * 100),
        color: palette[idx % palette.length],
      }));
  }, [transactions]);

  const topCategory = categoryBreakdown[0]?.name || 'None';
  const topPct = categoryBreakdown[0]?.pct || 0;
  const multiplier = timeframe === 'Year' ? 12 : timeframe === 'Quarter' ? 3 : 1;

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Analytics</h1>
          <p className="text-xs text-slate-500 mt-1">
            Live breakdown of spending categories and cash flow trends.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 bg-white border border-slate-200 p-1 rounded-lg text-xs">
          {['Month', 'Quarter', 'Year'].map((period) => (
            <button
              key={period}
              type="button"
              onClick={() => setTimeframe(period)}
              className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
                timeframe === period
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <span className="text-xs text-slate-500">Projected {timeframe} Expense</span>
          <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            ${(totals.expense * multiplier).toLocaleString()}
          </div>
          <p className="text-xs text-slate-500 mt-1">Based on current ledger entries</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <span className="text-xs text-slate-500">Savings Rate</span>
          <div className="text-2xl font-bold text-emerald-600 mt-1 tabular-nums">
            {totals.savingsRate}%
          </div>
          <p className="text-xs text-slate-500 mt-1">Net cash flow vs. total income</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <span className="text-xs text-slate-500">Top Expense Category</span>
          <div className="text-2xl font-bold text-slate-900 mt-1">{topCategory}</div>
          <p className="text-xs text-slate-500 mt-1">{topPct}% of total spending</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <ChartCard
          title="Category Spending Breakdown"
          subtitle="Calculated directly from your expense transactions"
          badge={timeframe}
        >
          <div className="space-y-3 pt-1">
            {categoryBreakdown.map((item) => (
              <div key={item.name} className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-700 font-medium">
                    <span className={`w-2.5 h-2.5 rounded-xs ${item.color}`}></span>
                    {item.name}
                  </span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    ${(item.amount * multiplier).toLocaleString()} ({item.pct}%)
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-1.5 rounded-full ${item.color}`}
                    style={{ width: `${item.pct}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard
          title="Cash Flow Comparison"
          subtitle={`Inflow vs. outflow (${timeframe} view)`}
        >
          <div className="grid grid-cols-4 gap-4 h-44 items-end pt-4 border-b border-slate-200 text-center">
            {[
              { label: 'Aug', inc: '72%', exp: '44%' },
              { label: 'Sep', inc: '78%', exp: '49%' },
              { label: 'Oct', inc: '84%', exp: '54%' },
              { label: 'Nov', inc: '94%', exp: `${Math.min(Math.round((totals.expense / (totals.income || 1)) * 94), 94)}%` },
            ].map((bar) => (
              <div key={bar.label} className="flex flex-col items-center gap-1.5 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1.5 h-32">
                  <div className="w-3 bg-emerald-500 rounded-t" style={{ height: bar.inc }}></div>
                  <div className="w-3 bg-rose-400 rounded-t" style={{ height: bar.exp }}></div>
                </div>
                <span className="text-[11px] text-slate-600 font-medium">{bar.label}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-6 text-xs pt-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-xs"></span>
              <span className="text-slate-600">Income</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-rose-400 rounded-xs"></span>
              <span className="text-slate-600">Expenses</span>
            </div>
          </div>
        </ChartCard>

      </div>

    </div>
  );
};

export default Analytics;
