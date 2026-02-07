import { Link, useLocation } from 'react-router-dom'
import { useSidebar } from '@/contexts/sidebar-context'
import {
  LayoutDashboard,
  Layers,
  FileText,
  Settings,
  Users,
  CreditCard,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  FolderKanban,
  Upload,
  HelpCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/dashboard/projects', icon: FolderKanban, label: 'Projects' },
  { to: '/dashboard/board', icon: Layers, label: 'Board' },
  { to: '/dashboard/templates', icon: FileText, label: 'Templates' },
  { to: '/dashboard/import-export', icon: Upload, label: 'Import / Export' },
]

const bottomItems = [
  { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
  { to: '/dashboard/team', icon: Users, label: 'Team' },
  { to: '/dashboard/billing', icon: CreditCard, label: 'Billing' },
  { to: '/help', icon: HelpCircle, label: 'Help' },
]

export function AppSidebar() {
  const { collapsed, toggle } = useSidebar()
  const location = useLocation()

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-border bg-card transition-all duration-300',
        collapsed ? 'w-[72px]' : 'w-[240px]'
      )}
    >
      <div className="flex h-14 items-center border-b border-border px-4">
        {!collapsed && (
          <Link to="/" className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-semibold text-foreground">FlowBoard</span>
          </Link>
        )}
        {collapsed && (
          <Link to="/" className="flex justify-center w-full">
            <Sparkles className="h-6 w-6 text-primary" />
          </Link>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.to || location.pathname.startsWith(item.to + '/')
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                    collapsed && 'justify-center px-2'
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="my-4 border-t border-border" />

        <ul className="space-y-1 px-2">
          {bottomItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.to
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                    collapsed && 'justify-center px-2'
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <button
        onClick={toggle}
        className="flex h-12 items-center justify-center border-t border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
      </button>
    </aside>
  )
}
