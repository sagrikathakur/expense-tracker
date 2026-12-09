import React from 'react';

const Sidebar = ({ activePage, setActivePage, unreadCount, onOpenModal }) => {
  const links = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'transactions', label: 'Transactions' },
    { id: 'budgets', label: 'Budgets' },
    { id: 'goals', label: 'Savings Goals' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'advisor', label: 'Advisor' },
    { id: 'notifications', label: 'Notifications', badge: unreadCount },
    { id: 'profile', label: 'Profile' },
    { id: 'auth', label: 'Account' },
  ];

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-60 sticky top-16 self-start h-[calc(100vh-4rem)] overflow-y-auto border-r border-slate-200/80 bg-white py-6 px-4 justify-between gap-6">
      <div className="space-y-6">
        
        {/* Quick Actions */}
        <div className="space-y-2">
          <p className="px-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Quick Actions
          </p>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => onOpenModal('Expense')}
              className="flex items-center gap-2 w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-slate-100 text-xs font-medium text-slate-700 transition cursor-pointer"
            >
              <span className="text-slate-400 font-semibold">+</span>
              New Expense
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('Income')}
              className="flex items-center gap-2 w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-slate-100 text-xs font-medium text-slate-700 transition cursor-pointer"
            >
              <span className="text-slate-400 font-semibold">+</span>
              New Income
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-0.5 text-xs font-medium">
          <p className="px-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Workspace
          </p>
          {links.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePage(item.id)}
              className={`flex items-center justify-between w-full text-left px-3 py-2 rounded-lg transition cursor-pointer ${
                activePage === item.id
                  ? 'bg-slate-100 text-slate-900 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span className="text-[10px] font-semibold text-slate-600 bg-slate-200/70 px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

      </div>

      {/* Category Spending Mini Donut */}
      <div className="pt-4 border-t border-slate-100 space-y-2.5">
        <p className="text-[11px] font-semibold text-slate-500 text-center">Category Spending</p>
        <div className="flex justify-center">
          <svg viewBox="0 0 36 36" className="w-24 h-24 -rotate-90">
            <circle cx="18" cy="18" r="14" fill="none" stroke="#f1f5f9" strokeWidth="5" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#10b981" strokeWidth="5" strokeDasharray="36 88" strokeDashoffset="0" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#0284c7" strokeWidth="5" strokeDasharray="18 88" strokeDashoffset="-36" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#ec4899" strokeWidth="5" strokeDasharray="16 88" strokeDashoffset="-54" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#8b5cf6" strokeWidth="5" strokeDasharray="10 88" strokeDashoffset="-70" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#f59e0b" strokeWidth="5" strokeDasharray="8 88" strokeDashoffset="-80" />
          </svg>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
