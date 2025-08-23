import { API_BASE_URL } from '@/lib/constants'
import type { Account, Transaction, Settings, ApiResponse, PaginatedResponse } from '@/types'

class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Request failed' }))
        throw new Error(error.message || `HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      if (error instanceof Error) {
        throw error
      }
      throw new Error('An unexpected error occurred')
    }
  }

  // Account endpoints
  async getAccounts(): Promise<Account[]> {
    const response = await this.request<ApiResponse<Account[]>>('/api/accounts')
    return response.data || []
  }

  async getAccount(id: string): Promise<Account> {
    const response = await this.request<ApiResponse<Account>>(`/api/accounts/${id}`)
    if (!response.data) throw new Error('Account not found')
    return response.data
  }

  async createAccount(account: Omit<Account, 'id' | 'createdAt' | 'updatedAt'>): Promise<Account> {
    const response = await this.request<ApiResponse<Account>>('/api/accounts', {
      method: 'POST',
      body: JSON.stringify(account),
    })
    if (!response.data) throw new Error('Failed to create account')
    return response.data
  }

  async updateAccount(id: string, account: Partial<Omit<Account, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Account> {
    const response = await this.request<ApiResponse<Account>>(`/api/accounts/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(account),
    })
    if (!response.data) throw new Error('Failed to update account')
    return response.data
  }

  async deleteAccount(id: string): Promise<void> {
    await this.request(`/api/accounts/${id}`, {
      method: 'DELETE',
    })
  }

  // Transaction endpoints
  async getTransactions(params?: {
    accountId?: string
    page?: number
    pageSize?: number
    startDate?: string
    endDate?: string
    type?: string
    category?: string
  }): Promise<PaginatedResponse<Transaction>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString())
        }
      })
    }
    
    const endpoint = `/api/transactions${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
    const response = await this.request<ApiResponse<PaginatedResponse<Transaction>>>(endpoint)
    
    return response.data || {
      data: [],
      total: 0,
      page: 1,
      pageSize: 20,
      totalPages: 0,
    }
  }

  async getTransaction(id: string): Promise<Transaction> {
    const response = await this.request<ApiResponse<Transaction>>(`/api/transactions/${id}`)
    if (!response.data) throw new Error('Transaction not found')
    return response.data
  }

  async createTransaction(transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Promise<Transaction> {
    const response = await this.request<ApiResponse<Transaction>>('/api/transactions', {
      method: 'POST',
      body: JSON.stringify(transaction),
    })
    if (!response.data) throw new Error('Failed to create transaction')
    return response.data
  }

  async updateTransaction(id: string, transaction: Partial<Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Transaction> {
    const response = await this.request<ApiResponse<Transaction>>(`/api/transactions/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(transaction),
    })
    if (!response.data) throw new Error('Failed to update transaction')
    return response.data
  }

  async deleteTransaction(id: string): Promise<void> {
    await this.request(`/api/transactions/${id}`, {
      method: 'DELETE',
    })
  }

  // Settings endpoints
  async getSettings(): Promise<Settings> {
    const response = await this.request<ApiResponse<Settings>>('/api/settings')
    if (!response.data) {
      // Return default settings if none exist
      return {
        theme: 'system',
        language: 'en',
        baseCurrency: 'USD',
        dateFormat: 'MM/DD/YYYY',
        notifications: {
          transactions: true,
          budgetAlerts: true,
          billReminders: false,
          weeklySummary: false,
        },
        privacy: {
          autoLock: true,
          sessionTimeout: 30,
        },
        dataManagement: {
          autoBackup: true,
          backupLocation: '',
        },
      }
    }
    return response.data
  }

  async updateSettings(settings: Partial<Settings>): Promise<Settings> {
    const response = await this.request<ApiResponse<Settings>>('/api/settings', {
      method: 'PATCH',
      body: JSON.stringify(settings),
    })
    if (!response.data) throw new Error('Failed to update settings')
    return response.data
  }

  // Dashboard endpoints
  async getDashboardStats(): Promise<{
    totalBalance: number
    monthlyIncome: number
    monthlyExpenses: number
    accountCount: number
    recentTransactions: Transaction[]
  }> {
    const response = await this.request<ApiResponse<{
      totalBalance: number
      monthlyIncome: number
      monthlyExpenses: number
      accountCount: number
      recentTransactions: Transaction[]
    }>>('/api/dashboard/stats')
    
    return response.data || {
      totalBalance: 0,
      monthlyIncome: 0,
      monthlyExpenses: 0,
      accountCount: 0,
      recentTransactions: [],
    }
  }

  async getChartData(type: 'category' | 'historical' | 'income-expense', params?: {
    startDate?: string
    endDate?: string
    accountId?: string
  }): Promise<any> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value)
        }
      })
    }
    
    const endpoint = `/api/dashboard/charts/${type}${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
    const response = await this.request<ApiResponse<any>>(endpoint)
    return response.data
  }
}

// Create and export a singleton instance
export const api = new ApiClient()

// Export the class for testing or custom instances
export default ApiClient