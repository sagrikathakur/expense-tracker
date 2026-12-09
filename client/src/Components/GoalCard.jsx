import React from 'react';

const GoalCard = ({ goal, onDeposit }) => {
  const percentage = Math.min(Math.round((goal.saved / goal.target) * 100), 100);
  const status =
    percentage >= 100 ? 'Completed' : percentage >= 70 ? 'Ahead' : 'On Track';

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="inline-block px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-600 mb-1.5">
            {goal.category}
          </span>
          <h3 className="font-semibold text-slate-900 text-sm">{goal.title}</h3>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
            status === 'Completed'
              ? 'bg-emerald-50 text-emerald-700'
              : status === 'Ahead'
              ? 'bg-sky-50 text-sky-700'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          {status}
        </span>
      </div>

      <div>
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-xl font-bold text-slate-900 tabular-nums">
            ${goal.saved.toLocaleString()}
          </span>
          <span className="text-xs text-slate-500 tabular-nums">
            of ${goal.target.toLocaleString()}
          </span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-sky-600 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
        <span>{percentage}% funded</span>
        <span>Target: {goal.deadline}</span>
      </div>

      <button
        type="button"
        disabled={percentage >= 100}
        onClick={() => onDeposit(goal.id, 100)}
        className="w-full py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 text-white font-medium text-xs transition cursor-pointer disabled:cursor-not-allowed"
      >
        {percentage >= 100 ? 'Goal Completed' : '+ Deposit $100'}
      </button>
    </div>
  );
};

export default GoalCard;
