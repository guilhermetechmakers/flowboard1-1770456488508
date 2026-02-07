import { Link } from 'react-router-dom'
import { Sparkles, Layers, Users, Zap, ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    icon: Sparkles,
    title: 'AI-Powered Agent',
    description: 'Context-aware AI that summarizes, proposes next steps, detects gaps, and generates content for your boards.',
  },
  {
    icon: Layers,
    title: 'Visual Board',
    description: 'Infinite canvas for nodes and edges. Organize ideas, research, data, and workflows as connected flowcharts.',
  },
  {
    icon: Users,
    title: 'Real-time Collaboration',
    description: 'Collaborate with your team. Presence, cursors, comments, and inline editing—all in real time.',
  },
  {
    icon: Zap,
    title: 'Integrations',
    description: 'Connect with Google Drive, Notion, Slack, GitHub, and more. Import and export in multiple formats.',
  },
]

const pricingTiers = [
  {
    name: 'Free',
    price: '$0',
    description: 'For individuals and small teams',
    features: ['Up to 3 boards', '2 collaborators', 'Basic AI suggestions', 'Community support'],
    cta: 'Get Started',
    href: '/signup',
    primary: false,
  },
  {
    name: 'Pro',
    price: '$15',
    period: '/month',
    description: 'For growing teams',
    features: ['Unlimited boards', '10 collaborators', 'Full AI agent', 'Export PNG/PDF/JSON', 'Priority support'],
    cta: 'Start Free Trial',
    href: '/signup?plan=pro',
    primary: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For organizations',
    features: ['Unlimited everything', 'SSO/SAML', 'Advanced AI settings', 'Dedicated support', 'Audit logs'],
    cta: 'Request Demo',
    href: '/signup?plan=enterprise',
    primary: false,
  },
]

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-hero font-hero text-foreground sm:text-6xl animate-fade-in-up">
              AI-Assisted Collaborative
              <span className="bg-gradient-to-r from-primary to-primary-hover bg-clip-text text-transparent">
                {' '}Visual Board
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground animate-fade-in-up [animation-delay:100ms]">
              Organize ideas, research, data, and workflows as connected flowchart nodes. Each project includes a context-aware AI agent that summarizes, proposes next steps, and generates content.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-in-up [animation-delay:200ms]">
              <Button asChild size="lg" className="min-w-[160px]">
                <Link to="/signup">Get Started</Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="min-w-[160px]">
                <Link to="/demo">Request Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features - Bento grid */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-foreground text-center mb-12">
          Everything you need to map and grow
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <Card
                key={feature.title}
                className="group transition-all duration-300 hover:scale-[1.02] hover:shadow-card-hover"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Live demo teaser */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border bg-surface p-8 md:p-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">
                See FlowBoard in action
              </h2>
              <p className="mt-2 text-muted-foreground">
                Explore a read-only sample board to see how nodes, edges, and AI suggestions work together.
              </p>
            </div>
            <Button asChild size="lg">
              <Link to="/demo" className="inline-flex items-center gap-2">
                View Live Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-foreground text-center mb-12">
          Simple, transparent pricing
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card
              key={tier.name}
              className={tier.primary ? 'border-primary shadow-glow' : ''}
            >
              <CardHeader>
                <CardTitle>{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-foreground">{tier.price}</span>
                  {tier.period && (
                    <span className="text-muted-foreground">{tier.period}</span>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant={tier.primary ? 'primary' : 'secondary'}
                  className="w-full mt-4"
                >
                  <Link to={tier.href}>{tier.cta}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="font-semibold text-foreground">FlowBoard</span>
            </div>
            <nav className="flex flex-wrap justify-center gap-6">
              <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground">
                Terms
              </Link>
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
                Privacy
              </Link>
              <Link to="/docs" className="text-sm text-muted-foreground hover:text-foreground">
                Docs
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground">
                Contact
              </Link>
            </nav>
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} FlowBoard. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
