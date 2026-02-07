import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, FolderKanban, Grid3X3, List } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const mockProjects = [
  { id: '1', name: 'Product Roadmap Q1', lastActivity: '2 hours ago', collaborators: 3 },
  { id: '2', name: 'Research Board', lastActivity: 'Yesterday', collaborators: 2 },
  { id: '3', name: 'Design System', lastActivity: '3 days ago', collaborators: 5 },
  { id: '4', name: 'API Documentation', lastActivity: '1 week ago', collaborators: 1 },
]

export function ProjectsPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [search, setSearch] = useState('')

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-foreground">Projects</h1>
        <div className="flex items-center gap-2">
          <Input
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-sm"
          />
          <div className="flex rounded-md border border-border">
            <button
              onClick={() => setView('grid')}
              className={`rounded-l-md p-2 ${view === 'grid' ? 'bg-muted' : ''}`}
              aria-label="Grid view"
            >
              <Grid3X3 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView('list')}
              className={`rounded-r-md p-2 ${view === 'list' ? 'bg-muted' : ''}`}
              aria-label="List view"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
          <Button asChild>
            <Link to="/dashboard/projects/new" className="inline-flex items-center gap-2">
              <Plus className="h-4 w-4" />
              New Project
            </Link>
          </Button>
        </div>
      </div>

      {view === 'grid' ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Link to="/dashboard/projects/new">
            <Card className="flex min-h-[180px] cursor-pointer flex-col items-center justify-center border-dashed transition-colors hover:bg-muted/50">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Plus className="h-12 w-12 text-muted-foreground" />
                <p className="mt-2 font-medium text-muted-foreground">New Project</p>
              </CardContent>
            </Card>
          </Link>
          {mockProjects.map((project) => (
            <Link key={project.id} to={`/dashboard/board/${project.id}`}>
              <Card
                className="transition-all hover:shadow-card-hover cursor-pointer"
              >
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-surface mb-4">
                    <FolderKanban className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground">{project.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{project.lastActivity}</p>
                  <div className="mt-4 flex -space-x-2">
                    {Array.from({ length: Math.min(project.collaborators, 4) }).map((_, i) => (
                      <Avatar key={i} className="h-6 w-6 border-2 border-background">
                        <AvatarFallback className="text-xs">
                          {String.fromCharCode(65 + i)}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            {mockProjects.map((project) => (
              <Link
                key={project.id}
                to={`/dashboard/board/${project.id}`}
                className="flex items-center justify-between border-b border-border p-4 last:border-0 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center gap-4">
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
          </CardContent>
        </Card>
      )}
    </div>
  )
}
