import React from 'react';

const GoalCard = ({ title, category, saved, target, percentage, progressWidth, deadline, status }) => {
  return (
    <div className="bg-white border border-neutral-200 rounded-xl p-5 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="inline-block px-2 py-0.5 rounded text-[11px] font-medium bg-neutral-100 text-neutral-600 mb-1.5">
            {category}
          </span>
          <h3 className="font-semibold text-neutral-900 text-sm">{title}</h3>
        </div>
        <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
          status === 'Completed'
            ? 'bg-emerald-50 text-emerald-700'
            : status === 'Ahead'
            ? 'bg-sky-50 text-sky-700'
            : 'bg-neutral-100 text-neutral-600'
        }`}>
          {status}
        </span>
      </div>

      <div>
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-xl font-bold text-neutral-900">{saved}</span>
          <span className="text-xs text-neutral-500">of {target}</span>
        </div>
        <div className="w-full bg-neutral-100 rounded-full h-1.5">
          <div className={`bg-sky-500 h-1.5 rounded-full ${progressWidth}`}></div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-neutral-500 pt-2 border-t border-neutral-100">
        <span>{percentage} funded</span>
        <span>Target: {deadline}</span>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          className="flex-1 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white font-medium text-xs transition cursor-pointer"
        >
          + Deposit
        </button>
        <button
          type="button"
          className="px-3 py-1.5 rounded-lg bg-white hover:bg-neutral-50 text-neutral-700 border border-neutral-200 font-medium text-xs transition cursor-pointer"
        >
          Edit
        </button>
      </div>
    </div>
  );
};

export default GoalCard;
