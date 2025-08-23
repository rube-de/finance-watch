import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import { 
  LayoutDashboard, 
  Landmark, 
  ArrowUpDown, 
  Settings, 
  PieChart,
  Target,
  Receipt,
  CreditCard
} from 'lucide-react'

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const navigation = [
    {
      name: 'Dashboard',
      href: '/',
      icon: LayoutDashboard,
    },
    {
      name: 'Accounts',
      href: '/accounts',
      icon: Landmark,
    },
    {
      name: 'Transactions',
      href: '/transactions',
      icon: ArrowUpDown,
    },
    {
      name: 'Categories',
      href: '/categories',
      icon: PieChart,
    },
    {
      name: 'Budgets',
      href: '/budgets',
      icon: Target,
    },
    {
      name: 'Bills',
      href: '/bills',
      icon: Receipt,
    },
    {
      name: 'Credit Cards',
      href: '/credit-cards',
      icon: CreditCard,
    },
  ]

  const secondaryNavigation = [
    {
      name: 'Settings',
      href: '/settings',
      icon: Settings,
    },
  ]

  return (
    <div className={cn('flex h-full w-64 flex-col bg-muted/10', className)}>
      <div className="flex h-16 items-center px-6">
        <h1 className="text-xl font-bold">Finance Watch</h1>
      </div>
      
      <Separator />
      
      <nav className="flex-1 space-y-1 px-3 py-4">
        <div className="space-y-1">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )
              }
            >
              <item.icon className="mr-3 h-4 w-4" />
              {item.name}
            </NavLink>
          ))}
        </div>
        
        <Separator className="my-4" />
        
        <div className="space-y-1">
          {secondaryNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )
              }
            >
              <item.icon className="mr-3 h-4 w-4" />
              {item.name}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}