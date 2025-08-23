import { AccountCard } from './AccountCard'
import { Card, CardContent } from '@/components/ui/card'
import { PlusCircle, Wallet } from 'lucide-react'
import type { Account } from '@/types'

interface AccountListProps {
  accounts: Account[]
  loading?: boolean
  onEdit: (account: Account) => void
  onDelete: (account: Account) => void
  onAddAccount?: () => void
}

function AccountSkeleton() {
  return (
    <Card className="animate-pulse">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg" />
            <div className="space-y-2">
              <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-32" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24" />
            </div>
          </div>
          <div className="text-right space-y-2">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-24" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16" />
          </div>
        </div>
      </div>
    </Card>
  )
}

function EmptyState({ onAddAccount }: { onAddAccount?: () => void }) {
  return (
    <Card className="border-dashed border-2 border-gray-300 dark:border-gray-600">
      <CardContent className="flex flex-col items-center justify-center py-12 text-center">
        <Wallet className="h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
          No accounts yet
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-sm">
          Get started by adding your first account to begin tracking your finances.
        </p>
        {onAddAccount && (
          <button
            onClick={onAddAccount}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
          >
            <PlusCircle className="h-5 w-5" />
            Add your first account
          </button>
        )}
      </CardContent>
    </Card>
  )
}

export function AccountList({
  accounts,
  loading = false,
  onEdit,
  onDelete,
  onAddAccount,
}: AccountListProps) {
  if (loading) {
    return (
      <div className="grid gap-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <AccountSkeleton key={index} />
        ))}
      </div>
    )
  }

  if (accounts.length === 0) {
    return <EmptyState onAddAccount={onAddAccount} />
  }

  return (
    <div className="grid gap-4">
      {accounts.map((account) => (
        <AccountCard
          key={account.id}
          account={account}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}