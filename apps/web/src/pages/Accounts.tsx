import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Plus, AlertTriangle } from 'lucide-react'
import { useAccountStore } from '@/stores/accountStore'
import { AccountList } from '@/components/accounts/AccountList'
import { AccountForm, type AccountFormData } from '@/components/accounts/AccountForm'
import { formatCurrency } from '@/lib/formatters'
import { toast } from '@/hooks/use-toast'
import type { Account } from '@/types'

export default function Accounts() {
  const {
    accounts,
    loading,
    error,
    fetchAccounts,
    addAccount,
    updateAccount,
    deleteAccount,
    clearError,
  } = useAccountStore()

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAccount, setEditingAccount] = useState<Account | null>(null)
  const [deletingAccount, setDeletingAccount] = useState<Account | null>(null)
  const [formLoading, setFormLoading] = useState(false)

  useEffect(() => {
    fetchAccounts()
  }, [fetchAccounts])

  useEffect(() => {
    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error,
      })
      clearError()
    }
  }, [error, clearError])

  // Event handlers
  const handleAddAccount = () => {
    setEditingAccount(null)
    setIsDialogOpen(true)
  }

  const handleEditAccount = (account: Account) => {
    setEditingAccount(account)
    setIsDialogOpen(true)
  }

  const handleDeleteAccount = (account: Account) => {
    setDeletingAccount(account)
  }

  const handleFormSubmit = async (data: AccountFormData) => {
    setFormLoading(true)
    try {
      if (editingAccount) {
        await updateAccount(editingAccount.id, data)
        toast({
          title: 'Success',
          description: 'Account updated successfully',
        })
      } else {
        await addAccount(data)
        toast({
          title: 'Success',
          description: 'Account created successfully',
        })
      }
      setIsDialogOpen(false)
      setEditingAccount(null)
    } catch (error) {
      // Error is handled by the store and displayed via toast in useEffect
    } finally {
      setFormLoading(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!deletingAccount) return

    try {
      await deleteAccount(deletingAccount.id)
      toast({
        title: 'Success',
        description: 'Account deleted successfully',
      })
    } catch (error) {
      // Error is handled by the store and displayed via toast in useEffect
    } finally {
      setDeletingAccount(null)
    }
  }

  // Calculate totals
  const totalAssets = accounts
    .filter(acc => acc.type !== 'credit')
    .reduce((sum, acc) => sum + acc.balance, 0)

  const totalLiabilities = accounts
    .filter(acc => acc.type === 'credit' && acc.balance > 0)
    .reduce((sum, acc) => sum + acc.balance, 0)

  const netWorth = totalAssets - totalLiabilities

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Accounts</h1>
          <p className="text-muted-foreground">
            Manage your bank accounts and credit cards
          </p>
        </div>
        <Button onClick={handleAddAccount}>
          <Plus className="mr-2 h-4 w-4" />
          Add Account
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(totalAssets)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Liabilities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatCurrency(totalLiabilities)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Net Worth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${netWorth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(netWorth)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Accounts List */}
      <div>
        <h2 className="text-xl font-semibold mb-4">
          Accounts ({accounts.length})
        </h2>
        <AccountList
          accounts={accounts}
          loading={loading}
          onEdit={handleEditAccount}
          onDelete={handleDeleteAccount}
          onAddAccount={handleAddAccount}
        />
      </div>

      {/* Add/Edit Account Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingAccount ? 'Edit Account' : 'Add New Account'}
            </DialogTitle>
            <DialogDescription>
              {editingAccount
                ? 'Update your account information.'
                : 'Add a new account to track your finances.'}
            </DialogDescription>
          </DialogHeader>
          <AccountForm
            account={editingAccount}
            onSubmit={handleFormSubmit}
            onCancel={() => {
              setIsDialogOpen(false)
              setEditingAccount(null)
            }}
            loading={formLoading}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletingAccount} onOpenChange={() => setDeletingAccount(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Delete Account
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{deletingAccount?.name}"? This action cannot be undone.
              All transactions associated with this account will also be deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-red-600 hover:bg-red-700 focus:ring-red-600"
            >
              Delete Account
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}