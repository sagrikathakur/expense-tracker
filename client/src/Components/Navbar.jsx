import React from 'react';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-6">

          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-sky-600 flex items-center justify-center text-white">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </div>
            <span className="font-semibold text-[15px] tracking-tight text-slate-900">
              FinLedger
            </span>
          </a>

          {/* Navigation Menu */}
          <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-slate-500">
            <a href="#home" className="text-slate-900 font-semibold transition">
              Home
            </a>
            <a href="#dashboard" className="hover:text-slate-900 transition">
              Dashboard
            </a>
            <a href="#transactions" className="hover:text-slate-900 transition">
              Transactions
            </a>
            <a href="#budgets" className="hover:text-slate-900 transition">
              Budgets
            </a>
            <a href="#analytics" className="hover:text-slate-900 transition">
              Analytics
            </a>
          </nav>

          {/* Search & Primary Action */}
          <div className="flex items-center gap-3">
            <form className="hidden lg:flex items-center relative">
              <svg className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search..."
                className="w-44 bg-slate-100/80 text-xs text-slate-800 placeholder-slate-400 pl-8 pr-3 py-1.5 rounded-full border border-transparent focus:outline-none focus:border-slate-300 focus:bg-white transition"
              />
            </form>

            <a
              href="#dashboard"
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium transition"
            >
              Get Started
            </a>
          </div>

        </div>

        {/* Mobile Nav Strip (Only on small screens below md) */}
        <div className="flex md:hidden items-center gap-5 overflow-x-auto py-2.5 border-t border-slate-100 text-xs font-medium text-slate-500 whitespace-nowrap">
          <a href="#home" className="text-slate-900 font-semibold">Home</a>
          <a href="#dashboard" className="hover:text-slate-900">Dashboard</a>
          <a href="#transactions" className="hover:text-slate-900">Transactions</a>
          <a href="#budgets" className="hover:text-slate-900">Budgets</a>
          <a href="#goals" className="hover:text-slate-900">Goals</a>
          <a href="#analytics" className="hover:text-slate-900">Analytics</a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
