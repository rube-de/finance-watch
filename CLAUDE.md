# Finance Watch - Local Development Guide

## Project Overview
Local-first, privacy-focused finance tracking application with encrypted SQLite database.

## Tech Stack

@docs/tech-stack.md

## Quick Start
```bash
# Install dependencies
pnpm install

# Development (both frontend & backend)
pnpm dev

# Or run separately
pnpm dev:api  # Backend on http://127.0.0.1:8080
pnpm dev:web  # Frontend on http://127.0.0.1:5173
```

## Key Architecture Decisions
- **SQLite with encryption**: Single file database, easy backups, SQLCipher-compatible
- **Local-only by default**: Binds to 127.0.0.1, no external access
- **Monorepo structure**: Frontend and backend in apps/ directory
- **Type safety**: Shared Zod schemas between frontend/backend

## Database Management
```bash
# Generate migrations
cd apps/api && pnpm db:generate

# Run migrations
pnpm db:migrate

# Open Drizzle Studio
pnpm db:studio
```

## Security Notes
- Database encryption key stored in `secrets/db_key.txt` (gitignored)
- Never commit secrets or .env files
- All services bound to localhost only
- Use Docker secrets in production

## Testing
```bash
# Run all tests
pnpm test

# Type checking
pnpm typecheck

# Linting
pnpm lint
```

## Docker Development
```bash
# Start services
pnpm docker:up

# View logs
pnpm docker:logs

# Stop services
pnpm docker:down
```

## Important Files
- `apps/api/src/db/schemas/` - Database schemas
- `apps/api/src/index.ts` - API entry point
- `apps/web/src/` - React application
- `docker-compose.yml` - Container orchestration
- `secrets/db_key.txt` - Database encryption key (create this!)

## Development Workflow
1. Always run `pnpm typecheck` before committing
2. Keep database migrations in version control
3. Test with encrypted database locally
4. Use structured logging with Pino
5. Follow TypeScript strict mode

## Documentation & Best Practices
- **Always consult Context7 for up-to-date documentation** when working with libraries and frameworks
- Use MCP tools for documentation lookup:
  - `mcp__MCP_DOCKER__resolve-library-id`: Find the correct library ID before looking up docs
  - `mcp__MCP_DOCKER__get-library-docs`: Retrieve current documentation for any library/framework
- This ensures we're using the latest patterns, best practices, and API references
- Priority libraries to check: React, Vite, Fastify, Drizzle, Tailwind CSS, TypeScript

## Specialized Agent Usage
Use these specialized agents for optimal development workflows:

### Frontend Development
- **`tailwind-css-expert`**: Use for all Tailwind CSS styling work
  - Creating and updating component styles
  - Implementing responsive designs
  - Working with utility classes and custom configurations
  - Ensuring consistent design system implementation

- **`react-vite-developer`**: Use for React and Vite development
  - Creating React components with latest React 19 patterns
  - Managing state and effects properly
  - Configuring Vite build optimizations
  - Implementing routing and data fetching patterns
  - TypeScript integration and type safety

### Backend Development
- **`fastify-backend-expert`**: Use for all Fastify backend work
  - Creating API routes and plugins following Fastify v5 best practices
  - Implementing middleware and error handlers
  - Schema validation with Zod integration
  - Database operations with Drizzle ORM
  - Maintaining KISS principles and simplicity

### Development Workflow
- **`git-commit-writer`**: Always use when committing code
  - Generates professional, conventional commit messages
  - Follows project commit standards (feat, fix, chore, etc.)
  - Ensures consistent commit message format

- **`test-runner`**: Use for running and analyzing tests
  - Execute test suites and analyze failures
  - Provides detailed failure analysis
  - Helps identify root causes without making fixes

### When to Use Agents
- Proactively engage agents when working in their domain
- Agents ensure best practices and modern patterns are followed
- They have specialized knowledge of their respective frameworks
- Use multiple agents in sequence for complex features (e.g., frontend + backend + git)

## Backup Strategy
- SQLite Online Backup API for hot snapshots
- `VACUUM INTO` for cold backups
- Store backups in `backups/` directory (gitignored)
- Test restore process regularly