import React from 'react';

const ForgotPassword = () => {
  return (
    <div id="forgot-password" className="bg-white border border-neutral-200 rounded-2xl p-6 space-y-5">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-neutral-900">Reset Password</h2>
        <p className="text-xs text-neutral-500">Request a reset link or enter your new password.</p>
      </div>

      <form className="space-y-3.5">
        <div>
          <label className="block text-xs font-medium text-neutral-700 mb-1">Registered Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
          />
        </div>

        <button
          type="button"
          className="w-full bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-200 font-medium py-2 rounded-lg text-xs transition cursor-pointer"
        >
          Send Reset Link
        </button>

        <div className="pt-3 border-t border-neutral-100 space-y-3">
          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1">New Password</label>
            <input
              type="password"
              placeholder="Minimum 8 characters"
              className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>
          <button
            type="button"
            className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-medium py-2 rounded-lg text-xs transition cursor-pointer"
          >
            Update Password
          </button>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
