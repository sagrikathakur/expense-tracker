import React from 'react';

const Login = () => {
  return (
    <div className="bg-white border border-neutral-200 rounded-2xl p-6 space-y-5">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-neutral-900">Sign In</h2>
        <p className="text-xs text-neutral-500">Access your personal finance workspace.</p>
      </div>

      <form className="space-y-3.5">
        <div>
          <label className="block text-xs font-medium text-neutral-700 mb-1">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-medium text-neutral-700">Password</label>
            <a href="#forgot-password" className="text-[11px] font-medium text-sky-600 hover:underline">
              Forgot password?
            </a>
          </div>
          <input
            type="password"
            placeholder="Enter password"
            className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2">
          <input id="remember-me" type="checkbox" className="w-3.5 h-3.5 accent-sky-500" />
          <label htmlFor="remember-me" className="text-xs text-neutral-600">
            Keep me signed in
          </label>
        </div>

        <button
          type="button"
          className="w-full bg-sky-500 hover:bg-sky-600 text-white font-medium py-2 rounded-lg text-xs transition cursor-pointer"
        >
          Sign In
        </button>
      </form>

      <p className="text-center text-xs text-neutral-500 pt-2 border-t border-neutral-100">
        No account yet?{' '}
        <a href="#register" className="text-sky-600 font-medium hover:underline">
          Create one
        </a>
      </p>
    </div>
  );
};

export default Login;
