import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface HistoricalData {
  date: string
  balance: number
  income?: number
  expenses?: number
}

interface HistoricalChartProps {
  data?: HistoricalData[]
  loading?: boolean
  title?: string
  description?: string
  type?: 'line' | 'area'
}

// Default placeholder data for the last 12 months
const placeholderData: HistoricalData[] = [
  { date: '2024-01', balance: 42000, income: 5200, expenses: 3400 },
  { date: '2024-02', balance: 43800, income: 5200, expenses: 3400 },
  { date: '2024-03', balance: 44200, income: 5400, expenses: 5000 },
  { date: '2024-04', balance: 44600, income: 5200, expenses: 4800 },
  { date: '2024-05', balance: 45400, income: 5600, expenses: 4400 },
  { date: '2024-06', balance: 46000, income: 5200, expenses: 4600 },
  { date: '2024-07', balance: 46800, income: 5400, expenses: 4600 },
  { date: '2024-08', balance: 47200, income: 5200, expenses: 4800 },
  { date: '2024-09', balance: 47800, income: 5400, expenses: 4800 },
  { date: '2024-10', balance: 48400, income: 5200, expenses: 4600 },
  { date: '2024-11', balance: 49000, income: 5400, expenses: 4800 },
  { date: '2024-12', balance: 45232, income: 5200, expenses: 9368 },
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

export default function HistoricalChart({ 
  data = placeholderData, 
  loading = false,
  title = "Account Balance History",
  description = "Your balance trend over the last 12 months",
  type = 'area'
}: HistoricalChartProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
    }).format(value)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + '-01')
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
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
            {type === 'area' ? (
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8884d8" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={formatDate}
                  className="text-xs"
                />
                <YAxis 
                  tickFormatter={formatCurrency}
                  className="text-xs"
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="balance" 
                  stroke="#8884d8" 
                  fillOpacity={1} 
                  fill="url(#colorBalance)" 
                  name="Balance"
                />
              </AreaChart>
            ) : (
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={formatDate}
                  className="text-xs"
                />
                <YAxis 
                  tickFormatter={formatCurrency}
                  className="text-xs"
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="balance" 
                  stroke="#8884d8" 
                  strokeWidth={2}
                  dot={{ fill: '#8884d8', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Balance"
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}