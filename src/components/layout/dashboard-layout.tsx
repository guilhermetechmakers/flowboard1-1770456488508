import { Outlet } from 'react-router-dom'
import { AppSidebar } from '@/components/layout/app-sidebar'
import { DashboardHeader } from '@/components/layout/dashboard-header'
import { useSidebar } from '@/contexts/sidebar-context'
import { cn } from '@/lib/utils'

export function DashboardLayout() {
  const { collapsed } = useSidebar()
  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      <div
        className={cn(
          'transition-[margin] duration-300',
          collapsed ? 'ml-[72px]' : 'ml-[240px]'
        )}
      >
        <DashboardHeader />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
