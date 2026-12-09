import React from 'react';

const NotificationItem = ({ type, title, message, time, badge, isUnread }) => {
  const badgeStyles = {
    alert: 'bg-amber-50 text-amber-700 border-amber-200',
    warning: 'bg-rose-50 text-rose-700 border-rose-200',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    info: 'bg-sky-50 text-sky-700 border-sky-200',
  };

  const iconBgStyles = {
    alert: 'bg-amber-100 text-amber-700',
    warning: 'bg-rose-100 text-rose-700',
    success: 'bg-emerald-100 text-emerald-700',
    info: 'bg-sky-100 text-sky-700',
  };

  return (
    <div className={`p-4 rounded-xl border transition flex items-start justify-between gap-4 ${
      isUnread
        ? 'bg-white border-emerald-200 shadow-xs'
        : 'bg-slate-50/70 border-slate-200'
    }`}>
      <div className="flex items-start gap-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs flex-shrink-0 ${iconBgStyles[type] || iconBgStyles.info}`}>
          {type === 'warning' ? '!' : type === 'success' ? '✓' : type === 'alert' ? '⚠' : 'i'}
        </div>

        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold text-slate-900">{title}</h3>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${badgeStyles[type] || badgeStyles.info}`}>
              {badge}
            </span>
            {isUnread && (
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            )}
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">{message}</p>
          <p className="text-[11px] text-slate-400">{time}</p>
        </div>
      </div>

      <button
        type="button"
        className="text-xs text-slate-400 hover:text-slate-700 font-medium whitespace-nowrap cursor-pointer"
      >
        Dismiss
      </button>
    </div>
  );
};

export default NotificationItem;
