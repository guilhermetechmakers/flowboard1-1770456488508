import { useState } from 'react'
import { Upload, Download, FileSpreadsheet, FileJson, Image } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function ImportExportPage() {
  const [, setImportFile] = useState<File | null>(null)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Import / Export</h1>
        <p className="text-muted-foreground">
          Import data from CSV or JSON, or export your boards
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Import
            </CardTitle>
            <CardDescription>
              Upload CSV or JSON files. Map columns to node properties.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-12 transition-colors hover:border-primary/50"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                const file = e.dataTransfer.files[0]
                if (file) setImportFile(file)
              }}
            >
              <Upload className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground mb-2">
                Drag and drop or click to upload
              </p>
              <p className="text-xs text-muted-foreground">
                CSV, JSON (max 10MB)
              </p>
              <Button variant="secondary" className="mt-4">
                Select file
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Export
            </CardTitle>
            <CardDescription>
              Export your board as PNG, PDF, CSV, or JSON
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              <Button variant="outline" className="justify-start">
                <Image className="mr-2 h-4 w-4" />
                Export as PNG
              </Button>
              <Button variant="outline" className="justify-start">
                <FileSpreadsheet className="mr-2 h-4 w-4" />
                Export as PDF
              </Button>
              <Button variant="outline" className="justify-start">
                <FileSpreadsheet className="mr-2 h-4 w-4" />
                Export as CSV
              </Button>
              <Button variant="outline" className="justify-start">
                <FileJson className="mr-2 h-4 w-4" />
                Export as JSON
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
