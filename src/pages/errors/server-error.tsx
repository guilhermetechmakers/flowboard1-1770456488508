import { Link } from 'react-router-dom'
import { RefreshCw, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ServerErrorPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <h1 className="text-8xl font-bold text-destructive">500</h1>
      <p className="mt-4 text-xl font-semibold text-foreground">Something went wrong</p>
      <p className="mt-2 text-muted-foreground text-center max-w-md">
        We&apos;re sorry, but something went wrong on our end. Please try again later.
      </p>
      <div className="mt-8 flex gap-4">
        <Button onClick={() => window.location.reload()} className="inline-flex items-center gap-2">
          <RefreshCw className="h-4 w-4" />
          Retry
        </Button>
        <Button variant="secondary" asChild>
          <Link to="/" className="inline-flex items-center gap-2">
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  )
}
