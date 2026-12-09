import React, { useState, useMemo } from 'react';
import NotificationItem from '../Components/NotificationItem.jsx';

const Notifications = ({ notifications, onDismiss, onMarkAllRead }) => {
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return notifications;
    return notifications.filter((item) => item.filterGroup === filter);
  }, [notifications, filter]);

  const filters = ['All', 'Budget Alerts', 'Goals', 'Reports'];

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Notifications</h1>
          <p className="text-xs text-slate-500 mt-1">
            Budget warnings, goal updates, and monthly report alerts.
          </p>
        </div>
        <button
          type="button"
          onClick={onMarkAllRead}
          className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-medium transition cursor-pointer"
        >
          Mark all as read
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
              filter === tab
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab === 'All' ? `All (${notifications.length})` : tab}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-xs text-slate-400">
            No notifications in this category.
          </div>
        ) : (
          filtered.map((item) => (
            <NotificationItem key={item.id} item={item} onDismiss={onDismiss} />
          ))
        )}
      </div>

    </div>
  );
};

export default Notifications;
