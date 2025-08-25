# Better Auth Configuration

This directory contains the Better Auth configuration for the Nike Product Catalog application.

## Files

- `config.ts` - Main Better Auth configuration with Drizzle adapter
- `client.ts` - Client-side auth utilities and hooks
- `server.ts` - Server-side auth utilities
- `provider.tsx` - React provider component for auth context
- `index.ts` - Main exports for easy importing

## Setup

1. **Environment Variables**: Make sure to set the following in your `.env` file:
   ```
   DATABASE_URL="your-neon-postgresql-url"
   BETTER_AUTH_SECRET="your-secret-key"
   BETTER_AUTH_URL="http://localhost:3000"
   NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"
   ```

2. **Database Tables**: The auth tables are defined in `src/lib/db/schema.ts` and include:
   - `user` - User accounts
   - `session` - User sessions
   - `account` - OAuth accounts and password storage
   - `verification` - Email verification tokens

3. **API Route**: The auth API is available at `/api/auth/[...all]` and handles all authentication requests.

## Usage

### Client-side
```typescript
import { useSession, signIn, signOut } from '@/lib/auth';

function MyComponent() {
  const { data: session } = useSession();
  
  if (session) {
    return <button onClick={() => signOut()}>Sign Out</button>;
  }
  
  return <button onClick={() => signIn.email({ email, password })}>Sign In</button>;
}
```

### Server-side
```typescript
import { getServerSession, requireAuth } from '@/lib/auth';

// In a server component or API route
const session = await getServerSession();
if (session) {
  // User is authenticated
}

// Or require authentication
const session = await requireAuth(); // Throws if not authenticated
```

## Features Configured

- Email and password authentication
- Session management with 7-day expiration
- Drizzle ORM integration
- TypeScript support
- Next.js App Router compatibility