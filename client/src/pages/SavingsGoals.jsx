import React, { useState, useMemo } from 'react';
import GoalCard from '../Components/GoalCard.jsx';

const SavingsGoals = ({ goals, onAddGoal, onDepositGoal }) => {
  const [title, setTitle] = useState('');
  const [target, setTarget] = useState('');
  const [category, setCategory] = useState('Safety Net');
  const [deadline, setDeadline] = useState('2027-06-30');

  const summary = useMemo(() => {
    const totalSaved = goals.reduce((sum, g) => sum + g.saved, 0);
    const totalTarget = goals.reduce((sum, g) => sum + g.target, 0);
    const pct = totalTarget > 0 ? Math.min(Math.round((totalSaved / totalTarget) * 100), 100) : 0;
    return { totalSaved, totalTarget, pct };
  }, [goals]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericTarget = parseFloat(target);
    if (!title.trim() || Number.isNaN(numericTarget) || numericTarget <= 0) return;

    onAddGoal({
      title: title.trim(),
      category,
      saved: 0,
      target: numericTarget,
      deadline,
    });

    setTitle('');
    setTarget('');
  };

  return (
    <div className="space-y-6">
      
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Savings Goals</h1>
        <p className="text-xs text-slate-500 mt-1">
          Track progress toward dedicated savings targets and deposit funds as you save.
        </p>
      </div>

      {/* Overall Summary */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-slate-500">Total Saved Across Goals</span>
          <div className="text-2xl font-bold text-slate-900 mt-0.5 tabular-nums">
            ${summary.totalSaved.toLocaleString()}
          </div>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            Combined target: <span className="text-slate-900 font-medium">${summary.totalTarget.toLocaleString()}</span> · {goals.length} active goals
          </p>
        </div>

        <div className="w-full sm:w-72 space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Overall progress</span>
            <span className="text-slate-900 font-semibold">{summary.pct}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-sky-600 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${summary.pct}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Create Goal Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-5">
        <h2 className="text-xs font-semibold text-slate-900 mb-3">Create a New Goal</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Goal Name</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Emergency Fund"
              className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Target Amount ($)</label>
            <input
              type="number"
              min="1"
              required
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="5000"
              className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            >
              <option value="Safety Net">Safety Net</option>
              <option value="Travel">Travel</option>
              <option value="Education">Education</option>
              <option value="Hardware">Hardware</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Target Date</label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs py-2 rounded-lg transition cursor-pointer"
            >
              Add Goal
            </button>
          </div>
        </div>
      </form>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {goals.map((goal) => (
          <GoalCard key={goal.id} goal={goal} onDeposit={onDepositGoal} />
        ))}
      </div>

    </div>
  );
};

export default SavingsGoals;
