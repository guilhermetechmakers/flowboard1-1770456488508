import { Link } from 'react-router-dom'
import { HelpCircle, Book, Video, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import * as Accordion from '@radix-ui/react-accordion'

const faqs = [
  { q: 'How do I create a new board?', a: 'Click "New Board" from the dashboard or use the plus icon in the top navigation.' },
  { q: 'How does the AI agent work?', a: 'The AI agent analyzes your nodes and context to suggest summaries, next steps, and links. You can apply or dismiss suggestions.' },
  { q: 'Can I invite collaborators?', a: 'Yes, use the share button on any board to invite team members via email. Roles can be configured in Settings.' },
  { q: 'What file formats can I import?', a: 'We support CSV and JSON. Map your columns to node properties during import.' },
]

export function HelpPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 py-12">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-foreground">Help & Support</h1>
        <p className="mt-2 text-muted-foreground">
          Get started, explore guides, and get in touch
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <Book className="h-8 w-8 text-primary mb-2" />
            <CardTitle className="text-base">Documentation</CardTitle>
            <CardDescription>Detailed guides and API reference</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" size="sm" asChild>
              <Link to="/docs">View Docs</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Video className="h-8 w-8 text-primary mb-2" />
            <CardTitle className="text-base">Video Tutorials</CardTitle>
            <CardDescription>Watch step-by-step tutorials</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" size="sm">Watch Videos</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <MessageCircle className="h-8 w-8 text-primary mb-2" />
            <CardTitle className="text-base">Contact Support</CardTitle>
            <CardDescription>Get help from our team</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" size="sm" asChild>
              <Link to="/contact">Contact</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            FAQ
          </CardTitle>
          <CardDescription>Frequently asked questions</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion.Root type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <Accordion.Item
                key={i}
                value={`item-${i}`}
                className="rounded-lg border border-border"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium hover:bg-muted/50 rounded-lg">
                  {faq.q}
                  <span className="text-muted-foreground">+</span>
                </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="px-4 pb-3 text-sm text-muted-foreground">
                {faq.a}
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </CardContent>
      </Card>
    </div>
  )
}
