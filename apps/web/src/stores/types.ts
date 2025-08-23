import type { Account, Transaction, Settings, TransactionType } from '@/types'

export interface AccountState {
  // State
  accounts: Account[]
  loading: boolean
  error: string | null
  selectedAccount: Account | null

  // Actions
  fetchAccounts: () => Promise<void>
  addAccount: (account: Omit<Account, 'id' | 'createdAt' | 'updatedAt' | 'userId'>) => Promise<void>
  updateAccount: (id: string, updates: Partial<Omit<Account, 'id' | 'createdAt' | 'updatedAt' | 'userId'>>) => Promise<void>
  deleteAccount: (id: string) => Promise<void>
  selectAccount: (account: Account | null) => void
  clearError: () => void
}

export interface SettingsState extends Settings {
  // Actions
  setTheme: (theme: Settings['theme']) => void
  setBaseCurrency: (currency: string) => void
  setLanguage: (language: string) => void
  resetSettings: () => void
}

export interface TransactionFilters {
  accountId?: string
  type?: TransactionType
  category?: string
  dateFrom?: string
  dateTo?: string
  minAmount?: number
  maxAmount?: number
  search?: string
}

export interface TransactionState {
  // State
  transactions: Transaction[]
  loading: boolean
  error: string | null
  filters: TransactionFilters
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }

  // Actions
  fetchTransactions: (resetPagination?: boolean) => Promise<void>
  addTransaction: (transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
  updateTransaction: (id: string, updates: Partial<Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>>) => Promise<void>
  deleteTransaction: (id: string) => Promise<void>
  setFilters: (filters: Partial<TransactionFilters>) => void
  clearFilters: () => void
  setPage: (page: number) => void
  setPageSize: (pageSize: number) => void
  clearError: () => void
}