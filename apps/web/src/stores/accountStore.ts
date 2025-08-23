import { create } from 'zustand'
import type { Account, ApiResponse } from '@/types'

interface AccountState {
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

const API_BASE_URL = 'http://127.0.0.1:8080/api'

export const useAccountStore = create<AccountState>((set) => ({
  // Initial state
  accounts: [],
  loading: false,
  error: null,
  selectedAccount: null,

  // Actions
  fetchAccounts: async () => {
    set({ loading: true, error: null })
    
    try {
      const response = await fetch(`${API_BASE_URL}/accounts`)
      if (!response.ok) {
        throw new Error(`Failed to fetch accounts: ${response.statusText}`)
      }
      
      const result: ApiResponse<Account[]> = await response.json()
      
      if (result.error) {
        throw new Error(result.error)
      }
      
      set({ 
        accounts: result.data || [], 
        loading: false,
        error: null 
      })
    } catch (error) {
      set({ 
        loading: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch accounts' 
      })
    }
  },

  addAccount: async (accountData) => {
    set({ loading: true, error: null })
    
    try {
      const response = await fetch(`${API_BASE_URL}/accounts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(accountData),
      })
      
      if (!response.ok) {
        throw new Error(`Failed to create account: ${response.statusText}`)
      }
      
      const result: ApiResponse<Account> = await response.json()
      
      if (result.error) {
        throw new Error(result.error)
      }
      
      if (result.data) {
        set(state => ({
          accounts: [...state.accounts, result.data!],
          loading: false,
          error: null
        }))
      }
    } catch (error) {
      set({ 
        loading: false, 
        error: error instanceof Error ? error.message : 'Failed to create account' 
      })
    }
  },

  updateAccount: async (id, updates) => {
    set({ loading: true, error: null })
    
    try {
      const response = await fetch(`${API_BASE_URL}/accounts/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      })
      
      if (!response.ok) {
        throw new Error(`Failed to update account: ${response.statusText}`)
      }
      
      const result: ApiResponse<Account> = await response.json()
      
      if (result.error) {
        throw new Error(result.error)
      }
      
      if (result.data) {
        set(state => ({
          accounts: state.accounts.map(account => 
            account.id === id ? result.data! : account
          ),
          selectedAccount: state.selectedAccount?.id === id ? result.data! : state.selectedAccount,
          loading: false,
          error: null
        }))
      }
    } catch (error) {
      set({ 
        loading: false, 
        error: error instanceof Error ? error.message : 'Failed to update account' 
      })
    }
  },

  deleteAccount: async (id) => {
    set({ loading: true, error: null })
    
    try {
      const response = await fetch(`${API_BASE_URL}/accounts/${id}`, {
        method: 'DELETE',
      })
      
      if (!response.ok) {
        throw new Error(`Failed to delete account: ${response.statusText}`)
      }
      
      const result: ApiResponse<{ success: boolean }> = await response.json()
      
      if (result.error) {
        throw new Error(result.error)
      }
      
      set(state => ({
        accounts: state.accounts.filter(account => account.id !== id),
        selectedAccount: state.selectedAccount?.id === id ? null : state.selectedAccount,
        loading: false,
        error: null
      }))
    } catch (error) {
      set({ 
        loading: false, 
        error: error instanceof Error ? error.message : 'Failed to delete account' 
      })
    }
  },

  selectAccount: (account) => {
    set({ selectedAccount: account })
  },

  clearError: () => {
    set({ error: null })
  },
}))