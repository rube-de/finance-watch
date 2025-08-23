import { create } from 'zustand'
import type { Transaction, TransactionType, ApiResponse, PaginatedResponse } from '@/types'

interface TransactionFilters {
  accountId?: string
  type?: TransactionType
  category?: string
  dateFrom?: string
  dateTo?: string
  minAmount?: number
  maxAmount?: number
  search?: string
}

interface TransactionState {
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

const API_BASE_URL = 'http://127.0.0.1:8080/api'

const initialFilters: TransactionFilters = {}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  // Initial state
  transactions: [],
  loading: false,
  error: null,
  filters: initialFilters,
  pagination: {
    page: 1,
    pageSize: 50,
    total: 0,
    totalPages: 0,
  },

  // Actions
  fetchTransactions: async (resetPagination = false) => {
    set({ loading: true, error: null })
    
    if (resetPagination) {
      set(state => ({
        pagination: { ...state.pagination, page: 1 }
      }))
    }
    
    const { filters, pagination } = get()
    
    try {
      const searchParams = new URLSearchParams()
      
      // Add pagination params
      searchParams.append('page', pagination.page.toString())
      searchParams.append('pageSize', pagination.pageSize.toString())
      
      // Add filter params
      if (filters.accountId) searchParams.append('accountId', filters.accountId)
      if (filters.type) searchParams.append('type', filters.type)
      if (filters.category) searchParams.append('category', filters.category)
      if (filters.dateFrom) searchParams.append('dateFrom', filters.dateFrom)
      if (filters.dateTo) searchParams.append('dateTo', filters.dateTo)
      if (filters.minAmount !== undefined) searchParams.append('minAmount', filters.minAmount.toString())
      if (filters.maxAmount !== undefined) searchParams.append('maxAmount', filters.maxAmount.toString())
      if (filters.search) searchParams.append('search', filters.search)
      
      const response = await fetch(`${API_BASE_URL}/transactions?${searchParams}`)
      if (!response.ok) {
        throw new Error(`Failed to fetch transactions: ${response.statusText}`)
      }
      
      const result: ApiResponse<PaginatedResponse<Transaction>> = await response.json()
      
      if (result.error) {
        throw new Error(result.error)
      }
      
      if (result.data) {
        set({ 
          transactions: result.data.data,
          pagination: {
            page: result.data.page,
            pageSize: result.data.pageSize,
            total: result.data.total,
            totalPages: result.data.totalPages,
          },
          loading: false,
          error: null 
        })
      }
    } catch (error) {
      set({ 
        loading: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch transactions' 
      })
    }
  },

  addTransaction: async (transactionData) => {
    set({ loading: true, error: null })
    
    try {
      const response = await fetch(`${API_BASE_URL}/transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(transactionData),
      })
      
      if (!response.ok) {
        throw new Error(`Failed to create transaction: ${response.statusText}`)
      }
      
      const result: ApiResponse<Transaction> = await response.json()
      
      if (result.error) {
        throw new Error(result.error)
      }
      
      if (result.data) {
        // Refresh transactions to get updated list with proper pagination
        await get().fetchTransactions(true)
      }
      
      set({ loading: false, error: null })
    } catch (error) {
      set({ 
        loading: false, 
        error: error instanceof Error ? error.message : 'Failed to create transaction' 
      })
    }
  },

  updateTransaction: async (id, updates) => {
    set({ loading: true, error: null })
    
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      })
      
      if (!response.ok) {
        throw new Error(`Failed to update transaction: ${response.statusText}`)
      }
      
      const result: ApiResponse<Transaction> = await response.json()
      
      if (result.error) {
        throw new Error(result.error)
      }
      
      if (result.data) {
        set(state => ({
          transactions: state.transactions.map(transaction => 
            transaction.id === id ? result.data! : transaction
          ),
          loading: false,
          error: null
        }))
      }
    } catch (error) {
      set({ 
        loading: false, 
        error: error instanceof Error ? error.message : 'Failed to update transaction' 
      })
    }
  },

  deleteTransaction: async (id) => {
    set({ loading: true, error: null })
    
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/${id}`, {
        method: 'DELETE',
      })
      
      if (!response.ok) {
        throw new Error(`Failed to delete transaction: ${response.statusText}`)
      }
      
      const result: ApiResponse<{ success: boolean }> = await response.json()
      
      if (result.error) {
        throw new Error(result.error)
      }
      
      // Refresh transactions to get updated list with proper pagination
      await get().fetchTransactions()
      
      set({ loading: false, error: null })
    } catch (error) {
      set({ 
        loading: false, 
        error: error instanceof Error ? error.message : 'Failed to delete transaction' 
      })
    }
  },

  setFilters: (newFilters) => {
    set(state => ({
      filters: { ...state.filters, ...newFilters }
    }))
    // Automatically fetch transactions when filters change
    get().fetchTransactions(true)
  },

  clearFilters: () => {
    set({ filters: initialFilters })
    // Automatically fetch transactions when filters are cleared
    get().fetchTransactions(true)
  },

  setPage: (page) => {
    set(state => ({
      pagination: { ...state.pagination, page }
    }))
    // Automatically fetch transactions for the new page
    get().fetchTransactions()
  },

  setPageSize: (pageSize) => {
    set(state => ({
      pagination: { ...state.pagination, pageSize, page: 1 }
    }))
    // Automatically fetch transactions with new page size
    get().fetchTransactions()
  },

  clearError: () => {
    set({ error: null })
  },
}))