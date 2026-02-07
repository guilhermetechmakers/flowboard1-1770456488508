import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const mockTemplates = [
  { id: '1', name: 'Product Roadmap', category: 'Product', description: 'Plan features and milestones' },
  { id: '2', name: 'Research Board', category: 'Research', description: 'Organize research and findings' },
  { id: '3', name: 'User Journey', category: 'Design', description: 'Map user flows and personas' },
  { id: '4', name: 'Meeting Notes', category: 'General', description: 'Structure meeting outcomes' },
  { id: '5', name: 'Sprint Planning', category: 'Engineering', description: 'Agile sprint breakdown' },
]

export function TemplatesPage() {
  const [search, setSearch] = useState('')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Templates</h1>
        <p className="text-muted-foreground">
          Start with a pre-built template or create a blank board
        </p>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button variant="outline" asChild>
          <Link to="/dashboard/projects/new">Blank Board</Link>
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {mockTemplates.map((template) => (
          <Card
            key={template.id}
            className="transition-all hover:shadow-card-hover cursor-pointer group"
          >
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                <FileText className="h-6 w-6" />
              </div>
              <CardTitle className="text-base">{template.name}</CardTitle>
              <CardDescription>{template.description}</CardDescription>
              <span className="text-xs text-muted-foreground">{template.category}</span>
            </CardHeader>
            <CardContent>
              <Button size="sm" className="w-full">
                Use Template
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
