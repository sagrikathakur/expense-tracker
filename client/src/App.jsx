import React, { useState, useMemo } from 'react';
import Navbar from './Components/Navbar.jsx';
import Sidebar from './Components/Sidebar.jsx';
import Footer from './Components/Footer.jsx';
import TransactionModal from './Components/TransactionModal.jsx';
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
import {
  initialTransactions,
  initialBudgets,
  initialGoals,
  initialNotifications,
} from './data/sampleData.js';

const App = () => {
  const [activePage, setActivePage] = useState('home');
  const [authView, setAuthView] = useState('login');
  const [searchQuery, setSearchQuery] = useState('');

  const [transactions, setTransactions] = useState(initialTransactions);
  const [budgets, setBudgets] = useState(initialBudgets);
  const [goals, setGoals] = useState(initialGoals);
  const [notifications, setNotifications] = useState(initialNotifications);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalDefaultType, setModalDefaultType] = useState('Expense');

  const [user, setUser] = useState({
    name: 'John Smith',
    email: 'john.smith@example.com',
    currency: 'USD ($)',
    incomeTarget: 5800,
  });

  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'Income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === 'Expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const netCashFlow = income - expense;
    const savingsRate = income > 0 ? Math.max(Math.round((netCashFlow / income) * 100), 0) : 0;

    return { income, expense, netCashFlow, savingsRate };
  }, [transactions]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.isUnread).length,
    [notifications]
  );

  const handleOpenModal = (defaultType = 'Expense') => {
    setModalDefaultType(defaultType);
    setIsModalOpen(true);
  };

  const handleAddTransaction = (newTx) => {
    setTransactions((prev) => [{ id: Date.now(), ...newTx }, ...prev]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddBudget = (newBudget) => {
    setBudgets((prev) => [...prev, { id: Date.now(), ...newBudget }]);
  };

  const handleAddGoal = (newGoal) => {
    setGoals((prev) => [...prev, { id: Date.now(), ...newGoal }]);
  };

  const handleDepositGoal = (goalId, amount) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === goalId ? { ...g, saved: Math.min(g.saved + amount, g.target) } : g
      )
    );
  };

  const handleDismissNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isUnread: false })));
  };

  const handleLoginSuccess = (email) => {
    setUser((prev) => ({ ...prev, email }));
    setActivePage('dashboard');
  };

  const handleRegisterSuccess = ({ name, email, currency }) => {
    setUser((prev) => ({ ...prev, name, email, currency }));
    setActivePage('dashboard');
  };

  const renderWorkspacePage = () => {
    switch (activePage) {
      case 'dashboard':
        return (
          <Dashboard
            transactions={transactions}
            totals={totals}
            onOpenModal={handleOpenModal}
            setActivePage={setActivePage}
          />
        );
      case 'transactions':
        return (
          <Transactions
            transactions={transactions}
            onAddTransaction={handleAddTransaction}
            onDeleteTransaction={handleDeleteTransaction}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        );
      case 'budgets':
        return (
          <Budgets
            budgets={budgets}
            transactions={transactions}
            onAddBudget={handleAddBudget}
          />
        );
      case 'goals':
        return (
          <SavingsGoals
            goals={goals}
            onAddGoal={handleAddGoal}
            onDepositGoal={handleDepositGoal}
          />
        );
      case 'analytics':
        return <Analytics transactions={transactions} totals={totals} />;
      case 'advisor':
        return (
          <AIAssistant
            transactions={transactions}
            budgets={budgets}
            totals={totals}
          />
        );
      case 'notifications':
        return (
          <Notifications
            notifications={notifications}
            onDismiss={handleDismissNotification}
            onMarkAllRead={handleMarkAllRead}
          />
        );
      case 'profile':
        return <Profile user={user} setUser={setUser} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white text-slate-800 min-h-screen flex flex-col font-sans selection:bg-sky-600 selection:text-white">
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        unreadCount={unreadCount}
        onOpenModal={handleOpenModal}
        user={user}
      />

      {activePage === 'home' ? (
        <main className="flex-1">
          <Home
            setActivePage={setActivePage}
            totals={totals}
            transactions={transactions}
            budgets={budgets}
          />
        </main>
      ) : activePage === 'auth' ? (
        <main className="flex-1 bg-slate-50/50 py-14 px-4">
          <div className="max-w-md mx-auto space-y-4">
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl text-xs font-medium">
              <button
                type="button"
                onClick={() => setAuthView('login')}
                className={`py-1.5 rounded-lg cursor-pointer transition ${
                  authView === 'login' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthView('register')}
                className={`py-1.5 rounded-lg cursor-pointer transition ${
                  authView === 'register' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                }`}
              >
                Register
              </button>
              <button
                type="button"
                onClick={() => setAuthView('forgot')}
                className={`py-1.5 rounded-lg cursor-pointer transition ${
                  authView === 'forgot' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                }`}
              >
                Reset
              </button>
            </div>

            {authView === 'login' && (
              <Login onSwitchView={setAuthView} onLoginSuccess={handleLoginSuccess} />
            )}
            {authView === 'register' && (
              <Register onSwitchView={setAuthView} onRegisterSuccess={handleRegisterSuccess} />
            )}
            {authView === 'forgot' && <ForgotPassword onSwitchView={setAuthView} />}
          </div>
        </main>
      ) : (
        <div className="flex-1 bg-slate-50/50">
          <div className="flex max-w-6xl w-full mx-auto">
            <Sidebar
              activePage={activePage}
              setActivePage={setActivePage}
              unreadCount={unreadCount}
              onOpenModal={handleOpenModal}
            />
            <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8 min-w-0">
              {renderWorkspacePage()}
            </main>
          </div>
        </div>
      )}

      <Footer setActivePage={setActivePage} />

      <TransactionModal
        key={modalDefaultType}
        isOpen={isModalOpen}
        defaultType={modalDefaultType}
        onClose={() => setIsModalOpen(false)}
        onAddTransaction={handleAddTransaction}
      />
    </div>
  );
};

export default App;
