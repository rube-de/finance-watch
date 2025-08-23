import { useEffect, useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Activity, CreditCard, DollarSign, TrendingUp } from 'lucide-react'
import { useAccountStore } from '@/stores/accountStore'
import { useTransactionStore } from '@/stores/transactionStore'
import { SummaryCard, CategoryChart, HistoricalChart, IncomeExpenseChart } from '@/components/dashboard'

export default function Dashboard() {
  const { accounts, loading: accountsLoading, fetchAccounts } = useAccountStore()
  const { transactions, loading: transactionsLoading, fetchTransactions } = useTransactionStore()

  // Fetch data on component mount
  useEffect(() => {
    fetchAccounts()
    fetchTransactions()
  }, [fetchAccounts, fetchTransactions])

  // Calculate metrics from real data
  const metrics = useMemo(() => {
    const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0)
    const accountCount = accounts.length
    
    // Group accounts by type for breakdown
    const accountsByType = accounts.reduce((acc, account) => {
      acc[account.type] = (acc[account.type] || 0) + 1
      return acc
    }, {} as Record<string, number>)
    
    // Calculate current month income/expenses from transactions
    const currentMonth = new Date().toISOString().slice(0, 7) // YYYY-MM format
    const currentMonthTransactions = transactions.filter(t => 
      t.date.startsWith(currentMonth)
    )
    
    const monthlyIncome = currentMonthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
    
    const monthlyExpenses = currentMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Math.abs(t.amount), 0)
    
    return {
      totalBalance,
      accountCount,
      accountsByType,
      monthlyIncome,
      monthlyExpenses,
    }
  }, [accounts, transactions])

  // Get recent transactions (last 5)
  const recentTransactions = useMemo(() => {
    return transactions
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5)
  }, [transactions])

  // Format account type breakdown for display
  const accountBreakdown = useMemo(() => {
    const types = Object.entries(metrics.accountsByType)
    if (types.length === 0) return 'No accounts'
    
    return types
      .map(([type, count]) => `${count} ${type}${count > 1 ? 's' : ''}`)
      .join(', ')
  }, [metrics.accountsByType])

  const isLoading = accountsLoading || transactionsLoading

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your finance overview
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          title="Total Balance"
          value={metrics.totalBalance}
          icon={DollarSign}
          loading={isLoading}
          trend={{
            value: 20.1,
            label: "from last month",
            direction: "up"
          }}
        />
        
        <SummaryCard
          title="Monthly Income"
          value={metrics.monthlyIncome}
          icon={TrendingUp}
          variant="success"
          loading={isLoading}
          trend={{
            value: 10.5,
            label: "from last month",
            direction: "up"
          }}
        />
        
        <SummaryCard
          title="Monthly Expenses"
          value={metrics.monthlyExpenses}
          icon={CreditCard}
          variant={metrics.monthlyExpenses > metrics.monthlyIncome ? "danger" : "default"}
          loading={isLoading}
          trend={{
            value: 5.2,
            label: "from last month",
            direction: "down"
          }}
        />
        
        <SummaryCard
          title="Active Accounts"
          value={metrics.accountCount.toString()}
          icon={Activity}
          loading={isLoading}
        />
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        <HistoricalChart loading={isLoading} />
        <IncomeExpenseChart loading={isLoading} />
      </div>
      
      <div className="grid gap-6 lg:grid-cols-3">
        <CategoryChart loading={isLoading} />
        
        {/* Recent Activity */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>
                {recentTransactions.length > 0 ? 'Your latest account activity' : 'No recent transactions'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="space-y-2">
                        <div className="h-4 w-32 bg-muted animate-pulse rounded" />
                        <div className="h-3 w-24 bg-muted animate-pulse rounded" />
                      </div>
                      <div className="space-y-2 text-right">
                        <div className="h-4 w-20 bg-muted animate-pulse rounded" />
                        <div className="h-3 w-16 bg-muted animate-pulse rounded" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : recentTransactions.length > 0 ? (
                <div className="space-y-4">
                  {recentTransactions.map((transaction) => {
                    const account = accounts.find(a => a.id === transaction.accountId)
                    const isIncome = transaction.type === 'income'
                    const amount = isIncome ? transaction.amount : -Math.abs(transaction.amount)
                    
                    return (
                      <div key={transaction.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">
                            {transaction.description || 'Transaction'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(transaction.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className={`font-medium ${
                            isIncome ? 'text-green-600' : ''
                          }`}>
                            {amount >= 0 ? '+' : ''}{new Intl.NumberFormat('en-US', {
                              style: 'currency',
                              currency: 'USD',
                            }).format(amount)}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {account?.name || 'Unknown Account'}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  No transactions found. Add some accounts and transactions to see activity here.
                </p>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Account Summary</CardTitle>
              <CardDescription>
                {accounts.length > 0 ? accountBreakdown : 'No accounts configured'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="space-y-2">
                        <div className="h-4 w-32 bg-muted animate-pulse rounded" />
                        <div className="h-3 w-40 bg-muted animate-pulse rounded" />
                      </div>
                      <div className="h-4 w-20 bg-muted animate-pulse rounded" />
                    </div>
                  ))}
                </div>
              ) : accounts.length > 0 ? (
                <div className="space-y-4">
                  {accounts.slice(0, 5).map((account) => (
                    <div key={account.id} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{account.name}</p>
                        <p className="text-sm text-muted-foreground capitalize">
                          {account.type} Account
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`font-medium ${
                          account.type === 'credit' && account.balance < 0 ? 'text-red-600' : ''
                        }`}>
                          {new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: account.currency,
                          }).format(account.balance)}
                        </p>
                      </div>
                    </div>
                  ))}
                  {accounts.length > 5 && (
                    <p className="text-sm text-muted-foreground text-center pt-2">
                      +{accounts.length - 5} more accounts
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  No accounts found. Add an account to get started.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}