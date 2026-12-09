import React from 'react';

const Budgets = () => {
  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-neutral-900 tracking-tight">Monthly Budgets</h1>
          <p className="text-xs text-neutral-500 mt-1">
            Set spending caps by category and monitor remaining room.
          </p>
        </div>
        <button
          type="button"
          className="px-3.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-medium transition cursor-pointer"
        >
          + New Budget Limit
        </button>
      </div>

      {/* Overall Budget Summary */}
      <div className="bg-white border border-neutral-200 rounded-xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-medium text-neutral-500">Total Monthly Budget</span>
          <div className="text-2xl font-bold text-neutral-900 mt-0.5">$3,500.00</div>
          <p className="text-xs text-neutral-500 mt-0.5">
            Spent: <span className="text-neutral-900 font-semibold">$2,460.00</span> · Remaining: <span className="text-emerald-600 font-semibold">$1,040.00</span>
          </p>
        </div>

        <div className="w-full md:w-72 space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-neutral-500">70.2% used</span>
            <span className="text-neutral-900 font-medium">On track</span>
          </div>
          <div className="w-full bg-neutral-100 rounded-full h-1.5">
            <div className="bg-sky-500 h-1.5 rounded-full w-[70%]"></div>
          </div>
        </div>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        
        <div className="bg-white border border-neutral-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-neutral-900 text-sm">Housing &amp; Rent</h3>
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-medium">
              On track
            </span>
          </div>
          <div className="text-lg font-bold text-neutral-900">
            $950 <span className="text-xs font-normal text-neutral-500">/ $1,200</span>
          </div>
          <div className="w-full bg-neutral-100 rounded-full h-1.5">
            <div className="bg-emerald-500 h-1.5 rounded-full w-[79%]"></div>
          </div>
          <div className="flex justify-between text-[11px] text-neutral-500">
            <span>79% used</span>
            <span>$250 left</span>
          </div>
        </div>

        <div className="bg-white border border-neutral-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-neutral-900 text-sm">Groceries</h3>
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-medium">
              On track
            </span>
          </div>
          <div className="text-lg font-bold text-neutral-900">
            $450 <span className="text-xs font-normal text-neutral-500">/ $600</span>
          </div>
          <div className="w-full bg-neutral-100 rounded-full h-1.5">
            <div className="bg-emerald-500 h-1.5 rounded-full w-[75%]"></div>
          </div>
          <div className="flex justify-between text-[11px] text-neutral-500">
            <span>75% used</span>
            <span>$150 left</span>
          </div>
        </div>

        <div className="bg-white border border-neutral-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-neutral-900 text-sm">Utilities</h3>
            <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 text-[11px] font-medium">
              Near limit
            </span>
          </div>
          <div className="text-lg font-bold text-neutral-900">
            $180 <span className="text-xs font-normal text-neutral-500">/ $200</span>
          </div>
          <div className="w-full bg-neutral-100 rounded-full h-1.5">
            <div className="bg-amber-500 h-1.5 rounded-full w-[90%]"></div>
          </div>
          <div className="flex justify-between text-[11px] text-neutral-500">
            <span>90% used</span>
            <span>$20 left</span>
          </div>
        </div>

        <div className="bg-white border border-neutral-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-neutral-900 text-sm">Transport</h3>
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-medium">
              On track
            </span>
          </div>
          <div className="text-lg font-bold text-neutral-900">
            $140 <span className="text-xs font-normal text-neutral-500">/ $250</span>
          </div>
          <div className="w-full bg-neutral-100 rounded-full h-1.5">
            <div className="bg-sky-500 h-1.5 rounded-full w-[56%]"></div>
          </div>
          <div className="flex justify-between text-[11px] text-neutral-500">
            <span>56% used</span>
            <span>$110 left</span>
          </div>
        </div>

        <div className="bg-white border border-neutral-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-neutral-900 text-sm">Dining Out</h3>
            <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 text-[11px] font-medium">
              Over limit
            </span>
          </div>
          <div className="text-lg font-bold text-rose-500">
            $340 <span className="text-xs font-normal text-neutral-500">/ $300</span>
          </div>
          <div className="w-full bg-neutral-100 rounded-full h-1.5">
            <div className="bg-rose-500 h-1.5 rounded-full w-full"></div>
          </div>
          <div className="flex justify-between text-[11px] text-rose-600 font-medium">
            <span>113% used</span>
            <span>+$40 over</span>
          </div>
        </div>

        <div className="bg-white border border-neutral-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-neutral-900 text-sm">Subscriptions</h3>
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-medium">
              On track
            </span>
          </div>
          <div className="text-lg font-bold text-neutral-900">
            $80 <span className="text-xs font-normal text-neutral-500">/ $150</span>
          </div>
          <div className="w-full bg-neutral-100 rounded-full h-1.5">
            <div className="bg-sky-500 h-1.5 rounded-full w-[53%]"></div>
          </div>
          <div className="flex justify-between text-[11px] text-neutral-500">
            <span>53% used</span>
            <span>$70 left</span>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Budgets;
