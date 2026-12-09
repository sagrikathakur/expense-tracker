import React from 'react';
import NotificationItem from '../Components/NotificationItem.jsx';

const Notifications = () => {
  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 tracking-tight">Notifications</h1>
          <p className="text-xs text-neutral-500 mt-1">
            Budget warnings, goal updates, and monthly report alerts.
          </p>
        </div>
        <button
          type="button"
          className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-neutral-50 text-neutral-700 border border-neutral-200 text-xs font-medium transition cursor-pointer"
        >
          Mark all as read
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" className="px-3 py-1 rounded-full bg-neutral-900 text-white text-xs font-medium cursor-pointer">
          All (4)
        </button>
        <button type="button" className="px-3 py-1 rounded-full bg-white border border-neutral-200 text-neutral-600 hover:text-neutral-900 text-xs cursor-pointer">
          Budget Alerts
        </button>
        <button type="button" className="px-3 py-1 rounded-full bg-white border border-neutral-200 text-neutral-600 hover:text-neutral-900 text-xs cursor-pointer">
          Goals
        </button>
        <button type="button" className="px-3 py-1 rounded-full bg-white border border-neutral-200 text-neutral-600 hover:text-neutral-900 text-xs cursor-pointer">
          Reports
        </button>
      </div>

      <div className="space-y-3">
        <NotificationItem
          type="warning"
          title="Dining Out Budget Exceeded"
          badge="Over Limit"
          message="Dining Out spending reached $340.00 against a monthly limit of $300.00."
          time="2 hours ago"
          isUnread={true}
        />
        <NotificationItem
          type="alert"
          title="Utilities Approaching Limit"
          badge="90% Used"
          message="You have spent $180 of your $200 Utilities budget for November."
          time="Yesterday"
          isUnread={true}
        />
        <NotificationItem
          type="success"
          title="Course Certification Goal Completed"
          badge="Goal Reached"
          message="Your Course Certification Fund reached its $2,000 target."
          time="2 days ago"
          isUnread={true}
        />
        <NotificationItem
          type="info"
          title="November Summary Available"
          badge="Monthly Report"
          message="Your net savings rate for November is 42.5%."
          time="5 days ago"
          isUnread={false}
        />
      </div>

    </div>
  );
};

export default Notifications;
