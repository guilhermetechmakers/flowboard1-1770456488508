import { Link } from 'react-router-dom'
import { Plus, FolderKanban, FileText, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const mockProjects = [
  { id: '1', name: 'Product Roadmap Q1', lastActivity: '2 hours ago', collaborators: 3 },
  { id: '2', name: 'Research Board', lastActivity: 'Yesterday', collaborators: 2 },
  { id: '3', name: 'Design System', lastActivity: '3 days ago', collaborators: 5 },
]

const mockActivity = [
  { id: '1', type: 'comment', text: 'Sarah commented on "User Research"', time: '10 min ago' },
  { id: '2', type: 'ai', text: 'AI suggested 3 new nodes for your flow', time: '1 hour ago' },
  { id: '3', type: 'edit', text: 'Mike updated "Feature spec"', time: '2 hours ago' },
]

export function DashboardOverview() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back. Here&apos;s an overview of your projects and activity.
          </p>
        </div>
        <Button asChild>
          <Link to="/dashboard/projects/new" className="inline-flex items-center gap-2">
            <Plus className="h-4 w-4" />
            New Board
          </Link>
        </Button>
      </div>

      {/* Quick actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link to="/dashboard/projects/new">
          <Card className="transition-all hover:shadow-card-hover cursor-pointer">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <FolderKanban className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-base">New Board</CardTitle>
                <CardDescription>Start from scratch</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
        <Link to="/dashboard/templates">
          <Card className="transition-all hover:shadow-card-hover cursor-pointer">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <FileText className="h-6 w-6 text-accent" />
              </div>
              <div>
                <CardTitle className="text-base">Templates</CardTitle>
                <CardDescription>Use a starter template</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
        <Link to="/dashboard/import-export">
          <Card className="transition-all hover:shadow-card-hover cursor-pointer">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-base">Import</CardTitle>
                <CardDescription>Import CSV or JSON</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Projects</CardTitle>
            <CardDescription>Your most recently updated boards</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockProjects.map((project) => (
                <Link
                  key={project.id}
                  to={`/dashboard/board/${project.id}`}
                  className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-surface">
                      <FolderKanban className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{project.name}</p>
                      <p className="text-sm text-muted-foreground">{project.lastActivity}</p>
                    </div>
                  </div>
                  <div className="flex -space-x-2">
                    {Array.from({ length: project.collaborators }).map((_, i) => (
                      <Avatar key={i} className="h-6 w-6 border-2 border-background">
                        <AvatarFallback className="text-xs">
                          {String.fromCharCode(65 + i)}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Comments and AI suggestions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockActivity.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 rounded-lg border border-border p-3"
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      item.type === 'ai' ? 'bg-primary/10' : 'bg-muted'
                    }`}
                  >
                    {item.type === 'ai' ? (
                      <Sparkles className="h-4 w-4 text-primary" />
                    ) : (
                      <span className="text-xs font-medium">
                        {item.type === 'comment' ? 'C' : 'E'}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-foreground">{item.text}</p>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
