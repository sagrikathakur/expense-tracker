import React, { useState } from 'react';

const Navbar = ({
  activePage,
  setActivePage,
  searchQuery,
  setSearchQuery,
  unreadCount,
  onOpenModal,
  user,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'transactions', label: 'Transactions' },
    { id: 'budgets', label: 'Budgets' },
    { id: 'analytics', label: 'Analytics' },
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setActivePage('transactions');
  };

  const initials = user.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 flex-shrink-0 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-sky-600 flex items-center justify-center text-white">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </div>
            <span className="font-semibold text-[15px] tracking-tight text-slate-900">
              FinLedger
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 text-[13px] font-medium">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`px-3.5 py-1.5 rounded-full transition cursor-pointer ${
                  activePage === item.id
                    ? 'bg-sky-600 text-white font-medium'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/70'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center relative">
              <svg className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activePage === 'home' && e.target.value.trim()) {
                    setActivePage('transactions');
                  }
                }}
                placeholder="Search transactions..."
                className="w-44 bg-slate-100/80 text-xs text-slate-800 placeholder-slate-400 pl-8 pr-3 py-1.5 rounded-full border border-transparent focus:outline-none focus:border-slate-300 focus:bg-white transition"
              />
            </form>

            {activePage !== 'home' && (
              <button
                type="button"
                onClick={() => onOpenModal('Expense')}
                className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition cursor-pointer"
              >
                + New Entry
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNavClick('notifications')}
              title="Notifications"
              className="relative w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500"></span>
              )}
            </button>

            {activePage === 'home' ? (
              <button
                type="button"
                onClick={() => handleNavClick('dashboard')}
                className="inline-flex items-center px-4 py-1.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium transition cursor-pointer"
              >
                Get Started
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNavClick('profile')}
                title="Profile & Settings"
                className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 hover:border-slate-400 flex items-center justify-center text-[11px] font-semibold text-slate-700 transition cursor-pointer"
              >
                {initials || 'JS'}
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden py-3 border-t border-slate-100 space-y-1 text-xs font-medium">
            {[
              ...navItems,
              { id: 'goals', label: 'Savings Goals' },
              { id: 'advisor', label: 'Advisor' },
              { id: 'notifications', label: `Notifications (${unreadCount})` },
              { id: 'profile', label: 'Profile' },
              { id: 'auth', label: 'Account' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-3 py-2 rounded-lg cursor-pointer ${
                  activePage === item.id
                    ? 'bg-sky-50 text-sky-700 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
