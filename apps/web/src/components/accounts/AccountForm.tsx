import { useForm, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ACCOUNT_TYPES, CURRENCIES } from '@/lib/constants'
import type { Account } from '@/types'

const accountFormSchema = z.object({
  name: z.string().min(1, 'Account name is required').max(100, 'Account name must be less than 100 characters'),
  type: z.enum(['checking', 'savings', 'credit', 'investment']),
  currency: z.string().min(1, 'Currency is required'),
  balance: z.string().min(1, 'Balance is required'),
})

type AccountFormInput = z.infer<typeof accountFormSchema>

export interface AccountFormData {
  name: string
  type: 'checking' | 'savings' | 'credit' | 'investment'
  currency: string
  balance: number
}

interface AccountFormProps {
  account?: Account | null
  onSubmit: (data: AccountFormData) => void
  onCancel: () => void
  loading?: boolean
}

export function AccountForm({ account, onSubmit, onCancel, loading = false }: AccountFormProps) {
  const isEditing = Boolean(account)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<AccountFormInput>({
    resolver: zodResolver(accountFormSchema),
    mode: 'onChange',
    defaultValues: {
      name: account?.name || '',
      type: account?.type || 'checking',
      currency: account?.currency || 'USD',
      balance: account?.balance?.toString() || '0',
    },
  })

  const watchedType = watch('type')
  const watchedCurrency = watch('currency')

  const handleFormSubmit: SubmitHandler<AccountFormInput> = (data) => {
    const formData: AccountFormData = {
      ...data,
      balance: parseFloat(data.balance),
    }
    
    if (isNaN(formData.balance)) {
      return // Let the form validation handle this
    }
    
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="space-y-4">
        {/* Account Name */}
        <div className="space-y-2">
          <Label htmlFor="name">Account Name</Label>
          <Input
            id="name"
            {...register('name')}
            placeholder="e.g., Main Checking Account"
            disabled={loading}
          />
          {errors.name && (
            <p className="text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        {/* Account Type */}
        <div className="space-y-2">
          <Label htmlFor="type">Account Type</Label>
          <Select
            value={watchedType}
            onValueChange={(value) => setValue('type', value as any)}
            disabled={loading}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select account type" />
            </SelectTrigger>
            <SelectContent>
              {ACCOUNT_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.type && (
            <p className="text-sm text-red-600">{errors.type.message}</p>
          )}
        </div>

        {/* Currency */}
        <div className="space-y-2">
          <Label htmlFor="currency">Currency</Label>
          <Select
            value={watchedCurrency}
            onValueChange={(value) => setValue('currency', value)}
            disabled={loading}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select currency" />
            </SelectTrigger>
            <SelectContent className="max-h-60">
              {CURRENCIES.map((currency) => (
                <SelectItem key={currency.code} value={currency.code}>
                  <div className="flex items-center gap-2">
                    <span>{currency.symbol}</span>
                    <span>{currency.code}</span>
                    <span className="text-muted-foreground">- {currency.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.currency && (
            <p className="text-sm text-red-600">{errors.currency.message}</p>
          )}
        </div>

        {/* Initial Balance */}
        <div className="space-y-2">
          <Label htmlFor="balance">
            {isEditing ? 'Current Balance' : 'Initial Balance'}
          </Label>
          <Input
            id="balance"
            type="number"
            step="0.01"
            {...register('balance')}
            placeholder="0.00"
            disabled={loading}
          />
          {errors.balance && (
            <p className="text-sm text-red-600">{errors.balance.message}</p>
          )}
          {watchedType === 'credit' && (
            <p className="text-sm text-muted-foreground">
              For credit cards, enter the current balance (positive for amount owed, negative for credit balance)
            </p>
          )}
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex justify-end space-x-3">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={loading || !isValid}
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              {isEditing ? 'Updating...' : 'Creating...'}
            </div>
          ) : (
            isEditing ? 'Update Account' : 'Create Account'
          )}
        </Button>
      </div>
    </form>
  )
}