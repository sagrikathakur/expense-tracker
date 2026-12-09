import React from 'react';

const NotificationItem = ({ type, title, message, time, badge, isUnread }) => {
  const dotColors = {
    warning: 'bg-rose-500',
    alert: 'bg-amber-500',
    success: 'bg-emerald-500',
    info: 'bg-sky-500',
  };

  const badgeColors = {
    warning: 'bg-rose-50 text-rose-700',
    alert: 'bg-amber-50 text-amber-700',
    success: 'bg-emerald-50 text-emerald-700',
    info: 'bg-sky-50 text-sky-700',
  };

  return (
    <div className={`p-4 rounded-xl border transition flex items-start justify-between gap-4 ${
      isUnread ? 'bg-white border-neutral-300' : 'bg-neutral-50/60 border-neutral-200'
    }`}>
      <div className="flex items-start gap-3">
        <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${dotColors[type] || dotColors.info}`}></span>

        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
            <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${badgeColors[type] || badgeColors.info}`}>
              {badge}
            </span>
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed">{message}</p>
          <p className="text-[11px] text-neutral-400">{time}</p>
        </div>
      </div>

      <button
        type="button"
        className="text-xs text-neutral-400 hover:text-neutral-700 font-medium whitespace-nowrap cursor-pointer"
      >
        Dismiss
      </button>
    </div>
  );
};

export default NotificationItem;
