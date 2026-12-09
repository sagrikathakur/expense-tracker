import React from 'react';

const Login = () => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-emerald-600 flex items-center justify-center text-white font-bold text-xs">
            AI
          </div>
          <span className="font-bold text-sm text-slate-900">FinanceAI</span>
        </div>
        <h2 className="text-xl font-bold text-slate-900">Sign In to Your Account</h2>
        <p className="text-xs text-slate-500">Access your personal financial dashboard and AI insights.</p>
      </div>

      <form className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:border-emerald-600 focus:bg-white"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold text-slate-700">Password</label>
            <a href="#forgot-password" className="text-[11px] font-semibold text-emerald-600 hover:text-emerald-700">
              Forgot Password?
            </a>
          </div>
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:border-emerald-600 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            id="remember-me"
            type="checkbox"
            className="w-3.5 h-3.5 rounded border-slate-300 text-emerald-600"
          />
          <label htmlFor="remember-me" className="text-xs text-slate-600">
            Keep me signed in
          </label>
        </div>

        <button
          type="button"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-lg text-xs shadow-xs transition cursor-pointer"
        >
          Sign In
        </button>
      </form>

      <p className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
        Don&apos;t have an account?{' '}
        <a href="#register" className="text-emerald-600 font-semibold hover:underline">
          Create one
        </a>
      </p>
    </div>
  );
};

export default Login;
