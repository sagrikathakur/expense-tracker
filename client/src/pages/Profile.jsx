import React from 'react';

const Profile = () => {
  return (
    <div className="space-y-6">
      
      <div>
        <h1 className="text-xl font-bold text-neutral-900 tracking-tight">Profile &amp; Settings</h1>
        <p className="text-xs text-neutral-500 mt-1">
          Manage your account details, default currency, and alert preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Summary Card (No Image - Initials Circle) */}
        <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4 text-center">
          <div className="w-16 h-16 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-800 text-lg font-bold flex items-center justify-center mx-auto">
            JS
          </div>
          <div>
            <h2 className="text-sm font-semibold text-neutral-900">John Smith</h2>
            <p className="text-xs text-neutral-500">john.smith@example.com</p>
          </div>
          <div className="flex justify-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-neutral-100 text-neutral-700">
              Personal
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-sky-50 text-sky-700">
              USD ($)
            </span>
          </div>
          <div className="pt-4 border-t border-neutral-100 text-xs text-neutral-400">
            Member since November 2026
          </div>
        </div>

        {/* Right Details & Preferences */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
            <h3 className="text-sm font-semibold text-neutral-900">Account Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-1">Full Name</label>
                <input
                  type="text"
                  defaultValue="John Smith"
                  className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-1">Email Address</label>
                <input
                  type="email"
                  defaultValue="john.smith@example.com"
                  className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-1">Default Currency</label>
                <select className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white">
                  <option>USD ($)</option>
                  <option>INR (₹)</option>
                  <option>EUR (€)</option>
                  <option>GBP (£)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-1">Monthly Income Target</label>
                <input
                  type="number"
                  defaultValue="5800"
                  className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                className="bg-neutral-900 hover:bg-neutral-800 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>

          <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-3">
            <h3 className="text-sm font-semibold text-neutral-900">Notification Preferences</h3>
            <div className="space-y-2.5 text-xs text-neutral-700">
              <label className="flex items-center justify-between p-3 rounded-lg border border-neutral-200 bg-neutral-50/50 cursor-pointer">
                <span>Budget threshold warnings (at 85% usage)</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-sky-500" />
              </label>
              <label className="flex items-center justify-between p-3 rounded-lg border border-neutral-200 bg-neutral-50/50 cursor-pointer">
                <span>Monthly spending summary email</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-sky-500" />
              </label>
              <label className="flex items-center justify-between p-3 rounded-lg border border-neutral-200 bg-neutral-50/50 cursor-pointer">
                <span>Goal completion reminders</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-sky-500" />
              </label>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;
