import React from 'react';
import Navbar from './Components/Navbar.jsx';
import Sidebar from './Components/Sidebar.jsx';
import Footer from './Components/Footer.jsx';
import Home from './pages/Home.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Transactions from './pages/Transactions.jsx';
import Budgets from './pages/Budgets.jsx';
import SavingsGoals from './pages/SavingsGoals.jsx';
import Analytics from './pages/Analytics.jsx';
import AIAssistant from './pages/AIAssistant.jsx';
import Notifications from './pages/Notifications.jsx';
import Profile from './pages/Profile.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';

const App = () => {
  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen flex flex-col font-sans selection:bg-emerald-600 selection:text-white">
      
      {/* 1. Header / Navbar */}
      <Navbar />

      {/* App Shell: Sidebar + Main Content */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        
        {/* Left Navigation Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8 space-y-14 min-w-0">
          
          {/* Section 1: Landing Overview */}
          <section id="home" className="scroll-mt-20">
            <Home />
          </section>

          {/* Section 2: Personalized Financial Dashboard */}
          <section id="dashboard" className="scroll-mt-20 pt-8 border-t border-slate-200">
            <Dashboard />
          </section>

          {/* Section 3: Income & Expense Transaction Management */}
          <section id="transactions" className="scroll-mt-20 pt-8 border-t border-slate-200">
            <Transactions />
          </section>

          {/* Section 4: Budget Management & Spending Limits */}
          <section id="budgets" className="scroll-mt-20 pt-8 border-t border-slate-200">
            <Budgets />
          </section>

          {/* Section 5: Savings Goals */}
          <section id="goals" className="scroll-mt-20 pt-8 border-t border-slate-200">
            <SavingsGoals />
          </section>

          {/* Section 6: Spending Trends & Analytics */}
          <section id="analytics" className="scroll-mt-20 pt-8 border-t border-slate-200">
            <Analytics />
          </section>

          {/* Section 7: AI-Powered Financial Assistant & Insights */}
          <section id="ai-assistant" className="scroll-mt-20 pt-8 border-t border-slate-200">
            <AIAssistant />
          </section>

          {/* Section 8: Smart Notifications */}
          <section id="notifications" className="scroll-mt-20 pt-8 border-t border-slate-200">
            <Notifications />
          </section>

          {/* Section 9: User Profile & Settings */}
          <section id="profile" className="scroll-mt-20 pt-8 border-t border-slate-200">
            <Profile />
          </section>

          {/* Section 10: Authentication Pages (Login, Register, Forgot Password) */}
          <section id="auth" className="scroll-mt-20 pt-8 border-t border-slate-200 space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Authentication Screens</h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Ready-to-connect Login, Registration, and Password Recovery pages for when you add routing and auth state.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              <Login />
              <Register />
              <ForgotPassword />
            </div>
          </section>

        </main>
      </div>

      {/* Footer */}
      <Footer />
      
    </div>
  );
};

export default App;
