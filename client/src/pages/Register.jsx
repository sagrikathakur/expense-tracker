import React from 'react';

const Register = () => {
  return (
    <div id="register" className="bg-white border border-neutral-200 rounded-2xl p-6 space-y-5">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-neutral-900">Create Account</h2>
        <p className="text-xs text-neutral-500">Set up your personal finance ledger.</p>
      </div>

      <form className="space-y-3.5">
        <div>
          <label className="block text-xs font-medium text-neutral-700 mb-1">Full Name</label>
          <input
            type="text"
            placeholder="John Smith"
            className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-neutral-700 mb-1">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1">Password</label>
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1">Confirm</label>
            <input
              type="password"
              placeholder="Repeat password"
              className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-neutral-700 mb-1">Currency</label>
          <select className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white">
            <option>USD ($)</option>
            <option>INR (₹)</option>
            <option>EUR (€)</option>
            <option>GBP (£)</option>
          </select>
        </div>

        <button
          type="button"
          className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-medium py-2 rounded-lg text-xs transition cursor-pointer"
        >
          Create Account
        </button>
      </form>

      <p className="text-center text-xs text-neutral-500 pt-2 border-t border-neutral-100">
        Already have an account?{' '}
        <a href="#auth" className="text-sky-600 font-medium hover:underline">
          Sign In
        </a>
      </p>
    </div>
  );
};

export default Register;
