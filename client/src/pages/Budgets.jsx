import React, { useState, useMemo } from 'react';

const Budgets = ({ budgets, transactions, onAddBudget }) => {
  const [newCategory, setNewCategory] = useState('');
  const [newLimit, setNewLimit] = useState('');

  const getSpent = (category) =>
    transactions
      .filter((t) => t.type === 'Expense' && t.category.toLowerCase() === category.toLowerCase())
      .reduce((sum, t) => sum + t.amount, 0);

  const summary = useMemo(() => {
    const totalLimit = budgets.reduce((sum, b) => sum + b.limit, 0);
    const totalSpent = budgets.reduce((sum, b) => sum + getSpent(b.category), 0);
    const pct = totalLimit > 0 ? Math.min(Math.round((totalSpent / totalLimit) * 100), 100) : 0;
    return {
      totalLimit,
      totalSpent,
      remaining: totalLimit - totalSpent,
      pct,
    };
  }, [budgets, transactions]);

  const handleAddBudget = (e) => {
    e.preventDefault();
    const numericLimit = parseFloat(newLimit);
    if (!newCategory.trim() || Number.isNaN(numericLimit) || numericLimit <= 0) return;

    onAddBudget({
      category: newCategory.trim(),
      limit: numericLimit,
    });

    setNewCategory('');
    setNewLimit('');
  };

  return (
    <div className="space-y-6">
      
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Monthly Budgets</h1>
        <p className="text-xs text-slate-500 mt-1">
          Spending is automatically calculated from your recorded expense transactions.
        </p>
      </div>

      {/* Overall Summary */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-medium text-slate-500">Total Monthly Budget</span>
          <div className="text-2xl font-bold text-slate-900 mt-0.5 tabular-nums">
            ${summary.totalLimit.toLocaleString()}
          </div>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            Spent: <span className="text-slate-900 font-semibold">${summary.totalSpent.toLocaleString()}</span> · Remaining:{' '}
            <span className={summary.remaining >= 0 ? 'text-emerald-600 font-semibold' : 'text-rose-600 font-semibold'}>
              ${summary.remaining.toLocaleString()}
            </span>
          </p>
        </div>

        <div className="w-full md:w-72 space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">{summary.pct}% used</span>
            <span className="text-slate-900 font-medium">
              {summary.remaining >= 0 ? 'On track' : 'Over total limit'}
            </span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-1.5 rounded-full transition-all duration-300 ${
                summary.remaining < 0 ? 'bg-rose-500' : 'bg-sky-600'
              }`}
              style={{ width: `${summary.pct}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Add Budget Form */}
      <form onSubmit={handleAddBudget} className="bg-white border border-slate-200 rounded-xl p-5">
        <h2 className="text-xs font-semibold text-slate-900 mb-3">Create Budget Limit</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Category Name</label>
            <input
              type="text"
              required
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="e.g. Healthcare or Subscriptions"
              className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Monthly Limit ($)</label>
            <input
              type="number"
              min="1"
              required
              value={newLimit}
              onChange={(e) => setNewLimit(e.target.value)}
              placeholder="300"
              className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs py-2 rounded-lg transition cursor-pointer"
            >
              + Add Budget
            </button>
          </div>
        </div>
      </form>

      {/* Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {budgets.map((item) => {
          const spent = getSpent(item.category);
          const rawPct = Math.round((spent / item.limit) * 100);
          const barPct = Math.min(rawPct, 100);
          const isOver = spent > item.limit;
          const isNear = !isOver && rawPct >= 85;

          return (
            <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900 text-sm">{item.category}</h3>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                    isOver
                      ? 'bg-rose-50 text-rose-700'
                      : isNear
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {isOver ? 'Over limit' : isNear ? 'Near limit' : 'On track'}
                </span>
              </div>

              <div className={`text-lg font-bold tabular-nums ${isOver ? 'text-rose-600' : 'text-slate-900'}`}>
                ${spent.toLocaleString()}{' '}
                <span className="text-xs font-normal text-slate-500">/ ${item.limit.toLocaleString()}</span>
              </div>

              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isOver ? 'bg-rose-500' : isNear ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${barPct}%` }}
                ></div>
              </div>

              <div className={`flex justify-between text-[11px] ${isOver ? 'text-rose-600 font-medium' : 'text-slate-500'}`}>
                <span>{rawPct}% used</span>
                <span>
                  {isOver
                    ? `+$${(spent - item.limit).toLocaleString()} over`
                    : `$${(item.limit - spent).toLocaleString()} left`}
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default Budgets;
