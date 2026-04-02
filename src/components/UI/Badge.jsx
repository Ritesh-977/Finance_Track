import { CATEGORY_COLORS } from '../../data/transactions';

const TYPE_CONFIG = {
  income: { label: 'Income', color: 'var(--green)', bg: 'var(--green-bg)' },
  expense: { label: 'Expense', color: 'var(--red)', bg: 'var(--red-bg)' },
};

export default function Badge({ type, category }) {
  if (type) {
    const cfg = TYPE_CONFIG[type] || {};
    return (
      <span className="badge" style={{ background: cfg.bg, color: cfg.color }}>
        {type === 'income' ? '↑' : '↓'} {cfg.label}
      </span>
    );
  }
  if (category) {
    const color = CATEGORY_COLORS[category] || '#6366f1';
    return (
      <span className="badge" style={{ background: color + '18', color }}>
        {category}
      </span>
    );
  }
  return null;
}
