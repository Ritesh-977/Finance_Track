import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { INITIAL_TRANSACTIONS } from '../data/transactions';
import { nanoid } from 'nanoid';
import { setApiData } from '../api/transactionsApi';

const initData = () => {
  setApiData(INITIAL_TRANSACTIONS);
  return INITIAL_TRANSACTIONS;
};

export const useAppStore = create(
  persist(
    (set, get) => ({
      // ── Transactions ─────────────────────────
      transactions: initData(),
      loading: false,

      setLoading: (loading) => set({ loading }),

      addTransaction: (data) => {
        const tx = { id: nanoid(), ...data };
        set(s => ({ transactions: [tx, ...s.transactions] }));
        return tx;
      },

      updateTransaction: (id, patch) => {
        set(s => ({
          transactions: s.transactions.map(t => t.id === id ? { ...t, ...patch } : t),
        }));
      },

      deleteTransaction: (id) => {
        set(s => ({ transactions: s.transactions.filter(t => t.id !== id) }));
      },

      // ── Filters ──────────────────────────────
      filters: {
        search: '',
        categories: [],
        type: 'all',
        dateFrom: '',
        dateTo: '',
        amountMin: '',
        amountMax: '',
      },

      setFilter: (key, value) => {
        set(s => ({ filters: { ...s.filters, [key]: value } }));
      },

      resetFilters: () => {
        set({
          filters: {
            search: '',
            categories: [],
            type: 'all',
            dateFrom: '',
            dateTo: '',
            amountMin: '',
            amountMax: '',
          },
        });
      },

      // ── Sort ─────────────────────────────────
      sort: { field: 'date', direction: 'desc' },

      setSort: (field) => {
        set(s => ({
          sort: {
            field,
            direction: s.sort.field === field && s.sort.direction === 'desc' ? 'asc' : 'desc',
          },
        }));
      },

      // ── Pagination ────────────────────────────
      currentPage: 1,
      pageSize: 10,
      setPage: (page) => set({ currentPage: page }),

      // ── Role ─────────────────────────────────
      role: 'viewer',
      setRole: (role) => set({ role }),

      // ── Theme ────────────────────────────────
      theme: 'light',
      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light';
        set({ theme: next });
        document.documentElement.classList.toggle('dark', next === 'dark');
      },
    }),
    {
      name: 'fintrack-storage',
      partialize: (s) => ({
        transactions: s.transactions,
        role: s.role,
        theme: s.theme,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.theme === 'dark') document.documentElement.classList.add('dark');
        if (state?.transactions) setApiData(state.transactions);
      },
    }
  )
);

// Derived selectors
export const useFilteredTransactions = () => {
  const { transactions, filters, sort } = useAppStore();
  let result = [...transactions];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(t =>
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    );
  }
  if (filters.categories.length > 0) {
    result = result.filter(t => filters.categories.includes(t.category));
  }
  if (filters.type !== 'all') {
    result = result.filter(t => t.type === filters.type);
  }
  if (filters.dateFrom) {
    result = result.filter(t => new Date(t.date) >= new Date(filters.dateFrom));
  }
  if (filters.dateTo) {
    result = result.filter(t => new Date(t.date) <= new Date(filters.dateTo));
  }
  if (filters.amountMin !== '') {
    result = result.filter(t => t.amount >= Number(filters.amountMin));
  }
  if (filters.amountMax !== '') {
    result = result.filter(t => t.amount <= Number(filters.amountMax));
  }

  result.sort((a, b) => {
    let va = a[sort.field], vb = b[sort.field];
    if (sort.field === 'date') { va = new Date(va); vb = new Date(vb); }
    return sort.direction === 'asc' ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
  });

  return result;
};
