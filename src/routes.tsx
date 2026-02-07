import { createBrowserRouter, Navigate } from 'react-router-dom'
import { SidebarProvider } from '@/contexts/sidebar-context'
import { LandingPage } from '@/pages/landing'
import { LoginPage } from '@/pages/auth/login'
import { SignupPage } from '@/pages/auth/signup'
import { ForgotPasswordPage } from '@/pages/auth/forgot-password'
import { VerifyEmailPage } from '@/pages/auth/verify-email'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { DashboardOverview } from '@/pages/dashboard/overview'
import { ProjectsPage } from '@/pages/dashboard/projects'
import { BoardPage } from '@/pages/dashboard/board'
import { TemplatesPage } from '@/pages/dashboard/templates'
import { ImportExportPage } from '@/pages/dashboard/import-export'
import { SettingsPage } from '@/pages/dashboard/settings'
import { HelpPage } from '@/pages/help'
import { NotFoundPage } from '@/pages/errors/not-found'
import { ServerErrorPage } from '@/pages/errors/server-error'
import { PrivacyPage } from '@/pages/legal/privacy'
import { TermsPage } from '@/pages/legal/terms'

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/signup', element: <SignupPage /> },
  { path: '/forgot-password', element: <ForgotPasswordPage /> },
  { path: '/verify-email', element: <VerifyEmailPage /> },
  { path: '/demo', element: <LandingPage /> },
  { path: '/help', element: <HelpPage /> },
  { path: '/privacy', element: <PrivacyPage /> },
  { path: '/terms', element: <TermsPage /> },
  {
    path: '/dashboard',
    element: (
      <SidebarProvider>
        <DashboardLayout />
      </SidebarProvider>
    ),
    children: [
      { index: true, element: <DashboardOverview /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'projects/new', element: <Navigate to="/dashboard/projects" replace /> },
      { path: 'board', element: <BoardPage /> },
      { path: 'board/:projectId', element: <BoardPage /> },
      { path: 'templates', element: <TemplatesPage /> },
      { path: 'import-export', element: <ImportExportPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'team', element: <Navigate to="/dashboard/settings" replace /> },
      { path: 'billing', element: <Navigate to="/dashboard/settings" replace /> },
      { path: 'profile', element: <Navigate to="/dashboard/settings" replace /> },
    ],
  },
  { path: '/contact', element: <Navigate to="/help" replace /> },
  { path: '/docs', element: <Navigate to="/help" replace /> },
  { path: '/500', element: <ServerErrorPage /> },
  { path: '*', element: <NotFoundPage /> },
])
