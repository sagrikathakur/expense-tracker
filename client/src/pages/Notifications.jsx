import React from 'react';
import NotificationItem from '../Components/NotificationItem.jsx';

const Notifications = () => {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Smart Notifications</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Stay ahead with budget threshold alerts, unusual spending notices, and AI financial updates.
          </p>
        </div>
        <button
          type="button"
          className="px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-semibold shadow-xs transition cursor-pointer"
        >
          Mark All as Read
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer">
          All (4)
        </button>
        <button type="button" className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-medium cursor-pointer">
          Budget Alerts
        </button>
        <button type="button" className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-medium cursor-pointer">
          Unusual Spending
        </button>
        <button type="button" className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-medium cursor-pointer">
          Goal Reminders
        </button>
        <button type="button" className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-medium cursor-pointer">
          Monthly Summaries
        </button>
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        <NotificationItem
          type="warning"
          title="Dining Out Budget Exceeded"
          badge="Over Budget"
          message="Your Dining Out & Cafes spending reached $340.00 against a monthly limit of $300.00 (113%)."
          time="2 hours ago"
          isUnread={true}
        />
        <NotificationItem
          type="alert"
          title="Utilities Approaching Limit"
          badge="Budget Alert"
          message="You have used 90% of your Utilities budget ($180 of $200). $20 remaining for November."
          time="Yesterday at 6:15 PM"
          isUnread={true}
        />
        <NotificationItem
          type="success"
          title="Certification Course Goal Reached!"
          badge="Goal Milestone"
          message="Congratulations! You reached 100% ($2,000) of your Certification Course Fund target."
          time="2 days ago"
          isUnread={true}
        />
        <NotificationItem
          type="info"
          title="November AI Financial Summary Ready"
          badge="Monthly Report"
          message="Your net savings rate improved to 42.5% this month. View your full AI spending breakdown in the Analytics section."
          time="5 days ago"
          isUnread={false}
        />
      </div>

    </div>
  );
};

export default Notifications;
