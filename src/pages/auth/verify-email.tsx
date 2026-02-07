import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function VerifyEmailPage() {
  const [searchParams] = useSearchParams()
  const status = searchParams.get('status') ?? 'success'
  const [isResending, setIsResending] = useState(false)

  const isSuccess = status === 'success'

  const handleResend = async () => {
    setIsResending(true)
    try {
      await new Promise((r) => setTimeout(r, 1000))
    } finally {
      setIsResending(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          {isSuccess ? (
            <>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                <CheckCircle className="h-10 w-10 text-accent" />
              </div>
              <CardTitle className="mt-4">Email verified</CardTitle>
              <CardDescription>
                Your account has been verified. You can now access your dashboard.
              </CardDescription>
            </>
          ) : (
            <>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                <XCircle className="h-10 w-10 text-destructive" />
              </div>
              <CardTitle className="mt-4">Verification failed</CardTitle>
              <CardDescription>
                The verification link may have expired or is invalid. Please request a new verification email.
              </CardDescription>
            </>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          {isSuccess ? (
            <Button asChild className="w-full">
              <Link to="/dashboard">Continue to Dashboard</Link>
            </Button>
          ) : (
            <>
              <Button
                className="w-full"
                disabled={isResending}
                onClick={handleResend}
              >
                {isResending ? 'Sending...' : 'Resend verification email'}
              </Button>
              <Button asChild variant="secondary" className="w-full">
                <Link to="/login">Back to sign in</Link>
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
