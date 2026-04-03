import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { Wallet, TrendingUp, TrendingDown, Percent } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import SummaryCard from '../components/UI/SummaryCard';
import { formatCurrency } from '../utils/formatters';
import { getSummary, getMonthlyTotals, getBalanceTrend, getCategoryTotals } from '../utils/analytics';
import './Dashboard.css';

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

const PieTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return (
    <div className="chart-tooltip">
      <div className="tooltip-label">{p.name}</div>
      <strong style={{ color: p.payload.fill }}>₹{p.value?.toLocaleString('en-IN')}</strong>
    </div>
  );
};

export default function Dashboard() {
  const { transactions } = useAppStore();

  const summary = useMemo(() => getSummary(transactions), [transactions]);
  const monthly = useMemo(() => getMonthlyTotals(transactions), [transactions]);
  const trend = useMemo(() => getBalanceTrend(transactions), [transactions]);
  const catTotals = useMemo(() => getCategoryTotals(transactions), [transactions]);

  const isDark = document.documentElement.classList.contains('dark');
  const axisColor = isDark ? '#64748b' : '#94a3b8';
  const gridColor = isDark ? '#282840' : '#f1f5f9';

  const cards = [
    {
      title: 'Total Balance',
      value: formatCurrency(summary.balance),
      icon: Wallet,
      color: '#6366f1',
      trend: null,
      trendLabel: 'All-time balance',
    },
    {
      title: 'Monthly Income',
      value: formatCurrency(summary.incomeThisMonth),
      icon: TrendingUp,
      color: '#22c55e',
      trend: null,
      trendLabel: 'This month',
    },
    {
      title: 'Monthly Expenses',
      value: formatCurrency(summary.expensesThisMonth),
      icon: TrendingDown,
      color: '#ef4444',
      trend: summary.mom,
      trendLabel: 'vs last month',
    },
    {
      title: 'Savings Rate',
      value: `${summary.savingsRate}%`,
      icon: Percent,
      color: '#f59e0b',
      trend: null,
      trendLabel: 'of income saved',
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-desc">Your financial overview at a glance</p>
        </div>
        <div className="dashboard-badge">
          {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid-4 cards-grid">
        {cards.map((card, i) => (
          <SummaryCard key={card.title} {...card} delay={i * 0.07} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="charts-row-1">
        {/* Balance Trend - Area Chart */}
        <motion.div
          className="card chart-card chart-wide"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, ease: 'easeOut' }}
        >
          <div className="chart-header">
            <div>
              <div className="section-title">Balance Trend</div>
              <div className="section-subtitle">Running balance over time</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={trend} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} width={50} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="balance"
                stroke="#6366f1"
                strokeWidth={2.5}
                fill="url(#balanceGrad)"
                dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6, strokeWidth: 0 }}
                name="Balance"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Spending Breakdown */}
        <motion.div
          className="card chart-card chart-narrow"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, ease: 'easeOut' }}
        >
          <div className="chart-header">
            <div>
              <div className="section-title">Spending Breakdown</div>
              <div className="section-subtitle">By category (all time)</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <PieChart>
              <Pie
                data={catTotals}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={78}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {catTotals.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pie-legend">
            {catTotals.slice(0, 5).map((c) => (
              <div key={c.name} className="pie-legend-item">
                <span className="pie-legend-dot" style={{ background: c.fill }} />
                <span className="pie-legend-name">{c.name.split(' ')[0]}</span>
                <span className="pie-legend-val">{formatCurrency(c.value)}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Income vs Expenses Bar Chart */}
      <motion.div
        className="card chart-card"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.44, ease: 'easeOut' }}
      >
        <div className="chart-header">
          <div>
            <div className="section-title">Income vs Expenses</div>
            <div className="section-subtitle">Monthly comparison</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={210}>
          <BarChart data={monthly} margin={{ top: 8, right: 16, left: 0, bottom: 0 }} barCategoryGap="35%">
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} width={50} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 13, paddingTop: 8 }} />
            <Bar dataKey="income" name="Income" fill="#22c55e" radius={[5, 5, 0, 0]} />
            <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
