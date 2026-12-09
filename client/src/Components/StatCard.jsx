import React from 'react';

const StatCard = ({ title, value, tone = 'neutral', iconType = 'neutral' }) => {
  const valueColors = {
    neutral: 'text-neutral-900',
    income: 'text-emerald-600',
    expense: 'text-rose-500',
  };

  return (
    <div className="bg-white border border-neutral-200 rounded-xl p-5 flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-neutral-700">{title}</span>
        {iconType === 'up' && (
          <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        )}
        {iconType === 'down' && (
          <svg className="w-4 h-4 text-rose-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" />
          </svg>
        )}
        {iconType === 'swap' && (
          <svg className="w-4 h-4 text-neutral-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
          </svg>
        )}
      </div>

      <div className={`text-2xl font-bold tracking-tight ${valueColors[tone] || valueColors.neutral}`}>
        {value}
      </div>
    </div>
  );
};

export default StatCard;
