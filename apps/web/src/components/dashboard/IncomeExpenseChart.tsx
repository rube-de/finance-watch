import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface IncomeExpenseData {
  month: string
  income: number
  expenses: number
  net: number
}

interface IncomeExpenseChartProps {
  data?: IncomeExpenseData[]
  loading?: boolean
  title?: string
  description?: string
}

// Default placeholder data for the last 6 months
const placeholderData: IncomeExpenseData[] = [
  { month: 'Jul', income: 5400, expenses: 4600, net: 800 },
  { month: 'Aug', income: 5200, expenses: 4800, net: 400 },
  { month: 'Sep', income: 5400, expenses: 4800, net: 600 },
  { month: 'Oct', income: 5200, expenses: 4600, net: 600 },
  { month: 'Nov', income: 5400, expenses: 4800, net: 600 },
  { month: 'Dec', income: 5200, expenses: 9368, net: -4168 },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border border-border p-3 rounded-lg shadow-lg">
        <p className="font-medium mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(entry.value)}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function IncomeExpenseChart({ 
  data = placeholderData, 
  loading = false,
  title = "Income vs Expenses",
  description = "Monthly income and expense comparison"
}: IncomeExpenseChartProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
    }).format(value)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="h-[350px] w-full bg-muted animate-pulse rounded" />
        ) : (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="month" 
                className="text-xs"
              />
              <YAxis 
                tickFormatter={formatCurrency}
                className="text-xs"
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar 
                dataKey="income" 
                name="Income"
                fill="#22c55e" 
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="expenses" 
                name="Expenses"
                fill="#ef4444" 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}