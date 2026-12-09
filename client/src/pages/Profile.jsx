import React, { useState } from 'react';

const Profile = ({ user, setUser }) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [currency, setCurrency] = useState(user.currency);
  const [incomeTarget, setIncomeTarget] = useState(user.incomeTarget);
  const [savedNotice, setSavedNotice] = useState(false);

  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleSave = (e) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      name: name.trim() || prev.name,
      email: email.trim() || prev.email,
      currency,
      incomeTarget: Number(incomeTarget) || prev.incomeTarget,
    }));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-6">
      
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Profile &amp; Settings</h1>
        <p className="text-xs text-slate-500 mt-1">
          Manage your account details, default currency, and alert preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-lg font-bold flex items-center justify-center mx-auto">
            {initials || 'JS'}
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">{user.name}</h2>
            <p className="text-xs text-slate-500">{user.email}</p>
          </div>
          <div className="flex justify-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700">
              Personal
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-sky-50 text-sky-700">
              {user.currency}
            </span>
          </div>
          <div className="pt-4 border-t border-slate-100 text-xs text-slate-400">
            Member since November 2026
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          
          <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Account Information</h3>
              {savedNotice && (
                <span className="text-xs font-medium text-emerald-600">Changes saved</span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Default Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
                >
                  <option value="USD ($)">USD ($)</option>
                  <option value="INR (₹)">INR (₹)</option>
                  <option value="EUR (€)">EUR (€)</option>
                  <option value="GBP (£)">GBP (£)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Monthly Income Target</label>
                <input
                  type="number"
                  value={incomeTarget}
                  onChange={(e) => setIncomeTarget(e.target.value)}
                  className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-slate-900 hover:bg-slate-800 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">Notification Preferences</h3>
            <div className="space-y-2.5 text-xs text-slate-700">
              <label className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-slate-50/50 cursor-pointer">
                <span>Budget threshold warnings (at 85% usage)</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-sky-600" />
              </label>
              <label className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-slate-50/50 cursor-pointer">
                <span>Monthly spending summary email</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-sky-600" />
              </label>
              <label className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-slate-50/50 cursor-pointer">
                <span>Goal completion reminders</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-sky-600" />
              </label>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;
