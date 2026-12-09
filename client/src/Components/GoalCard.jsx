import React from 'react';

const GoalCard = ({ title, category, saved, target, percentage, progressWidth, deadline, status }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-xs hover:shadow-md transition">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="inline-block px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200 mb-1.5">
            {category}
          </span>
          <h3 className="font-bold text-slate-900 text-sm">{title}</h3>
        </div>
        <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
          status === 'Completed'
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
            : status === 'Ahead'
            ? 'bg-teal-50 text-teal-700 border-teal-200'
            : 'bg-amber-50 text-amber-700 border-amber-200'
        }`}>
          {status}
        </span>
      </div>

      <div>
        <div className="flex items-baseline justify-between mb-1.5">
          <span className="text-xl font-bold text-slate-900">{saved}</span>
          <span className="text-xs text-slate-500">of {target}</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5">
          <div className={`bg-emerald-600 h-2.5 rounded-full ${progressWidth}`}></div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
        <span>{percentage} funded</span>
        <span>Target: {deadline}</span>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          className="flex-1 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition cursor-pointer"
        >
          + Add Contribution
        </button>
        <button
          type="button"
          className="px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 font-medium text-xs transition cursor-pointer"
        >
          Edit
        </button>
      </div>
    </div>
  );
};

export default GoalCard;
