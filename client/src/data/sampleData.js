// Static sample data for practicing React .map(), filtering, and useState later.

export const sampleTransactions = [
  {
    id: 1,
    description: 'Monthly Salary - Tech Corp',
    type: 'Income',
    category: 'Salary',
    date: 'Nov 20, 2026',
    amount: 4800.0,
  },
  {
    id: 2,
    description: 'Costco Wholesale Groceries',
    type: 'Expense',
    category: 'Groceries',
    date: 'Nov 18, 2026',
    amount: 215.4,
  },
  {
    id: 3,
    description: 'Electric & Gas Bill',
    type: 'Expense',
    category: 'Utilities',
    date: 'Nov 16, 2026',
    amount: 92.1,
  },
  {
    id: 4,
    description: 'Mobile UI Design Freelance',
    type: 'Income',
    category: 'Freelance',
    date: 'Nov 14, 2026',
    amount: 650.0,
  },
  {
    id: 5,
    description: 'Gym & Fitness Center Membership',
    type: 'Expense',
    category: 'Healthcare',
    date: 'Nov 10, 2026',
    amount: 45.0,
  },
];

export const sampleBudgets = [
  { id: 1, category: 'Housing & Rent', spent: 950, limit: 1200, status: 'Safe' },
  { id: 2, category: 'Groceries & Essentials', spent: 450, limit: 600, status: 'Safe' },
  { id: 3, category: 'Utilities', spent: 180, limit: 200, status: 'Near Limit' },
  { id: 4, category: 'Transportation & Gas', spent: 140, limit: 250, status: 'Safe' },
  { id: 5, category: 'Dining Out & Cafes', spent: 340, limit: 300, status: 'Over Budget' },
  { id: 6, category: 'Entertainment & Subs', spent: 80, limit: 150, status: 'Safe' },
];

export const sampleGoals = [
  { id: 1, title: 'Emergency Safety Net', category: 'Safety Net', saved: 7200, target: 10000, deadline: 'Jun 2027' },
  { id: 2, title: 'Workstation Laptop Upgrade', category: 'Tech & Gear', saved: 1800, target: 2000, deadline: 'Jan 2027' },
  { id: 3, title: 'Annual Family Vacation', category: 'Travel', saved: 1450, target: 3000, deadline: 'Aug 2027' },
  { id: 4, title: 'Certification Course Fund', category: 'Education', saved: 2000, target: 2000, deadline: 'Nov 2026' },
];
