import React from 'react';

const AIAssistant = () => {
  return (
    <div className="space-y-6">
      
      <div>
        <h1 className="text-xl font-bold text-neutral-900 tracking-tight">Financial Advisor</h1>
        <p className="text-xs text-neutral-500 mt-1">
          Ask questions about your spending patterns, monthly summaries, and budget forecasts.
        </p>
      </div>

      {/* Quick Suggestions */}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="px-3 py-1.5 rounded-full bg-white border border-neutral-200 text-xs text-neutral-700 hover:border-neutral-400 transition cursor-pointer">
          Where am I spending the most this month?
        </button>
        <button type="button" className="px-3 py-1.5 rounded-full bg-white border border-neutral-200 text-xs text-neutral-700 hover:border-neutral-400 transition cursor-pointer">
          How can I save $400 next month?
        </button>
        <button type="button" className="px-3 py-1.5 rounded-full bg-white border border-neutral-200 text-xs text-neutral-700 hover:border-neutral-400 transition cursor-pointer">
          Review active subscriptions
        </button>
      </div>

      {/* Clean Conversation Box */}
      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col h-[460px]">
        
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          
          {/* User Prompt */}
          <div className="flex justify-end">
            <div className="bg-sky-500 text-white text-xs sm:text-sm px-4 py-2.5 rounded-2xl rounded-br-xs max-w-md">
              Where did most of my spending go in November, and what should I trim?
            </div>
          </div>

          {/* Advisor Reply */}
          <div className="flex items-start gap-3 max-w-xl">
            <div className="w-7 h-7 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center text-[11px] font-semibold text-neutral-700 flex-shrink-0">
              FA
            </div>
            <div className="bg-neutral-50 border border-neutral-200 text-neutral-700 text-xs sm:text-sm p-4 rounded-2xl rounded-tl-xs space-y-3">
              <p className="font-semibold text-neutral-900">
                November Spending Breakdown
              </p>
              
              <div className="space-y-1.5 text-xs text-neutral-600 leading-relaxed">
                <p>1. <strong className="text-neutral-900">Dining Out ($340):</strong> $40 above your $300 target.</p>
                <p>2. <strong className="text-neutral-900">Subscriptions ($58/mo):</strong> 4 recurring services active.</p>
                <p>3. <strong className="text-neutral-900">Groceries ($450):</strong> Within your $600 limit with 10 days left.</p>
              </div>

              <div className="p-3 bg-white border border-neutral-200 rounded-lg text-xs text-neutral-600">
                <span className="font-semibold text-neutral-900">Suggestion:</span> Cutting two weekend delivery orders puts you back under your Dining Out cap and saves roughly $75 this month.
              </div>
            </div>
          </div>

        </div>

        {/* Input */}
        <div className="p-3 border-t border-neutral-200 bg-white">
          <form className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask a question about your finances..."
              className="flex-1 bg-neutral-50 text-xs sm:text-sm text-neutral-900 placeholder-neutral-400 px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
            <button
              type="button"
              className="bg-sky-500 hover:bg-sky-600 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};

export default AIAssistant;
