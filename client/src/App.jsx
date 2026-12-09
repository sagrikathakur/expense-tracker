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
    <div className="bg-white text-slate-800 min-h-screen flex flex-col font-sans selection:bg-sky-600 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar />

      {/* Landing Overview */}
      <section id="home" className="scroll-mt-16">
        <Home />
      </section>

      {/* Workspace Shell: Sticky Sidebar + Main Content */}
      <div className="flex-1 bg-slate-50/40">
        <div className="flex max-w-6xl w-full mx-auto">
          
          <Sidebar />

          <main className="flex-1 px-4 sm:px-6 lg:px-8 py-10 space-y-14 min-w-0">
            
            <section id="dashboard" className="scroll-mt-20">
              <Dashboard />
            </section>

            <section id="transactions" className="scroll-mt-20 pt-8 border-t border-slate-200/80">
              <Transactions />
            </section>

            <section id="budgets" className="scroll-mt-20 pt-8 border-t border-slate-200/80">
              <Budgets />
            </section>

            <section id="goals" className="scroll-mt-20 pt-8 border-t border-slate-200/80">
              <SavingsGoals />
            </section>

            <section id="analytics" className="scroll-mt-20 pt-8 border-t border-slate-200/80">
              <Analytics />
            </section>

            <section id="ai-assistant" className="scroll-mt-20 pt-8 border-t border-slate-200/80">
              <AIAssistant />
            </section>

            <section id="notifications" className="scroll-mt-20 pt-8 border-t border-slate-200/80">
              <Notifications />
            </section>

            <section id="profile" className="scroll-mt-20 pt-8 border-t border-slate-200/80">
              <Profile />
            </section>

            <section id="auth" className="scroll-mt-20 pt-8 border-t border-slate-200/80 space-y-5">
              <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">Account Access</h1>
                <p className="text-xs text-slate-500 mt-1">
                  Sign in, create an account, or recover your password.
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
                <Login />
                <Register />
                <ForgotPassword />
              </div>
            </section>

          </main>
        </div>
      </div>

      {/* Footer */}
      <Footer />
      
    </div>
  );
};

export default App;
