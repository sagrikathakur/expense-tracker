import React from 'react';
import GoalCard from '../Components/GoalCard.jsx';

const SavingsGoals = () => {
  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 tracking-tight">Savings Goals</h1>
          <p className="text-xs text-neutral-500 mt-1">
            Track progress toward dedicated savings targets and upcoming milestones.
          </p>
        </div>
      </div>

      {/* Overall Summary */}
      <div className="bg-white border border-neutral-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-neutral-500">Total Saved Across Goals</span>
          <div className="text-2xl font-bold text-neutral-900 mt-0.5">$12,450.00</div>
          <p className="text-xs text-neutral-500 mt-0.5">
            Combined target: <span className="text-neutral-900 font-medium">$20,000.00</span> · 4 active goals
          </p>
        </div>

        <div className="w-full sm:w-72 space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-neutral-500">Overall progress</span>
            <span className="text-neutral-900 font-semibold">62%</span>
          </div>
          <div className="w-full bg-neutral-100 rounded-full h-1.5">
            <div className="bg-sky-500 h-1.5 rounded-full w-[62%]"></div>
          </div>
        </div>
      </div>

      {/* Create Goal Row */}
      <div className="bg-white border border-neutral-200 rounded-xl p-5">
        <h2 className="text-xs font-semibold text-neutral-900 mb-3">Create a New Goal</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[11px] font-medium text-neutral-500 mb-1">Goal Name</label>
            <input
              type="text"
              placeholder="e.g. Emergency Fund"
              className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-neutral-500 mb-1">Target Amount</label>
            <input
              type="number"
              placeholder="5000"
              className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-neutral-500 mb-1">Category</label>
            <select className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white">
              <option>Safety Net</option>
              <option>Travel</option>
              <option>Education</option>
              <option>Hardware</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-neutral-500 mb-1">Target Date</label>
            <input
              type="date"
              className="w-full bg-neutral-50 text-xs text-neutral-900 border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div className="flex items-end">
            <button
              type="button"
              className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-medium text-xs py-2 rounded-lg transition cursor-pointer"
            >
              Add Goal
            </button>
          </div>
        </div>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
          title="Workstation Laptop"
          category="Hardware"
          saved="$1,800"
          target="$2,000"
          percentage="90%"
          progressWidth="w-[90%]"
          deadline="Jan 2027"
          status="Ahead"
        />
        <GoalCard
          title="Family Vacation"
          category="Travel"
          saved="$1,450"
          target="$3,000"
          percentage="48%"
          progressWidth="w-[48%]"
          deadline="Aug 2027"
          status="On Track"
        />
        <GoalCard
          title="Course Certification"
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
