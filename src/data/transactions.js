import { nanoid } from 'nanoid';

// Helper to generate ISO date strings
const d = (year, month, day) => new Date(year, month - 1, day).toISOString();

export const CATEGORIES = [
  'Food & Dining',
  'Transport',
  'Shopping',
  'Entertainment',
  'Healthcare',
  'Utilities',
  'Salary',
  'Freelance',
];

export const CATEGORY_COLORS = {
  'Food & Dining': '#f97316',
  'Transport': '#3b82f6',
  'Shopping': '#a855f7',
  'Entertainment': '#ec4899',
  'Healthcare': '#14b8a6',
  'Utilities': '#f59e0b',
  'Salary': '#22c55e',
  'Freelance': '#6366f1',
};

export const INITIAL_TRANSACTIONS = [
  // January 2026
  { id: nanoid(), date: d(2026,1,1),  description: 'Monthly Salary',        category: 'Salary',         type: 'income',  amount: 85000 },
  { id: nanoid(), date: d(2026,1,3),  description: 'Swiggy Order',           category: 'Food & Dining',  type: 'expense', amount: 650 },
  { id: nanoid(), date: d(2026,1,5),  description: 'Uber Ride',              category: 'Transport',      type: 'expense', amount: 350 },
  { id: nanoid(), date: d(2026,1,7),  description: 'Amazon Shopping',        category: 'Shopping',       type: 'expense', amount: 3200 },
  { id: nanoid(), date: d(2026,1,9),  description: 'Netflix Subscription',   category: 'Entertainment',  type: 'expense', amount: 799 },
  { id: nanoid(), date: d(2026,1,10), description: 'Pharmeasy Medicine',     category: 'Healthcare',     type: 'expense', amount: 1250 },
  { id: nanoid(), date: d(2026,1,12), description: 'Electricity Bill',       category: 'Utilities',      type: 'expense', amount: 1800 },
  { id: nanoid(), date: d(2026,1,14), description: 'Freelance Project A',    category: 'Freelance',      type: 'income',  amount: 22000 },
  { id: nanoid(), date: d(2026,1,15), description: 'Zomato Order',           category: 'Food & Dining',  type: 'expense', amount: 480 },
  { id: nanoid(), date: d(2026,1,17), description: 'Ola Ride',               category: 'Transport',      type: 'expense', amount: 220 },
  { id: nanoid(), date: d(2026,1,20), description: 'Flipkart Order',         category: 'Shopping',       type: 'expense', amount: 5600 },
  { id: nanoid(), date: d(2026,1,22), description: 'Movie Tickets',          category: 'Entertainment',  type: 'expense', amount: 950 },
  { id: nanoid(), date: d(2026,1,25), description: 'Internet Bill',          category: 'Utilities',      type: 'expense', amount: 999 },
  { id: nanoid(), date: d(2026,1,28), description: 'Grocery Store',          category: 'Food & Dining',  type: 'expense', amount: 2100 },

  // February 2026
  { id: nanoid(), date: d(2026,2,1),  description: 'Monthly Salary',        category: 'Salary',         type: 'income',  amount: 85000 },
  { id: nanoid(), date: d(2026,2,2),  description: 'Rapido Ride',            category: 'Transport',      type: 'expense', amount: 180 },
  { id: nanoid(), date: d(2026,2,4),  description: 'McDonald\'s',            category: 'Food & Dining',  type: 'expense', amount: 520 },
  { id: nanoid(), date: d(2026,2,6),  description: 'Freelance Project B',    category: 'Freelance',      type: 'income',  amount: 18500 },
  { id: nanoid(), date: d(2026,2,8),  description: 'Myntra Shopping',        category: 'Shopping',       type: 'expense', amount: 4200 },
  { id: nanoid(), date: d(2026,2,10), description: 'Doctor Consultation',    category: 'Healthcare',     type: 'expense', amount: 800 },
  { id: nanoid(), date: d(2026,2,12), description: 'Spotify Premium',        category: 'Entertainment',  type: 'expense', amount: 119 },
  { id: nanoid(), date: d(2026,2,14), description: 'Valentine Dinner',       category: 'Food & Dining',  type: 'expense', amount: 3200 },
  { id: nanoid(), date: d(2026,2,16), description: 'Water Bill',             category: 'Utilities',      type: 'expense', amount: 450 },
  { id: nanoid(), date: d(2026,2,18), description: 'Petrol Fill',             category: 'Transport',      type: 'expense', amount: 2500 },
  { id: nanoid(), date: d(2026,2,20), description: 'Amazon Prime',           category: 'Entertainment',  type: 'expense', amount: 299 },
  { id: nanoid(), date: d(2026,2,22), description: 'Pharmacy',               category: 'Healthcare',     type: 'expense', amount: 620 },
  { id: nanoid(), date: d(2026,2,25), description: 'Nykaa Order',            category: 'Shopping',       type: 'expense', amount: 1800 },
  { id: nanoid(), date: d(2026,2,27), description: 'Burger King',            category: 'Food & Dining',  type: 'expense', amount: 380 },

  // March 2026
  { id: nanoid(), date: d(2026,3,1),  description: 'Monthly Salary',        category: 'Salary',         type: 'income',  amount: 85000 },
  { id: nanoid(), date: d(2026,3,3),  description: 'Swiggy Order',           category: 'Food & Dining',  type: 'expense', amount: 720 },
  { id: nanoid(), date: d(2026,3,5),  description: 'Freelance Project C',    category: 'Freelance',      type: 'income',  amount: 30000 },
  { id: nanoid(), date: d(2026,3,7),  description: 'Metro Card Recharge',   category: 'Transport',      type: 'expense', amount: 500 },
  { id: nanoid(), date: d(2026,3,9),  description: 'Croma Electronics',     category: 'Shopping',       type: 'expense', amount: 12000 },
  { id: nanoid(), date: d(2026,3,11), description: 'Gym Membership',         category: 'Healthcare',     type: 'expense', amount: 2500 },
  { id: nanoid(), date: d(2026,3,13), description: 'Holi Party',             category: 'Entertainment',  type: 'expense', amount: 1800 },
  { id: nanoid(), date: d(2026,3,15), description: 'Gas Bill',               category: 'Utilities',      type: 'expense', amount: 750 },
  { id: nanoid(), date: d(2026,3,17), description: 'Zomato Order',           category: 'Food & Dining',  type: 'expense', amount: 560 },
  { id: nanoid(), date: d(2026,3,20), description: 'Cab Airport',            category: 'Transport',      type: 'expense', amount: 1200 },
  { id: nanoid(), date: d(2026,3,22), description: 'Book Purchase',          category: 'Shopping',       type: 'expense', amount: 890 },
  { id: nanoid(), date: d(2026,3,25), description: 'OTT Subscription',       category: 'Entertainment',  type: 'expense', amount: 599 },
  { id: nanoid(), date: d(2026,3,28), description: 'Grocery Store',          category: 'Food & Dining',  type: 'expense', amount: 2400 },

  // January–March combined running totals are tracked via store

  // April 2026 (partial – current month)
  { id: nanoid(), date: d(2026,4,1),  description: 'Monthly Salary',        category: 'Salary',         type: 'income',  amount: 85000 },
  { id: nanoid(), date: d(2026,4,1),  description: 'Swiggy Order',           category: 'Food & Dining',  type: 'expense', amount: 590 },
  { id: nanoid(), date: d(2026,4,2),  description: 'Freelance Project D',    category: 'Freelance',      type: 'income',  amount: 15000 },
];
