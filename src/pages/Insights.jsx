import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import { TrendingUp, TrendingDown, Star, Zap, Award, AlertCircle } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { getCategoryTotals, getMonthlyTotals, getSummary } from '../utils/analytics';
import { formatCurrency, getMonthName, getMonthKey } from '../utils/formatters';
import { CATEGORY_COLORS } from '../data/transactions';
import './Insights.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="tooltip-label">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="tooltip-row">
          <span className="tooltip-dot" style={{ background: p.color }} />
          <span>{p.name}: <strong>₹{p.value?.toLocaleString('en-IN')}</strong></span>
        </div>
      ))}
    </div>
  );
};

export default function Insights() {
  const { transactions } = useAppStore();

  const catTotals = useMemo(() => getCategoryTotals(transactions), [transactions]);
  const monthly = useMemo(() => getMonthlyTotals(transactions), [transactions]);
  const summary = useMemo(() => getSummary(transactions), [transactions]);

  const isDark = document.documentElement.classList.contains('dark');
  const axisColor = isDark ? '#64748b' : '#94a3b8';
  const gridColor = isDark ? '#2e2e50' : '#f1f5f9';

  const topCategory = catTotals[0];
  const topCategoryColor = topCategory ? CATEGORY_COLORS[topCategory.name] || '#6366f1' : '#6366f1';
  const maxCategoryVal = catTotals[0]?.value || 1;

  // Largest 5 expenses
  const topExpenses = useMemo(() =>
    [...transactions]
      .filter(t => t.type === 'expense')
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5),
    [transactions]
  );

  // Month-over-month
  const mom = summary.mom;
  const isSpendingUp = mom > 0;

  // Average daily spend this month
  const now = new Date();
  const thisMonthKey = getMonthKey(now.toISOString());
  const thisMonthExpenses = transactions
    .filter(t => t.type === 'expense' && getMonthKey(t.date) === thisMonthKey)
    .reduce((s, t) => s + t.amount, 0);
  const daysElapsed = now.getDate();
  const avgDailySpend = daysElapsed > 0 ? Math.round(thisMonthExpenses / daysElapsed) : 0;

  return (
    <div className="insights-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Insights</h1>
          <p className="page-desc">Smart observations from your financial data</p>
        </div>
      </div>

      {/* Top Insight Cards */}
      <div className="insights-cards grid-3">
        {/* Top Spending Category */}
        <motion.div
          className="card insight-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <div className="insight-card-icon" style={{ background: topCategoryColor + '20', color: topCategoryColor }}>
            <Star size={20} />
          </div>
          <div className="insight-card-label">Top Spending Category</div>
          <div className="insight-card-value">{topCategory?.name || '—'}</div>
          <div className="insight-card-sub">
            {topCategory ? formatCurrency(topCategory.value) : '—'} total spent
          </div>
        </motion.div>

        {/* Month-over-Month */}
        <motion.div
          className="card insight-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className={`insight-card-icon ${isSpendingUp ? 'insight-icon-red' : 'insight-icon-green'}`}>
            {isSpendingUp ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
          </div>
          <div className="insight-card-label">Month-over-Month Spending</div>
          <div className={`insight-card-value ${isSpendingUp ? 'text-red' : 'text-green'}`}>
            {mom > 0 ? '+' : ''}{mom}%
          </div>
          <div className="insight-card-sub">
            vs last month ({isSpendingUp ? 'spending up' : 'spending down'})
          </div>
        </motion.div>

        {/* Daily Avg */}
        <motion.div
          className="card insight-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <div className="insight-card-icon" style={{ background: 'var(--purple-bg)', color: 'var(--purple)' }}>
            <Zap size={20} />
          </div>
          <div className="insight-card-label">Avg Daily Spend (This Month)</div>
          <div className="insight-card-value">{formatCurrency(avgDailySpend)}</div>
          <div className="insight-card-sub">Based on {daysElapsed} days elapsed</div>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="insights-charts-row">
        {/* Top 5 Categories Bar */}
        <motion.div
          className="card chart-card insight-chart"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="chart-header">
            <div>
              <div className="section-title">Top Spending Categories</div>
              <div className="section-subtitle">By total amount (all time)</div>
            </div>
          </div>

          {/* Custom Horizontal Progress Bars */}
          <div className="cat-bar-list">
            {catTotals.slice(0, 6).map((cat, i) => (
              <motion.div
                key={cat.name}
                className="cat-bar-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.06 }}
              >
                <div className="cat-bar-header">
                  <span className="cat-bar-name">{cat.name}</span>
                  <span className="cat-bar-val">{formatCurrency(cat.value)}</span>
                </div>
                <div className="cat-bar-track">
                  <motion.div
                    className="cat-bar-fill"
                    style={{ background: cat.fill }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(cat.value / maxCategoryVal) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.06, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Area Chart */}
        <motion.div
          className="card chart-card insight-chart"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <div className="chart-header">
            <div>
              <div className="section-title">Income vs Expenses Trend</div>
              <div className="section-subtitle">Monthly area comparison</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={monthly} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="income" name="Income" stroke="#22c55e" strokeWidth={2} fill="url(#incomeGrad)" />
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" strokeWidth={2} fill="url(#expGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Largest Transactions */}
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <div className="insight-table-header">
          <Award size={18} className="text-accent" />
          <div className="section-title">Largest Expenses</div>
        </div>
        <div className="insights-top-list">
          {topExpenses.length === 0 ? (
            <div className="text-secondary" style={{ padding: '20px', textAlign: 'center' }}>No expense data yet.</div>
          ) : topExpenses.map((tx, i) => (
            <div key={tx.id} className="top-item">
              <span className="top-rank">{i + 1}</span>
              <div className="top-item-info">
                <span className="top-item-name">{tx.description}</span>
                <span className="top-item-cat" style={{ color: CATEGORY_COLORS[tx.category] }}>
                  {tx.category}
                </span>
              </div>
              <span className="top-item-amount text-red">{formatCurrency(tx.amount)}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Savings Rate Observation */}
      <motion.div
        className="card insight-observation"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <AlertCircle size={18} style={{ color: 'var(--yellow)' }} />
        <div className="observation-text">
          <strong>Savings Observation: </strong>
          {summary.savingsRate >= 30
            ? `Great job! You're saving ${summary.savingsRate}% of your income this month — above the recommended 30%.`
            : summary.savingsRate >= 10
            ? `You're saving ${summary.savingsRate}% of your income this month. Try to aim for 30%+.`
            : `Your savings rate is ${summary.savingsRate}% this month. Consider reducing ${topCategory?.name || 'discretionary'} spending.`
          }
        </div>
      </motion.div>
    </div>
  );
}
