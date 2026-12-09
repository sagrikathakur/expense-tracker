import React, { useState } from 'react';

const AIAssistant = ({ transactions, budgets, totals }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'advisor',
      text: `You have recorded ${transactions.length} transactions so far. Your current monthly income is $${totals.income.toLocaleString()}, expenses total $${totals.expense.toLocaleString()}, and your savings rate is ${totals.savingsRate}%. Ask me anything about your spending or budgets.`,
    },
  ]);

  const buildReply = (question) => {
    const q = question.toLowerCase();
    const expenseByCategory = {};
    transactions
      .filter((t) => t.type === 'Expense')
      .forEach((t) => {
        expenseByCategory[t.category] = (expenseByCategory[t.category] || 0) + t.amount;
      });

    const sortedCategories = Object.entries(expenseByCategory).sort((a, b) => b[1] - a[1]);
    const topCat = sortedCategories[0];

    const overBudgetList = budgets.filter(
      (b) => (expenseByCategory[b.category] || 0) > b.limit
    );

    if (q.includes('most') || q.includes('highest') || q.includes('spending')) {
      return topCat
        ? `Your highest spending category is ${topCat[0]} at $${topCat[1].toLocaleString()}, out of $${totals.expense.toLocaleString()} total expenses.`
        : 'No expense transactions have been recorded yet.';
    }

    if (q.includes('budget') || q.includes('over') || q.includes('trim')) {
      if (overBudgetList.length === 0) {
        return 'All of your tracked budget categories are currently within their monthly limits.';
      }
      const names = overBudgetList
        .map((b) => `${b.category} ($${expenseByCategory[b.category]} / $${b.limit})`)
        .join(', ');
      return `Categories currently over budget: ${names}. Reducing discretionary spending here will immediately improve your net cash flow.`;
    }

    if (q.includes('save') || q.includes('saving')) {
      const targetSave = Math.round(totals.expense * 0.15);
      return `Your current net cash flow is $${totals.netCashFlow.toLocaleString()} (${totals.savingsRate}% savings rate). Trimming discretionary categories by 15% would free up an extra ~$${targetSave.toLocaleString()} per month.`;
    }

    return `Summary: Income $${totals.income.toLocaleString()}, Expenses $${totals.expense.toLocaleString()}, Net Cash Flow $${totals.netCashFlow.toLocaleString()}. Top expense: ${
      topCat ? `${topCat[0]} ($${topCat[1].toLocaleString()})` : 'N/A'
    }.`;
  };

  const sendMessage = (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg = { id: Date.now(), sender: 'user', text: trimmed };
    const replyMsg = { id: Date.now() + 1, sender: 'advisor', text: buildReply(trimmed) };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const quickPrompts = [
    'Where am I spending the most?',
    'Which categories are over budget?',
    'How can I save more this month?',
  ];

  return (
    <div className="space-y-6">
      
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Financial Advisor</h1>
        <p className="text-xs text-slate-500 mt-1">
          Interactive Q&amp;A analyzing your live transactions and budget data.
        </p>
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-2">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => sendMessage(prompt)}
            className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs text-slate-700 hover:border-slate-400 transition cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Box */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col h-[460px]">
        
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg) =>
            msg.sender === 'user' ? (
              <div key={msg.id} className="flex justify-end">
                <div className="bg-sky-600 text-white text-xs sm:text-sm px-4 py-2.5 rounded-2xl rounded-br-xs max-w-md">
                  {msg.text}
                </div>
              </div>
            ) : (
              <div key={msg.id} className="flex items-start gap-3 max-w-xl">
                <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[11px] font-semibold text-slate-700 flex-shrink-0">
                  FA
                </div>
                <div className="bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm px-4 py-3 rounded-2xl rounded-tl-xs leading-relaxed">
                  {msg.text}
                </div>
              </div>
            )
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-3 border-t border-slate-200 bg-white flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about your finances..."
            className="flex-1 bg-slate-50 text-xs sm:text-sm text-slate-900 placeholder-slate-400 px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-sky-500 focus:bg-white"
          />
          <button
            type="submit"
            className="bg-sky-600 hover:bg-sky-700 text-white font-medium px-4 py-2 rounded-lg text-xs transition cursor-pointer"
          >
            Send
          </button>
        </form>

      </div>

    </div>
  );
};

export default AIAssistant;
