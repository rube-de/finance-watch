export interface Account {
  id: string
  name: string
  type: 'checking' | 'savings' | 'credit' | 'investment'
  balance: number
  currency: string
  userId: string
  createdAt: string
  updatedAt: string
}

export interface Transaction {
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

export interface Settings {
  theme: 'light' | 'dark' | 'system'
  language: string
  baseCurrency: string
  dateFormat: 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'YYYY-MM-DD'
  notifications: {
    transactions: boolean
    budgetAlerts: boolean
    billReminders: boolean
    weeklySummary: boolean
  }
  privacy: {
    autoLock: boolean
    sessionTimeout: number // minutes
  }
  dataManagement: {
    autoBackup: boolean
    backupLocation: string
  }
}

export interface Category {
  id: string
  name: string
  color?: string
  icon?: string
}

export interface User {
  id: string
  email: string
  name: string
  createdAt: string
  updatedAt: string
}

export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export type AccountType = Account['type']
export type TransactionType = Transaction['type']
export type ThemeType = Settings['theme']