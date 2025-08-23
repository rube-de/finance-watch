import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/toaster'
import { Layout } from '@/components/layout/Layout'
import Dashboard from '@/pages/Dashboard'
import Accounts from '@/pages/Accounts'
import Transactions from '@/pages/Transactions'
import Settings from '@/pages/Settings'
import './index.css'

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
})

// Define routes
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'accounts',
        element: <Accounts />,
      },
      {
        path: 'transactions',
        element: <Transactions />,
      },
      {
        path: 'settings',
        element: <Settings />,
      },
      // Placeholder routes for future pages
      {
        path: 'categories',
        element: <div className="p-8"><h1 className="text-2xl font-bold">Categories</h1><p className="text-muted-foreground">Coming soon...</p></div>,
      },
      {
        path: 'budgets',
        element: <div className="p-8"><h1 className="text-2xl font-bold">Budgets</h1><p className="text-muted-foreground">Coming soon...</p></div>,
      },
      {
        path: 'bills',
        element: <div className="p-8"><h1 className="text-2xl font-bold">Bills</h1><p className="text-muted-foreground">Coming soon...</p></div>,
      },
      {
        path: 'credit-cards',
        element: <div className="p-8"><h1 className="text-2xl font-bold">Credit Cards</h1><p className="text-muted-foreground">Coming soon...</p></div>,
      },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="system" storageKey="finance-watch-theme">
        <RouterProvider router={router} />
        <Toaster />
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
)
