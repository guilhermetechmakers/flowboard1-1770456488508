# FlowBoard

AI-assisted collaborative visual board for teams to organize ideas, research, data, and workflows as connected flowchart nodes.

## Tech Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS v3
- React Router 6
- Radix UI / Shadcn-style components
- TanStack React Query
- React Hook Form + Zod
- Sonner (toasts)
- Recharts

## Setup

```bash
# Install dependencies (use pnpm - npm may have issues with vite installation)
pnpm install

# Build
pnpm run build

# Development (do not run in automated environments)
pnpm run dev
```

## Project Structure

- `src/pages/` - Page components (landing, auth, dashboard, etc.)
- `src/components/` - Reusable UI and layout components
- `src/lib/` - API utilities, helpers
- `src/contexts/` - React contexts (sidebar state)
- `src/routes.tsx` - React Router configuration

## Pages

- **Landing** - Hero, features, pricing, footer
- **Auth** - Login, Signup, Forgot Password, Email Verification
- **Dashboard** - Overview, Projects, Board, Templates, Import/Export, Settings
- **Legal** - Privacy, Terms
- **Errors** - 404, 500
