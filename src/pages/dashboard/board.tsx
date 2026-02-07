import { useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  MousePointer2,
  Move,
  Link2,
  Square,
  LayoutGrid,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Sparkles,
  Type,
  Link as LinkIcon,
  FileText,
  Image,
  CheckSquare,
  Table,
  Code,
  StickyNote,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const nodeTypes = [
  { type: 'text', icon: Type, label: 'Text' },
  { type: 'link', icon: LinkIcon, label: 'Research Link' },
  { type: 'file', icon: FileText, label: 'File' },
  { type: 'image', icon: Image, label: 'Image' },
  { type: 'task', icon: CheckSquare, label: 'Task' },
  { type: 'table', icon: Table, label: 'Table' },
  { type: 'code', icon: Code, label: 'Code' },
  { type: 'note', icon: StickyNote, label: 'Note' },
]

const mockNodes = [
  { id: '1', x: 100, y: 100, title: 'Research Phase', type: 'text' },
  { id: '2', x: 400, y: 100, title: 'Design Phase', type: 'text' },
  { id: '3', x: 250, y: 300, title: 'Implementation', type: 'task' },
]

export function BoardPage() {
  const { projectId: _projectId } = useParams()
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [aiPanelOpen, setAiPanelOpen] = useState(true)

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-4">
      {/* Toolbar */}
      <div className="flex w-14 flex-col items-center gap-1 rounded-lg border border-border bg-card p-2">
        <Button size="icon" variant="ghost" className="h-9 w-9">
          <MousePointer2 className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="ghost" className="h-9 w-9">
          <Move className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="ghost" className="h-9 w-9">
          <Link2 className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="ghost" className="h-9 w-9">
          <Square className="h-4 w-4" />
        </Button>
        <div className="my-2 h-px w-full bg-border" />
        <Button size="icon" variant="ghost" className="h-9 w-9">
          <LayoutGrid className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="ghost" className="h-9 w-9">
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="ghost" className="h-9 w-9">
          <Redo2 className="h-4 w-4" />
        </Button>
        <div className="my-2 h-px w-full bg-border" />
        <Button size="icon" variant="ghost" className="h-9 w-9">
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="ghost" className="h-9 w-9">
          <ZoomOut className="h-4 w-4" />
        </Button>
      </div>

      {/* Canvas */}
      <div className="relative flex-1 overflow-hidden rounded-lg border border-border bg-surface">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(230,233,238,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(230,233,238,0.5)_1px,transparent_1px)] bg-[size:20px_20px]" />
        <div className="relative h-full min-h-[400px] p-8">
          {mockNodes.map((node) => (
            <div
              key={node.id}
              onClick={() => setSelectedNode(node.id)}
              className={cn(
                'absolute cursor-pointer rounded-lg border-2 bg-card p-4 shadow-card transition-all hover:shadow-card-hover',
                selectedNode === node.id
                  ? 'border-primary shadow-glow'
                  : 'border-border hover:border-primary/50'
              )}
              style={{ left: node.x, top: node.y }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-foreground">{node.title}</span>
                <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                  {node.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Node types palette */}
      <div className="flex w-14 flex-col items-center gap-1 rounded-lg border border-border bg-card p-2">
        {nodeTypes.map(({ type, icon: Icon, label }) => (
          <Button
            key={type}
            size="icon"
            variant="ghost"
            className="h-9 w-9"
            title={label}
          >
            <Icon className="h-4 w-4" />
          </Button>
        ))}
      </div>

      {/* AI Panel */}
      {aiPanelOpen && (
        <Card className="w-80 shrink-0">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              AI Agent
            </CardTitle>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={() => setAiPanelOpen(false)}
            >
              ×
            </Button>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Ask the AI to summarize, expand, or suggest next steps for your nodes.
            </p>
            <div className="space-y-2">
              <Button variant="secondary" size="sm" className="w-full justify-start">
                Summarize selected
              </Button>
              <Button variant="secondary" size="sm" className="w-full justify-start">
                Suggest links
              </Button>
              <Button variant="secondary" size="sm" className="w-full justify-start">
                Generate next steps
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
