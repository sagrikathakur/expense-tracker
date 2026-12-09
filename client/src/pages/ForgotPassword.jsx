import React, { useState } from 'react';

const ForgotPassword = ({ onSwitchView }) => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-slate-900">Reset Password</h2>
        <p className="text-xs text-slate-500">Enter your registered email to receive a reset link.</p>
      </div>

      {sent && (
        <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
          Reset instructions sent to {email}.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Registered Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 rounded-lg text-xs transition cursor-pointer"
        >
          Send Reset Link
        </button>
      </form>

      <p className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
        Remembered your password?{' '}
        <button
          type="button"
          onClick={() => onSwitchView('login')}
          className="text-sky-600 font-medium hover:underline cursor-pointer"
        >
          Back to Sign In
        </button>
      </p>
    </div>
  );
};

export default ForgotPassword;
