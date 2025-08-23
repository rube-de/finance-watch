import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { MoreHorizontal, Edit2, Trash2, CreditCard, Landmark, PiggyBank, TrendingUp } from 'lucide-react'
import { formatCurrency } from '@/lib/formatters'
import type { Account } from '@/types'

interface AccountCardProps {
  account: Account
  onEdit: (account: Account) => void
  onDelete: (account: Account) => void
}

const getAccountIcon = (type: Account['type']) => {
  switch (type) {
    case 'checking':
      return <Landmark className="h-5 w-5" />
    case 'savings':
      return <PiggyBank className="h-5 w-5" />
    case 'credit':
      return <CreditCard className="h-5 w-5" />
    case 'investment':
      return <TrendingUp className="h-5 w-5" />
    default:
      return <Landmark className="h-5 w-5" />
  }
}

const getAccountTypeColor = (type: Account['type']) => {
  switch (type) {
    case 'checking':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
    case 'savings':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    case 'credit':
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300'
    case 'investment':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
  }
}

export function AccountCard({ account, onEdit, onDelete }: AccountCardProps) {
  const isCredit = account.type === 'credit'
  const balanceColor = account.balance < 0 ? 'text-red-600' : 'text-green-600'
  
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-muted">
              {getAccountIcon(account.type)}
            </div>
            <div>
              <CardTitle className="text-lg">{account.name}</CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <Badge className={getAccountTypeColor(account.type)}>
                  {account.type.charAt(0).toUpperCase() + account.type.slice(1)}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {account.currency}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="text-right">
              <div className={`text-2xl font-bold ${balanceColor}`}>
                {formatCurrency(account.balance, account.currency)}
              </div>
              <div className="text-sm text-muted-foreground">
                {isCredit && account.balance < 0 ? 'Balance Owed' : 'Balance'}
              </div>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => onEdit(account)}
                  className="cursor-pointer"
                >
                  <Edit2 className="mr-2 h-4 w-4" />
                  Edit Account
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onDelete(account)}
                  className="cursor-pointer text-red-600 focus:text-red-600"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Account
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
    </Card>
  )
}