import React from 'react';

const ForgotPassword = () => {
  return (
    <div id="forgot-password" className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
      <div className="space-y-1.5">
        <span className="inline-block px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold uppercase">
          Account Recovery
        </span>
        <h2 className="text-xl font-bold text-slate-900">Reset Your Password</h2>
        <p className="text-xs text-slate-500">
          Enter your registered email to receive a password reset link, then set a new password.
        </p>
      </div>

      <form className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Registered Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:border-emerald-600 focus:bg-white"
          />
        </div>

        <button
          type="button"
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-lg text-xs transition cursor-pointer"
        >
          Send Reset Link
        </button>

        <div className="pt-3 border-t border-slate-100 space-y-3">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Step 2: Set New Password
          </p>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">New Password</label>
            <input
              type="password"
              placeholder="Minimum 8 characters"
              className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:border-emerald-600 focus:bg-white"
            />
          </div>
          <button
            type="button"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-lg text-xs shadow-xs transition cursor-pointer"
          >
            Update Password
          </button>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
