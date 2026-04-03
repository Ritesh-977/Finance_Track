# FinTrack — Financial Dashboard

A modern, fully-featured financial activity tracking dashboard built with **React 18 + Vite**. Track your income, expenses, and spending patterns with beautiful visualizations and role-based UI controls.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173)

---

## ✨ Features

### Core
| Feature | Description |
|---|---|
| **Dashboard Overview** | Summary cards (Balance, Income, Expenses, Savings Rate) + 3 charts |
| **Balance Trend** | Line chart showing running balance over 6 months |
| **Spending Breakdown** | Donut chart with category legend |
| **Income vs Expenses** | Grouped bar chart by month |
| **Transactions Table** | Paginated table with sortable columns and category badges |
| **Advanced Filtering** | Search, category chips, type toggle, date range, amount range |
| **Role-Based UI** | Viewer (read-only) / Admin (add, edit, delete) |
| **Insights Page** | Top spending category, MoM comparison, top expenses, daily avg |

### Enhancements
| Feature | Description |
|---|---|
| **Dark Mode** | Full dark/light theme toggle with system-level CSS tokens. Persisted to localStorage |
| **Data Persistence** | All transactions and preferences survive page refresh (Zustand + localStorage) |
| **Mock API** | Async layer with 300–600ms simulated delays for all CRUD operations |
| **Animations** | Framer Motion for page elements, modals, filter panel slide-in/out |
| **Export** | Download all transactions as **CSV** or **JSON** |
| **Responsive** | Works on mobile (320px+), tablet, and desktop. Sidebar collapses on mobile |

---

## 🗂️ Architecture

```
src/
├── api/                    # Mock API layer (simulated async calls)
│   └── transactionsApi.js
├── components/
│   ├── Layout/             # Sidebar, Header
│   └── UI/                 # SummaryCard, Badge, Modal, TransactionForm
├── data/
│   └── transactions.js     # 45+ seed transactions across 8 categories
├── pages/
│   ├── Dashboard.jsx       # Overview with 3 charts
│   ├── Transactions.jsx    # Table + filters + CRUD
│   └── Insights.jsx        # Analytics and observations
├── store/
│   └── useAppStore.js      # Zustand store with localStorage persistence
├── utils/
│   ├── formatters.js       # Currency/date formatters (INR locale)
│   ├── exportUtils.js      # CSV/JSON download helpers
│   └── analytics.js        # Data aggregation functions
├── App.jsx                 # Router + layout shell
└── index.css               # CSS design tokens + global styles
```

---

## 🔐 Role-Based UI

Use the **Role** dropdown in the top-right header to switch between:

| Role | Capabilities |
|---|---|
| **Viewer** | View all data, charts, and insights. Filters/search work normally |
| **Admin** | All Viewer capabilities + Add / Edit / Delete transactions |

Role selection is **persisted to localStorage** so it survives page refreshes.

---

## 🎨 Design System

- **Colors**: CSS custom properties for both light and dark themes
- **Typography**: Inter (Google Fonts)
- **Charts**: Recharts (line, area, bar, pie / donut)
- **Animations**: Framer Motion
- **Icons**: Lucide React

---

## 📦 Tech Stack

| Package | Version | Purpose |
|---|---|---|
| react | ^18 | UI framework |
| react-router-dom | ^6 | Client-side routing |
| zustand | ^4 | State management |
| recharts | ^2 | Data visualization |
| framer-motion | ^11 | Animations |
| lucide-react | latest | Icon library |
| nanoid | latest | Unique IDs |

---

## 📊 Mock Data

The app ships with **45+ pre-seeded transactions** spanning **January–April 2026** across 8 categories:

- 🍔 Food & Dining
- 🚗 Transport
- 🛍️ Shopping
- 🎬 Entertainment
- 💊 Healthcare
- 💡 Utilities
- 💰 Salary
- 💻 Freelance

---

## 📋 State Management

Zustand store (`useAppStore`) manages:

- `transactions` — full CRUD array
- `filters` — search, categories, type, date range, amount range
- `sort` — field + direction
- `currentPage` — pagination state
- `role` — viewer | admin
- `theme` — light | dark

All state is persisted via Zustand's `persist` middleware with `localStorage`.

---

*Built as a senior frontend developer assignment submission.*
