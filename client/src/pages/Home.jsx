import React from 'react';

const Home = () => {
  return (
    <div className="bg-gradient-to-b from-sky-100/75 via-sky-50/40 to-white border-b border-slate-200/80">
      
      {/* Centered Editorial Hero */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-16 pb-12 text-center space-y-5">
        <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/90 border border-slate-200/80 text-slate-600 text-xs font-medium">
          Personal Finance &amp; Cash Flow
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-semibold text-slate-950 tracking-tight leading-[1.08]">
          Clarity for every dollar you earn and spend.
        </h1>

        <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto leading-relaxed">
          Track daily income and expenses, keep monthly budgets on target, and monitor your savings in one calm, structured workspace.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="#dashboard"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-medium transition shadow-sm shadow-sky-600/15"
          >
            Open Dashboard
          </a>
          <a
            href="#transactions"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs sm:text-sm font-medium transition"
          >
            View Ledger
          </a>
        </div>
      </div>

      {/* Floating Product Preview Frame */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-lg shadow-slate-900/5 overflow-hidden">
          
          {/* Window Top Bar */}
          <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-200"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-slate-200"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-slate-200"></span>
              <span className="ml-2 text-xs font-medium text-slate-500">Overview · November 2026</span>
            </div>
            <span className="text-xs font-semibold text-slate-900 tabular-nums">
              Balance: $24,580.00
            </span>
          </div>

          {/* Inside Preview Content */}
          <div className="p-5 sm:p-7 space-y-6">
            
            {/* 4 Clean KPI Tiles */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="rounded-xl bg-slate-50/70 border border-slate-100 p-4">
                <p className="text-[11px] font-medium text-slate-500">Monthly Income</p>
                <p className="text-xl font-semibold text-emerald-600 tabular-nums mt-1">$5,810.00</p>
              </div>

              <div className="rounded-xl bg-slate-50/70 border border-slate-100 p-4">
                <p className="text-[11px] font-medium text-slate-500">Monthly Expense</p>
                <p className="text-xl font-semibold text-rose-500 tabular-nums mt-1">$2,045.00</p>
              </div>

              <div className="rounded-xl bg-slate-50/70 border border-slate-100 p-4">
                <p className="text-[11px] font-medium text-slate-500">Net Cash Flow</p>
                <p className="text-xl font-semibold text-slate-900 tabular-nums mt-1">+$3,765.00</p>
              </div>

              <div className="rounded-xl bg-slate-50/70 border border-slate-100 p-4">
                <p className="text-[11px] font-medium text-slate-500">Savings Rate</p>
                <p className="text-xl font-semibold text-sky-600 tabular-nums mt-1">42.5%</p>
              </div>
            </div>

            {/* Ledger + Budget Split */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 pt-1">
              
              {/* Recent Activity */}
              <div className="lg:col-span-3 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-semibold text-slate-900">Recent Transactions</h2>
                  <a href="#transactions" className="text-[11px] text-slate-400 hover:text-slate-700">
                    All entries →
                  </a>
                </div>

                <div className="divide-y divide-slate-100 text-xs border-t border-slate-100">
                  <div className="py-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-medium">
                        Salary
                      </span>
                      <span className="font-medium text-slate-800">Tech Corp Payroll</span>
                    </div>
                    <span className="font-semibold text-emerald-600 tabular-nums">+$4,800.00</span>
                  </div>

                  <div className="py-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-700 text-[11px] font-medium">
                        Groceries
                      </span>
                      <span className="font-medium text-slate-800">Whole Foods Market</span>
                    </div>
                    <span className="font-medium text-slate-900 tabular-nums">-$134.20</span>
                  </div>

                  <div className="py-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium">
                        Housing
                      </span>
                      <span className="font-medium text-slate-800">Monthly Apartment Rent</span>
                    </div>
                    <span className="font-medium text-slate-900 tabular-nums">-$950.00</span>
                  </div>

                  <div className="py-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded bg-orange-50 text-orange-700 text-[11px] font-medium">
                        Transport
                      </span>
                      <span className="font-medium text-slate-800">City Transit Pass</span>
                    </div>
                    <span className="font-medium text-slate-900 tabular-nums">-$48.00</span>
                  </div>
                </div>
              </div>

              {/* Monthly Budgets */}
              <div className="lg:col-span-2 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-semibold text-slate-900">Budget Health</h2>
                  <a href="#budgets" className="text-[11px] text-slate-400 hover:text-slate-700">
                    Manage →
                  </a>
                </div>

                <div className="space-y-3.5 pt-1 border-t border-slate-100 text-xs">
                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-slate-600">Housing</span>
                      <span className="text-slate-500 tabular-nums">$950 / $1,200</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-emerald-500 h-1.5 rounded-full w-[79%]"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-slate-600">Groceries</span>
                      <span className="text-slate-500 tabular-nums">$450 / $600</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-sky-500 h-1.5 rounded-full w-[75%]"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-slate-600">Utilities</span>
                      <span className="text-amber-600 font-medium tabular-nums">$180 / $200</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-amber-500 h-1.5 rounded-full w-[90%]"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-slate-600">Transport</span>
                      <span className="text-slate-500 tabular-nums">$140 / $250</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-sky-500 h-1.5 rounded-full w-[56%]"></div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Minimal 3-Column Feature Strip (Borderless Editorial Layout) */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-slate-200/80">
          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-900">Structured Ledger</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Log income and expenses with clean categories, payment methods, and instant search.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-900">Budget Guardrails</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Set monthly category limits and spot overspending before the end of the month.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-900">Cash Flow &amp; Goals</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Compare inflow against outflow and track progress toward dedicated savings goals.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;
