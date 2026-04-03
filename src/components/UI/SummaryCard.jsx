import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import './SummaryCard.css';

export default function SummaryCard({ title, value, trend, trendLabel, icon: Icon, color, delay = 0 }) {
  const isPositive = trend > 0;
  const isNeutral = trend === 0 || trend == null;

  return (
    <motion.div
      className="summary-card card"
      style={{ '--card-color': color }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: 'easeOut' }}
      whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
    >
      <div className="summary-card-top">
        <div className="summary-card-icon" style={{ background: color + '18', color }}>
          <Icon size={20} />
        </div>
        {trend != null && (
          <div className={`trend-badge ${isNeutral ? 'neutral' : isPositive ? 'positive' : 'negative'}`}>
            {isNeutral ? <Minus size={11} /> : isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div className="summary-card-body">
        <div className="summary-value">{value}</div>
        <div className="summary-title">{title}</div>
        {trendLabel && <div className="summary-trend-label">{trendLabel}</div>}
      </div>
    </motion.div>
  );
}
