import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Plus, Edit2, Trash2, ChevronUp, ChevronDown, X, SlidersHorizontal } from 'lucide-react';
import { useAppStore, useFilteredTransactions } from '../store/useAppStore';
import Modal from '../components/UI/Modal';
import Badge from '../components/UI/Badge';
import TransactionForm from '../components/UI/TransactionForm';
import { formatCurrency, formatDate } from '../utils/formatters';
import { CATEGORIES } from '../data/transactions';
import './Transactions.css';

const PAGE_SIZE = 10;

export default function Transactions() {
  const {
    role, filters, setFilter, resetFilters, sort, setSort,
    addTransaction, updateTransaction, deleteTransaction, currentPage, setPage,
  } = useAppStore();

  const filtered = useFilteredTransactions();
  const [addOpen, setAddOpen] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const hasActiveFilters = filters.search || filters.categories.length || filters.type !== 'all' || filters.dateFrom || filters.dateTo || filters.amountMin !== '' || filters.amountMax !== '';

  const handleAdd = (data) => {
    addTransaction(data);
    setAddOpen(false);
  };

  const handleEdit = (data) => {
    updateTransaction(editTx.id, data);
    setEditTx(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) deleteTransaction(id);
  };

  const SortIcon = ({ field }) => {
    if (sort.field !== field) return <ChevronDown size={14} className="sort-icon inactive" />;
    return sort.direction === 'asc' ? <ChevronUp size={14} className="sort-icon" /> : <ChevronDown size={14} className="sort-icon" />;
  };

  const toggleCategory = (cat) => {
    const cats = filters.categories.includes(cat)
      ? filters.categories.filter(c => c !== cat)
      : [...filters.categories, cat];
    setFilter('categories', cats);
    setPage(1);
  };

  return (
    <div className="transactions-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-desc">{filtered.length} transaction{filtered.length !== 1 ? 's' : ''} found</p>
        </div>
        {role === 'admin' && (
          <button className="btn btn-primary" onClick={() => setAddOpen(true)} id="add-transaction-btn">
            <Plus size={16} /> Add Transaction
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="filter-bar card">
        <div className="filter-top">
          <div className="search-wrap">
            <Search size={16} className="search-icon" />
            <input
              className="input search-input"
              placeholder="Search transactions…"
              value={filters.search}
              onChange={e => { setFilter('search', e.target.value); setPage(1); }}
              id="search-input"
            />
            {filters.search && (
              <button className="search-clear" onClick={() => setFilter('search', '')}>
                <X size={14} />
              </button>
            )}
          </div>

          <div className="filter-type-group">
            {['all', 'income', 'expense'].map(t => (
              <button
                key={t}
                className={`filter-type-btn ${filters.type === t ? 'active' : ''}`}
                onClick={() => { setFilter('type', t); setPage(1); }}
                id={`filter-type-${t}`}
              >
                {t === 'all' ? 'All' : t === 'income' ? '↑ Income' : '↓ Expense'}
              </button>
            ))}
          </div>

          <button
            className={`btn btn-ghost btn-sm ${filtersOpen ? 'active-filter-btn' : ''}`}
            onClick={() => setFiltersOpen(o => !o)}
            id="advanced-filters-btn"
          >
            <SlidersHorizontal size={15} />
            Filters
            {hasActiveFilters && <span className="filter-dot" />}
          </button>

          {hasActiveFilters && (
            <button className="btn btn-ghost btn-sm" onClick={() => { resetFilters(); setPage(1); }} id="clear-filters-btn">
              <X size={14} /> Clear
            </button>
          )}
        </div>

        {/* Advanced Filters Panel */}
        <AnimatePresence>
          {filtersOpen && (
            <motion.div
              className="advanced-filters"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="adv-filter-grid">
                {/* Categories */}
                <div className="input-group">
                  <label className="input-label">Categories</label>
                  <div className="cat-chips">
                    {CATEGORIES.map(c => (
                      <button
                        key={c}
                        className={`cat-chip ${filters.categories.includes(c) ? 'active' : ''}`}
                        onClick={() => toggleCategory(c)}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date Range */}
                <div className="input-group">
                  <label className="input-label">Date From</label>
                  <input type="date" className="input" value={filters.dateFrom} onChange={e => { setFilter('dateFrom', e.target.value); setPage(1); }} />
                </div>
                <div className="input-group">
                  <label className="input-label">Date To</label>
                  <input type="date" className="input" value={filters.dateTo} onChange={e => { setFilter('dateTo', e.target.value); setPage(1); }} />
                </div>

                {/* Amount Range */}
                <div className="input-group">
                  <label className="input-label">Min Amount (₹)</label>
                  <input type="number" className="input" placeholder="0" value={filters.amountMin} onChange={e => { setFilter('amountMin', e.target.value); setPage(1); }} min="0" />
                </div>
                <div className="input-group">
                  <label className="input-label">Max Amount (₹)</label>
                  <input type="number" className="input" placeholder="Any" value={filters.amountMax} onChange={e => { setFilter('amountMax', e.target.value); setPage(1); }} min="0" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Table */}
      <div className="card tx-table-card">
        {paginated.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💸</div>
            <div className="empty-title">No transactions found</div>
            <div className="empty-desc">Try adjusting your filters or add a new transaction.</div>
            {hasActiveFilters && (
              <button className="btn btn-ghost btn-sm mt-2" onClick={() => { resetFilters(); setPage(1); }}>
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="tx-table-wrap">
              <table className="tx-table">
                <thead>
                  <tr>
                    <th className="sortable" onClick={() => setSort('date')} id="sort-date">
                      Date <SortIcon field="date" />
                    </th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th className="sortable text-right" onClick={() => setSort('amount')} id="sort-amount">
                      Amount <SortIcon field="amount" />
                    </th>
                    {role === 'admin' && <th className="text-right">Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {paginated.map((tx) => (
                      <motion.tr
                        key={tx.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="tx-row"
                      >
                        <td className="tx-date">{formatDate(tx.date)}</td>
                        <td className="tx-desc">{tx.description}</td>
                        <td><Badge category={tx.category} /></td>
                        <td><Badge type={tx.type} /></td>
                        <td className={`tx-amount text-right ${tx.type === 'income' ? 'text-green' : 'text-red'}`}>
                          {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                        </td>
                        {role === 'admin' && (
                          <td className="tx-actions text-right">
                            <button
                              className="btn btn-ghost btn-icon btn-sm"
                              onClick={() => setEditTx(tx)}
                              title="Edit"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              className="btn btn-danger btn-icon btn-sm"
                              onClick={() => handleDelete(tx.id)}
                              title="Delete"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        )}
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="btn btn-ghost btn-sm"
                  disabled={currentPage === 1}
                  onClick={() => setPage(currentPage - 1)}
                >
                  ← Prev
                </button>
                <div className="page-pills">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                    <button
                      key={p}
                      className={`page-pill ${p === currentPage ? 'active' : ''}`}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <button
                  className="btn btn-ghost btn-sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setPage(currentPage + 1)}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Add Modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add Transaction">
        <TransactionForm onSubmit={handleAdd} onCancel={() => setAddOpen(false)} />
      </Modal>

      {/* Edit Modal */}
      <Modal open={!!editTx} onClose={() => setEditTx(null)} title="Edit Transaction">
        {editTx && (
          <TransactionForm initial={editTx} onSubmit={handleEdit} onCancel={() => setEditTx(null)} />
        )}
      </Modal>
    </div>
  );
}
