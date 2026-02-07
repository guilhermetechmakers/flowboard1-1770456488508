import { User, Building2, Sparkles, Bell } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import * as Tabs from '@radix-ui/react-tabs'

export function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Settings</h1>
        <p className="text-muted-foreground">
          Manage your profile, organization, and preferences
        </p>
      </div>

      <Tabs.Root defaultValue="profile" className="space-y-6">
        <Tabs.List className="flex gap-2 border-b border-border">
          <Tabs.Trigger
            value="profile"
            className="border-b-2 border-transparent px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-foreground"
          >
            Profile
          </Tabs.Trigger>
          <Tabs.Trigger
            value="organization"
            className="border-b-2 border-transparent px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-foreground"
          >
            Organization
          </Tabs.Trigger>
          <Tabs.Trigger
            value="ai"
            className="border-b-2 border-transparent px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-foreground"
          >
            AI Settings
          </Tabs.Trigger>
          <Tabs.Trigger
            value="notifications"
            className="border-b-2 border-transparent px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-foreground"
          >
            Notifications
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Profile
              </CardTitle>
              <CardDescription>Update your name and email</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>
              <Button>Save changes</Button>
            </CardContent>
          </Card>
        </Tabs.Content>

        <Tabs.Content value="organization">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Organization
              </CardTitle>
              <CardDescription>Manage members, roles, and SSO</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline">Invite members</Button>
            </CardContent>
          </Card>
        </Tabs.Content>

        <Tabs.Content value="ai">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                AI Settings
              </CardTitle>
              <CardDescription>Model selection, credit usage, privacy</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Configure AI agent preferences.</p>
            </CardContent>
          </Card>
        </Tabs.Content>

        <Tabs.Content value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
              <CardDescription>Email, in-app, and webhooks</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Configure notification preferences.</p>
            </CardContent>
          </Card>
        </Tabs.Content>
      </Tabs.Root>
    </div>
  )
}
