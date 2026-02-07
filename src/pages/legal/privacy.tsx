import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 py-12 px-4">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Privacy Policy</h1>
        <p className="mt-2 text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>1. Information We Collect</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none dark:prose-invert">
          <p>
            We collect information you provide directly, including account details, usage data, and content you create on FlowBoard. We use this to provide and improve our services.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>2. Data Retention</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none dark:prose-invert">
          <p>
            We retain your data for as long as your account is active. You may request deletion of your data at any time.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>3. Your Rights</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none dark:prose-invert">
          <p>
            You have the right to access, correct, export, or delete your personal data. Contact us at privacy@flowboard.com for data protection inquiries.
          </p>
        </CardContent>
      </Card>

      <p className="text-sm text-muted-foreground">
        <Link to="/" className="text-primary hover:underline">Back to home</Link>
      </p>
    </div>
  )
}
