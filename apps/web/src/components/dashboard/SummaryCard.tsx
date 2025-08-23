import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, TrendingDown } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SummaryCardProps {
  title: string
  value: string | number
  trend?: {
    value: number
    label: string
    direction: 'up' | 'down' | 'neutral'
  }
  icon?: LucideIcon
  variant?: 'default' | 'success' | 'warning' | 'danger'
  loading?: boolean
  className?: string
}

const variantStyles = {
  default: 'text-muted-foreground',
  success: 'text-green-600',
  warning: 'text-yellow-600',
  danger: 'text-red-600',
}

const trendStyles = {
  up: 'text-green-600',
  down: 'text-red-600',
  neutral: 'text-muted-foreground',
}

export default function SummaryCard({
  title,
  value,
  trend,
  icon: Icon,
  variant = 'default',
  loading = false,
  className,
}: SummaryCardProps) {
  const formatValue = (val: string | number) => {
    if (typeof val === 'number') {
      return val.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD',
      })
    }
    return val
  }

  const TrendIcon = trend?.direction === 'up' ? TrendingUp : 
                   trend?.direction === 'down' ? TrendingDown : null

  return (
    <Card className={cn('transition-all duration-200 hover:shadow-md', className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {Icon && (
          <Icon className={cn('h-4 w-4', variantStyles[variant])} />
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          {loading ? (
            <div className="h-8 w-24 bg-muted animate-pulse rounded" />
          ) : (
            <div className={cn(
              'text-2xl font-bold',
              variant === 'danger' && 'text-red-600',
              variant === 'success' && 'text-green-600',
              variant === 'warning' && 'text-yellow-600'
            )}>
              {formatValue(value)}
            </div>
          )}
          
          {trend && !loading && (
            <div className={cn(
              'flex items-center text-xs',
              trendStyles[trend.direction]
            )}>
              {TrendIcon && <TrendIcon className="mr-1 h-3 w-3" />}
              <span>
                {trend.direction === 'up' && '+'}
                {trend.value}% {trend.label}
              </span>
            </div>
          )}
          
          {loading && trend && (
            <div className="h-3 w-20 bg-muted animate-pulse rounded" />
          )}
        </div>
      </CardContent>
    </Card>
  )
}