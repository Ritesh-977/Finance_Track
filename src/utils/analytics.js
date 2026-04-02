import { getMonthKey, getMonthName } from './formatters';
import { CATEGORY_COLORS } from '../data/transactions';

export const getCategoryTotals = (transactions, type = 'expense') => {
  const map = {};
  transactions
    .filter(t => t.type === type)
    .forEach(t => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value, fill: CATEGORY_COLORS[name] || '#6366f1' }))
    .sort((a, b) => b.value - a.value);
};

export const getMonthlyTotals = (transactions) => {
  const map = {};
  transactions.forEach(t => {
    const key = getMonthKey(t.date);
    const label = getMonthName(t.date);
    if (!map[key]) map[key] = { month: label, income: 0, expenses: 0 };
    if (t.type === 'income') map[key].income += t.amount;
    else map[key].expenses += t.amount;
  });
  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, v]) => v);
};

export const getBalanceTrend = (transactions) => {
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  let balance = 0;
  const map = {};
  sorted.forEach(t => {
    balance += t.type === 'income' ? t.amount : -t.amount;
    const key = getMonthKey(t.date);
    const label = getMonthName(t.date);
    map[key] = { month: label, balance };
  });
  return Object.values(map);
};

export const getSummary = (transactions) => {
  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const lastMonth = (() => {
    const d = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  })();

  const total = (txns, type) => txns.filter(t => t.type === type).reduce((s, t) => s + t.amount, 0);
  const totalMonth = (txns, type, month) =>
    txns.filter(t => t.type === type && getMonthKey(t.date) === month).reduce((s, t) => s + t.amount, 0);

  const income = total(transactions, 'income');
  const expenses = total(transactions, 'expense');
  const balance = income - expenses;

  const incomeThisMonth = totalMonth(transactions, 'income', thisMonth);
  const expensesThisMonth = totalMonth(transactions, 'expense', thisMonth);
  const incomePrev = totalMonth(transactions, 'income', lastMonth);
  const expensesPrev = totalMonth(transactions, 'expense', lastMonth);

  const savingsRate = incomeThisMonth > 0
    ? Math.round(((incomeThisMonth - expensesThisMonth) / incomeThisMonth) * 100)
    : 0;

  const mom = expensesPrev > 0
    ? Math.round(((expensesThisMonth - expensesPrev) / expensesPrev) * 100)
    : 0;

  return { balance, income, expenses, incomeThisMonth, expensesThisMonth, savingsRate, mom };
};
