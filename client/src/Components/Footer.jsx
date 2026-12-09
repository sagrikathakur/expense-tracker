import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-neutral-200 text-neutral-500 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-sky-500 flex items-center justify-center text-white">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
                </svg>
              </div>
              <span className="font-semibold text-sm text-neutral-900">FinLedger</span>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed">
              A clean personal finance workspace for tracking income, expenses, budgets, and savings goals.
            </p>
          </div>

          <div>
            <h4 className="text-neutral-900 text-xs font-semibold mb-3">Workspace</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#dashboard" className="hover:text-neutral-900 transition">Dashboard</a></li>
              <li><a href="#transactions" className="hover:text-neutral-900 transition">Transactions</a></li>
              <li><a href="#budgets" className="hover:text-neutral-900 transition">Budgets</a></li>
              <li><a href="#goals" className="hover:text-neutral-900 transition">Savings Goals</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-neutral-900 text-xs font-semibold mb-3">Insights</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#analytics" className="hover:text-neutral-900 transition">Analytics</a></li>
              <li><a href="#ai-assistant" className="hover:text-neutral-900 transition">Financial Advisor</a></li>
              <li><a href="#notifications" className="hover:text-neutral-900 transition">Alerts</a></li>
              <li><a href="#profile" className="hover:text-neutral-900 transition">Preferences</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-neutral-900 text-xs font-semibold mb-3">Account</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#auth" className="hover:text-neutral-900 transition">Sign In</a></li>
              <li><a href="#register" className="hover:text-neutral-900 transition">Create Account</a></li>
              <li><a href="#forgot-password" className="hover:text-neutral-900 transition">Password Recovery</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-4">
          <p>© 2026 FinLedger. Personal Finance Tracker.</p>
          <div className="flex gap-6">
            <a href="#profile" className="hover:text-neutral-600">Privacy</a>
            <a href="#auth" className="hover:text-neutral-600">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
