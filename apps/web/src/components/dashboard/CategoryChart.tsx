import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface CategoryData {
  name: string
  value: number
  color: string
}

interface CategoryChartProps {
  data?: CategoryData[]
  loading?: boolean
  title?: string
  description?: string
}

// Default placeholder data
const placeholderData: CategoryData[] = [
  { name: 'Food & Dining', value: 1234.56, color: '#8884d8' },
  { name: 'Transportation', value: 567.89, color: '#82ca9d' },
  { name: 'Shopping', value: 890.12, color: '#ffc658' },
  { name: 'Bills & Utilities', value: 456.78, color: '#ff7300' },
  { name: 'Entertainment', value: 234.50, color: '#ff0084' },
  { name: 'Other', value: 123.45, color: '#8dd1e1' },
]

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0]
    return (
      <div className="bg-background border border-border p-2 rounded-lg shadow-lg">
        <p className="font-medium">{data.name}</p>
        <p className="text-sm text-muted-foreground">
          {new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
          }).format(data.value)}
        </p>
      </div>
    )
  }
  return null
}

export default function CategoryChart({ 
  data = placeholderData, 
  loading = false,
  title = "Expenses by Category",
  description = "Spending breakdown for this month"
}: CategoryChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="h-[300px] w-full bg-muted animate-pulse rounded" />
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ fontSize: '12px' }}
                formatter={(value: string, entry: any) => (
                  <span style={{ color: entry.color }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}