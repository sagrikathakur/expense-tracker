import React from 'react';
import GoalCard from '../Components/GoalCard.jsx';

const SavingsGoals = () => {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Savings Goals</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Create financial milestones, track your deposits, and get AI savings recommendations.
          </p>
        </div>
        <button
          type="button"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-lg text-xs shadow-sm transition cursor-pointer"
        >
          + New Savings Goal
        </button>
      </div>

      {/* Overall Summary & AI Tip */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Saved Across Goals</span>
            <div className="text-2xl font-bold text-slate-900 mt-1">$12,450.00</div>
            <p className="text-xs text-slate-500 mt-0.5">
              Target Total: <span className="text-slate-900 font-semibold">$20,000.00</span> • 4 Active Goals
            </p>
          </div>
          <div className="w-full sm:w-64">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-500 font-medium">Overall Completion</span>
              <span className="text-emerald-700 font-bold">62%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5">
              <div className="bg-emerald-600 h-2.5 rounded-full w-[62%]"></div>
            </div>
          </div>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 space-y-1.5 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold">AI TIP</span>
            <span className="text-xs font-bold text-emerald-900">Reach Goals 2 Months Earlier</span>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Automating <span className="font-bold text-slate-900">$150/month</span> from your surplus cash flow into your Emergency Fund will complete it by March 2027.
          </p>
        </div>
      </div>

      {/* Create Goal Form Template */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
        <h2 className="text-sm font-bold text-slate-900 mb-3">Create a Savings Goal</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Goal Name</label>
            <input
              type="text"
              placeholder="e.g. Emergency Fund"
              className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-600 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Target Amount ($)</label>
            <input
              type="number"
              placeholder="5000"
              className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-600 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Category</label>
            <select className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-600 focus:bg-white">
              <option>Safety Net</option>
              <option>Travel</option>
              <option>Education</option>
              <option>Tech & Gear</option>
              <option>Home & Property</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Target Date</label>
            <input
              type="date"
              className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-600 focus:bg-white"
            />
          </div>

          <div className="flex items-end">
            <button
              type="button"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-2 rounded-lg transition cursor-pointer shadow-xs"
            >
              Add Goal
            </button>
          </div>
        </div>
      </div>

      {/* Savings Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <GoalCard
          title="Emergency Safety Net"
          category="Safety Net"
          saved="$7,200"
          target="$10,000"
          percentage="72%"
          progressWidth="w-[72%]"
          deadline="Jun 2027"
          status="Ahead"
        />
        <GoalCard
          title="Workstation Laptop Upgrade"
          category="Tech & Gear"
          saved="$1,800"
          target="$2,000"
          percentage="90%"
          progressWidth="w-[90%]"
          deadline="Jan 2027"
          status="Ahead"
        />
        <GoalCard
          title="Annual Family Vacation"
          category="Travel"
          saved="$1,450"
          target="$3,000"
          percentage="48%"
          progressWidth="w-[48%]"
          deadline="Aug 2027"
          status="On Track"
        />
        <GoalCard
          title="Certification Course Fund"
          category="Education"
          saved="$2,000"
          target="$2,000"
          percentage="100%"
          progressWidth="w-full"
          deadline="Nov 2026"
          status="Completed"
        />
      </div>

    </div>
  );
};

export default SavingsGoals;
