import { useState, useEffect } from 'react';
import { CATEGORIES } from '../../data/transactions';
import './TransactionForm.css';

const DEFAULT = {
  date: new Date().toISOString().split('T')[0],
  description: '',
  category: CATEGORIES[0],
  type: 'expense',
  amount: '',
};

export default function TransactionForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial ? {
    ...initial,
    date: new Date(initial.date).toISOString().split('T')[0],
    amount: String(initial.amount),
  } : DEFAULT);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initial) {
      setForm({ ...initial, date: new Date(initial.date).toISOString().split('T')[0], amount: String(initial.amount) });
    }
  }, [initial]);

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }));

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) e.amount = 'Valid amount is required';
    if (!form.date) e.date = 'Date is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ ...form, amount: Number(form.amount), date: new Date(form.date).toISOString() });
  };

  return (
    <form className="tx-form" onSubmit={handleSubmit}>
      {/* Date */}
      <div className="input-group">
        <label className="input-label">Date</label>
        <input
          type="date"
          className={`input ${errors.date ? 'input-error' : ''}`}
          value={form.date}
          onChange={e => set('date', e.target.value)}
          id="tx-date"
        />
        {errors.date && <span className="field-error">{errors.date}</span>}
      </div>

      {/* Description */}
      <div className="input-group">
        <label className="input-label">Description / Merchant</label>
        <input
          type="text"
          className={`input ${errors.description ? 'input-error' : ''}`}
          placeholder="e.g. Netflix Subscription"
          value={form.description}
          onChange={e => set('description', e.target.value)}
          id="tx-description"
        />
        {errors.description && <span className="field-error">{errors.description}</span>}
      </div>

      {/* Category + Type row */}
      <div className="tx-form-row">
        <div className="input-group">
          <label className="input-label">Category</label>
          <div className="select-wrapper">
            <select className="select" value={form.category} onChange={e => set('category', e.target.value)} id="tx-category">
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="input-group">
          <label className="input-label">Type</label>
          <div className="type-toggle">
            {['expense', 'income'].map(t => (
              <button
                key={t}
                type="button"
                className={`type-btn ${form.type === t ? 'active ' + t : ''}`}
                onClick={() => set('type', t)}
                id={`tx-type-${t}`}
              >
                {t === 'income' ? '↑ Income' : '↓ Expense'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Amount */}
      <div className="input-group">
        <label className="input-label">Amount (₹)</label>
        <div className="amount-input-wrap">
          <span className="amount-prefix">₹</span>
          <input
            type="number"
            className={`input amount-input ${errors.amount ? 'input-error' : ''}`}
            placeholder="0"
            value={form.amount}
            min="0"
            step="0.01"
            onChange={e => set('amount', e.target.value)}
            id="tx-amount"
          />
        </div>
        {errors.amount && <span className="field-error">{errors.amount}</span>}
      </div>

      {/* Actions */}
      <div className="tx-form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-primary" id="tx-submit">
          {initial ? 'Save Changes' : 'Add Transaction'}
        </button>
      </div>
    </form>
  );
}
