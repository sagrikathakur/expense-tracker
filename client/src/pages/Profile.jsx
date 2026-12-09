import React from 'react';

const Profile = () => {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Profile & Settings</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Manage your personal details, currency preferences, and smart notification settings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Profile Summary Card (No Image - Initials Badge) */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs text-center">
          <div className="w-20 h-20 rounded-full bg-emerald-600 text-white text-2xl font-extrabold flex items-center justify-center mx-auto shadow-md shadow-emerald-600/20">
            JS
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">John Smith</h2>
            <p className="text-xs text-slate-500">john.smith@example.com</p>
          </div>
          <div className="flex justify-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Personal Plan
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
              USD ($)
            </span>
          </div>
          <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-1">
            <p>Member since November 2026</p>
            <p className="text-emerald-600 font-semibold">Protected Account Enabled</p>
          </div>
        </div>

        {/* Right Form & Preferences */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Personal Information */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Account Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  defaultValue="John Smith"
                  className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  defaultValue="john.smith@example.com"
                  className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Currency</label>
                <select className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-600 focus:bg-white">
                  <option>USD ($) - US Dollar</option>
                  <option>INR (₹) - Indian Rupee</option>
                  <option>EUR (€) - Euro</option>
                  <option>GBP (£) - British Pound</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Monthly Income Target</label>
                <input
                  type="number"
                  defaultValue="6250"
                  className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-lg text-xs shadow-xs transition cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Alert & AI Preferences</h3>
            <div className="space-y-3 text-xs text-slate-700">
              <label className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
                <span>Budget threshold warnings (at 85% usage)</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-emerald-600" />
              </label>
              <label className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
                <span>Weekly AI spending insights & savings tips</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-emerald-600" />
              </label>
              <label className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
                <span>Unusual transaction notifications</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-emerald-600" />
              </label>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;
