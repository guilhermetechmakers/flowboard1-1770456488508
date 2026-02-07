import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 py-12 px-4">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Terms of Service</h1>
        <p className="mt-2 text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>1. Acceptance</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none dark:prose-invert">
          <p>
            By using FlowBoard, you agree to these Terms of Service. If you do not agree, please do not use our services.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>2. Acceptable Use</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none dark:prose-invert">
          <p>
            You agree to use FlowBoard only for lawful purposes. You may not violate any applicable laws, infringe on others&apos; rights, or misuse our systems.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>3. Liability</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none dark:prose-invert">
          <p>
            FlowBoard is provided &quot;as is.&quot; We are not liable for any indirect, incidental, or consequential damages arising from your use of our services.
          </p>
        </CardContent>
      </Card>

      <p className="text-sm text-muted-foreground">
        <Link to="/" className="text-primary hover:underline">Back to home</Link>
      </p>
    </div>
  )
}
