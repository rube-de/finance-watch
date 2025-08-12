import type { Config } from 'drizzle-kit';

export default {
  schema: './src/db/schemas/*.ts',
  out: './src/db/migrations',
  driver: 'better-sqlite',
  dbCredentials: {
    url: './data/app.db',
  },
  verbose: true,
  strict: true,
} satisfies Config;