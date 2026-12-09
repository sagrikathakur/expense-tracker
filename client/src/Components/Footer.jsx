import React from 'react';

const Footer = ({ setActivePage }) => {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-500 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-sky-600 flex items-center justify-center text-white">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
                </svg>
              </div>
              <span className="font-semibold text-sm text-slate-900">FinLedger</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              A clean personal finance workspace for tracking income, expenses, budgets, and savings goals.
            </p>
          </div>

          <div>
            <h4 className="text-slate-900 text-xs font-semibold mb-3">Workspace</h4>
            <ul className="space-y-2 text-xs">
              <li><button type="button" onClick={() => setActivePage('dashboard')} className="hover:text-slate-900 transition cursor-pointer">Dashboard</button></li>
              <li><button type="button" onClick={() => setActivePage('transactions')} className="hover:text-slate-900 transition cursor-pointer">Transactions</button></li>
              <li><button type="button" onClick={() => setActivePage('budgets')} className="hover:text-slate-900 transition cursor-pointer">Budgets</button></li>
              <li><button type="button" onClick={() => setActivePage('goals')} className="hover:text-slate-900 transition cursor-pointer">Savings Goals</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 text-xs font-semibold mb-3">Insights</h4>
            <ul className="space-y-2 text-xs">
              <li><button type="button" onClick={() => setActivePage('analytics')} className="hover:text-slate-900 transition cursor-pointer">Analytics</button></li>
              <li><button type="button" onClick={() => setActivePage('advisor')} className="hover:text-slate-900 transition cursor-pointer">Advisor</button></li>
              <li><button type="button" onClick={() => setActivePage('notifications')} className="hover:text-slate-900 transition cursor-pointer">Notifications</button></li>
              <li><button type="button" onClick={() => setActivePage('profile')} className="hover:text-slate-900 transition cursor-pointer">Profile</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 text-xs font-semibold mb-3">Account</h4>
            <ul className="space-y-2 text-xs">
              <li><button type="button" onClick={() => setActivePage('auth')} className="hover:text-slate-900 transition cursor-pointer">Sign In / Register</button></li>
              <li><button type="button" onClick={() => setActivePage('profile')} className="hover:text-slate-900 transition cursor-pointer">Preferences</button></li>
            </ul>
          </div>

        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 FinLedger. Personal Finance Tracker.</p>
          <p>Built with React &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
