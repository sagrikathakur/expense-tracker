import React, { useState } from 'react';

const Login = ({ onSwitchView, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setStatus('Please enter both email and password.');
      return;
    }
    onLoginSuccess(email.trim());
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-slate-900">Sign In</h2>
        <p className="text-xs text-slate-500">Access your personal finance workspace.</p>
      </div>

      {status && (
        <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
          {status}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-medium text-slate-700">Password</label>
            <button
              type="button"
              onClick={() => onSwitchView('forgot')}
              className="text-[11px] font-medium text-sky-600 hover:underline cursor-pointer"
            >
              Forgot password?
            </button>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-sky-600 hover:bg-sky-700 text-white font-medium py-2.5 rounded-lg text-xs transition cursor-pointer"
        >
          Sign In
        </button>
      </form>

      <p className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
        No account yet?{' '}
        <button
          type="button"
          onClick={() => onSwitchView('register')}
          className="text-sky-600 font-medium hover:underline cursor-pointer"
        >
          Create one
        </button>
      </p>
    </div>
  );
};

export default Login;
