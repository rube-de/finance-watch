# Frontend Implementation Tasks

## Overview
Implementation roadmap for Finance Watch frontend using React, TypeScript, Tailwind CSS, shadcn/ui, and Recharts.

**Tech Stack:**
- React 19 + Vite + TypeScript
- shadcn/ui for UI components
- Recharts for data visualization
- Zustand for state management
- React Router for navigation
- React Hook Form + Zod for forms
- TanStack Query for server state

---

## Phase 1: Essential Features (Day 1) ✅ COMPLETED

### Setup & Configuration
- [x] Install core dependencies
  ```bash
  pnpm add recharts lucide-react clsx tailwind-merge class-variance-authority
  pnpm add date-fns decimal.js
  ```
- [x] Install Radix UI primitives for shadcn
  ```bash
  pnpm add @radix-ui/react-dialog @radix-ui/react-dropdown-menu 
  pnpm add @radix-ui/react-label @radix-ui/react-select 
  pnpm add @radix-ui/react-slot @radix-ui/react-tabs 
  pnpm add @radix-ui/react-toast @radix-ui/react-switch
  pnpm add @radix-ui/react-separator
  ```
- [x] Configure path aliases in tsconfig.json
- [x] Setup shadcn/ui configuration (components.json)

### Component Library Setup
- [x] Create lib/utils.ts with cn helper
- [x] Initialize shadcn/ui components:
  - [x] Button
  - [x] Card
  - [x] Dialog
  - [x] Input
  - [x] Label
  - [x] Select
  - [x] Tabs
  - [x] Toast & Toaster
  - [x] Switch
  - [x] Separator
  - [x] Dropdown Menu
  - [x] Alert Dialog
  - [x] Badge
- [x] Setup Theme Provider for dark/light mode

### Project Structure
- [x] Create folder structure:
  ```
  src/
  ├── components/
  │   ├── layout/
  │   ├── accounts/
  │   └── ui/
  ├── pages/
  ├── stores/
  ├── lib/
  ├── types/
  ├── hooks/
  └── services/
  ```
- [x] Create Layout.tsx component
- [x] Create Navbar.tsx with navigation links
- [x] Create Sidebar.tsx (optional, for desktop)

### Routing Setup
- [x] Configure React Router in main.tsx
- [x] Create RouterProvider with routes
- [x] Create page components:
  - [x] Dashboard.tsx
  - [x] Accounts.tsx
  - [x] Settings.tsx
  - [x] Transactions.tsx (bonus)
- [x] Implement navigation between pages
- [x] Add active route highlighting

### Types & Interfaces
- [x] Create types/index.ts with core types:
  ```typescript
  interface Account {
    id: string
    name: string
    type: 'checking' | 'savings' | 'credit' | 'investment'
    balance: number
    currency: string
    userId: string
    createdAt: string
    updatedAt: string
  }
  
  interface Transaction {
    id: string
    accountId: string
    amount: number
    type: 'income' | 'expense' | 'transfer'
    category?: string
    description?: string
    date: string
    createdAt: string
    updatedAt: string
  }
  
  interface Settings {
    theme: 'light' | 'dark' | 'system'
    language: string
    baseCurrency: string
  }
  ```

### State Management (Zustand)
- [x] Create stores/accountStore.ts
  - [x] State: accounts array, loading, error, selectedAccount
  - [x] Actions: fetchAccounts, addAccount, updateAccount, deleteAccount, selectAccount
- [x] Create stores/settingsStore.ts
  - [x] State: theme, baseCurrency, language, dateFormat, notifications, privacy
  - [x] Actions: setTheme, setBaseCurrency, setLanguage, setDateFormat, etc.
  - [x] Persist to localStorage
- [x] Create stores/transactionStore.ts (bonus)
  - [x] State: transactions, filters, pagination
  - [x] Actions: CRUD operations, filtering

### Accounts Feature
- [x] Create AccountCard component
  - [x] Display account name, type, balance
  - [x] Show currency symbol
  - [x] Edit/Delete actions
  - [x] Type-based icons and colors
- [x] Create AccountForm component
  - [x] Form fields: name, type, currency, initial balance
  - [x] Validation with Zod schema
  - [x] React Hook Form integration
  - [x] Support for create and edit modes
- [x] Create AccountList component
  - [x] Grid layout for account cards
  - [x] Empty state
  - [x] Loading state with skeletons
- [x] Implement Accounts page
  - [x] Display all accounts
  - [x] Add account button with dialog
  - [x] Edit account functionality
  - [x] Delete with confirmation (Alert Dialog)
  - [x] Total balance calculation
  - [x] Assets, Liabilities, Net Worth display

### Basic Dashboard
- [x] Create SummaryCard component
  - [x] Support for trend indicators
  - [x] Multiple variants (success, warning, danger)
  - [x] Loading states
- [x] Implement Dashboard page:
  - [x] Total balance card (real data)
  - [x] Number of accounts card (real data)
  - [x] Monthly income/expense cards
  - [x] Three chart components (Category, Historical, Income/Expense)
  - [x] Recent transactions section
  - [x] Account summary section
- [x] Add responsive grid layout

### Settings Page
- [x] Implement theme toggle (light/dark/system)
- [x] Theme persistence in localStorage
- [x] Base currency selector (20+ currencies)
- [x] Language selector (4 languages ready)
- [x] Date format selector
- [x] Notification preferences
- [x] Privacy settings (auto-lock, session timeout)
- [x] Data management (export/import placeholders)
- [x] Save all settings to store with persistence

### API Integration
- [x] Create services/api.ts
  - [x] Base API client with fetch
  - [x] Request/response interceptors
  - [x] Error handling
- [x] Create API functions:
  - [x] Accounts: getAccounts, getAccount, createAccount, updateAccount, deleteAccount
  - [x] Transactions: Full CRUD operations with pagination
  - [x] Settings: getSettings, updateSettings
  - [x] Dashboard: getDashboardStats, getChartData
- [x] Add loading states
- [x] Implement error handling with toast notifications

### Utilities
- [x] Create lib/formatters.ts
  - [x] Currency formatter with Intl.NumberFormat
  - [x] Date formatter with date-fns
  - [x] Number formatter
  - [x] Relative date formatter
  - [x] Percentage and compact number formatters
- [x] Create lib/constants.ts
  - [x] Currency list (20+ currencies)
  - [x] Account types
  - [x] Transaction types
  - [x] Default categories (10 categories)
  - [x] Date formats
  - [x] API configuration

---

## Phase 2: Enhancement (Day 2)

### Charts Implementation
- [x] Setup Recharts properly
- [x] Create components/dashboard/ folder
- [x] Create CategoryChart.tsx (Pie chart)
  - [ ] Show spending by category
  - [ ] Interactive tooltips
  - [ ] Legend
- [x] Create HistoricalChart.tsx (Line chart)
  - [ ] 30-day balance history
  - [ ] Responsive container
  - [ ] Custom tooltips
- [x] Create IncomeExpenseChart.tsx (Bar chart)
  - [ ] Monthly comparison
  - [ ] Stacked bars
- [x] Add chart data formatting utilities
- [x] Implement chart loading states

### Transaction Support
- [x] Create transaction types in types/index.ts
- [x] Create stores/transactionStore.ts
  - [ ] State: transactions, filters, pagination
  - [ ] Actions: CRUD operations
- [ ] Create TransactionList component
  - [ ] Table/list view toggle
  - [ ] Sorting
  - [ ] Filtering by date range
- [ ] Create TransactionForm component
  - [ ] Amount input with decimal support
  - [ ] Category selector
  - [ ] Date picker
  - [ ] Description field
- [ ] Add transactions to Dashboard
  - [ ] Recent transactions section
  - [ ] Quick add transaction button

### Category Management
- [ ] Create category types
- [ ] Add categories to stores/settingsStore.ts
- [ ] Create CategoryManager component
  - [ ] Add/Edit/Delete categories
  - [ ] Color picker for each category
  - [ ] Icon selection (optional)
- [ ] Default categories:
  - [ ] Food & Dining
  - [ ] Transportation
  - [ ] Shopping
  - [ ] Entertainment
  - [ ] Bills & Utilities
  - [ ] Healthcare
  - [ ] Education
  - [ ] Other
- [ ] Integrate categories with transactions

### Currency Features
- [ ] Add static exchange rates
- [ ] Create currency conversion utilities
- [ ] Display converted amounts in base currency
- [ ] Add currency selector component
- [ ] Support for 10+ major currencies

### Dashboard Enhancements
- [ ] Add date range filter
- [ ] Implement real chart data from transactions
- [ ] Add spending insights
- [ ] Top spending categories
- [ ] Month-over-month comparison
- [ ] Add quick stats (avg daily spend, etc.)

### Form Enhancements
- [ ] Add form validation messages
- [ ] Implement decimal.js for precise calculations
- [ ] Add input masks for currency
- [ ] Add confirmation dialogs for destructive actions

---

## Phase 3: Polish (Day 3)

### Internationalization
- [ ] Install i18next and react-i18next
  ```bash
  pnpm add i18next react-i18next
  ```
- [ ] Setup i18n configuration
- [ ] Create translation files:
  - [ ] English (en)
  - [ ] Spanish (es)
  - [ ] French (fr)
  - [ ] German (de)
- [ ] Add language switcher to Settings
- [ ] Translate all UI text
- [ ] Format dates/numbers based on locale

### Advanced Features
- [ ] Live currency rates integration
  - [ ] API key management
  - [ ] Rate caching
  - [ ] Fallback to static rates
- [ ] Data export functionality
  - [ ] Export to CSV
  - [ ] Export to JSON
  - [ ] Export to PDF (optional)
- [ ] Transaction import
  - [ ] CSV import
  - [ ] Bank statement parser
- [ ] Advanced search and filtering
  - [ ] Full-text search
  - [ ] Multiple filter criteria
  - [ ] Saved filters
- [ ] Keyboard shortcuts
  - [ ] Quick add transaction (Ctrl+N)
  - [ ] Navigate between pages
  - [ ] Toggle theme (Ctrl+Shift+T)

### Performance Optimization
- [ ] Implement React.memo for expensive components
- [ ] Add virtualization for long lists
- [ ] Optimize chart rendering
- [ ] Implement code splitting
- [ ] Add loading skeletons
- [ ] Optimize bundle size

### Testing
- [ ] Setup Vitest for unit tests
- [ ] Test Zustand stores
- [ ] Test utility functions
- [ ] Test form validation
- [ ] Component testing with React Testing Library
- [ ] E2E tests with Playwright (optional)

### Documentation
- [ ] Create README for frontend
- [ ] Document component props
- [ ] API documentation
- [ ] State management guide
- [ ] Deployment guide

### UX Polish
- [ ] Add animations and transitions
- [ ] Improve mobile responsiveness
- [ ] Add empty states with illustrations
- [ ] Implement optimistic UI updates
- [ ] Add success feedback for actions
- [ ] Improve error messages

### Security
- [ ] Input sanitization
- [ ] XSS prevention
- [ ] CSRF protection (if needed)
- [ ] Secure API key storage
- [ ] Rate limiting on client

---

## Dependencies Summary

### Phase 1 Dependencies
```json
{
  "dependencies": {
    "recharts": "^2.x",
    "lucide-react": "^0.x",
    "clsx": "^2.x",
    "tailwind-merge": "^2.x",
    "class-variance-authority": "^0.x",
    "date-fns": "^3.x",
    "decimal.js": "^10.x",
    "@radix-ui/react-dialog": "^1.x",
    "@radix-ui/react-dropdown-menu": "^2.x",
    "@radix-ui/react-label": "^2.x",
    "@radix-ui/react-select": "^2.x",
    "@radix-ui/react-slot": "^1.x",
    "@radix-ui/react-tabs": "^1.x",
    "@radix-ui/react-toast": "^1.x",
    "@radix-ui/react-switch": "^1.x",
    "@radix-ui/react-separator": "^1.x"
  }
}
```

### Phase 2 Dependencies
```json
{
  "dependencies": {
    "@radix-ui/react-popover": "^1.x",
    "react-day-picker": "^8.x"
  }
}
```

### Phase 3 Dependencies
```json
{
  "dependencies": {
    "i18next": "^23.x",
    "react-i18next": "^14.x",
    "papaparse": "^5.x"
  }
}
```

---

## Success Criteria

### Phase 1 Complete When:
- [x] User can create, edit, delete accounts
- [x] Dashboard shows total balance
- [x] Theme switching works
- [x] Navigation between pages works
- [x] Data persists after refresh

### Phase 2 Complete When:
- [ ] Charts display real data
- [ ] Transactions can be added/edited
- [ ] Categories are manageable
- [ ] Currency conversion works
- [ ] Dashboard shows insights

### Phase 3 Complete When:
- [ ] Multiple languages supported
- [ ] Data can be exported/imported
- [ ] Performance is optimized
- [ ] All features are polished
- [ ] Documentation is complete

---

## Notes
- Start with Phase 1 for MVP
- Each phase builds on the previous
- Test thoroughly before moving to next phase
- Keep accessibility in mind (ARIA labels, keyboard nav)
- Maintain consistent design language