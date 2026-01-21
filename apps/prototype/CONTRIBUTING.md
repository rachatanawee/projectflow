# Contributing to Predicter

## Development Setup

1. Fork and clone the repository
2. Install dependencies: `bun install`
3. Copy `.env.example` to `.env.local` and configure
4. Run development server: `bun dev`

## Code Style

- Use TypeScript for all new code
- Follow existing code formatting (Prettier/ESLint)
- Use meaningful variable and function names
- Add comments for complex logic

## Project Structure

```
crm-prediction/
├── app/                    # Next.js App Router
│   ├── [locale]/          # Internationalized routes
│   │   ├── (auth)/        # Authentication pages
│   │   └── (dashboard)/   # Dashboard pages
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── tablecn/          # Data grid components
├── lib/                   # Utilities and helpers
│   ├── actions/          # Server actions
│   ├── supabase/         # Supabase clients
│   └── ldap.ts           # LDAP authentication
└── public/               # Static assets
```

## Key Technologies

### Authentication
- **Supabase Auth**: Session management
- **LDAP**: CSI Group authentication
- **API Routes**: Login endpoint at `/api/auth/login`

### Data Grid
- **TanStack Table v8**: Table state management
- **Custom hooks**: `useDataGrid` for grid functionality
- **localStorage**: Persist user preferences

### Cookies Configuration
All cookie settings use:
- `secure: false` - HTTP/HTTPS compatibility
- `sameSite: 'lax'` - CSRF protection
- No `domain` - IP address support

Files to check:
- `lib/supabase/client.ts`
- `lib/supabase/server.ts`
- `lib/supabase/middleware.ts`
- `proxy.ts`

## Making Changes

### Adding New Features

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Test thoroughly
4. Commit with clear messages
5. Push and create a merge request

### Modifying Data Grid

The data grid state is persisted in localStorage with key `prediction-data-grid-settings`.

To add new columns:
1. Update `PredictionData` interface in `client-page.tsx`
2. Add column definition in `columns` array
3. Map data in `page.tsx`

### Updating Authentication

Login flow:
1. User submits form → `app/[locale]/(auth)/login/page.tsx`
2. Calls API → `app/api/auth/login/route.ts`
3. Authenticates via LDAP → `lib/ldap.ts`
4. Creates/updates Supabase user
5. Sets session cookies
6. Redirects to dashboard

### Modifying Cookies

When changing cookie settings, update ALL files:
- `lib/supabase/client.ts` - Browser client
- `lib/supabase/server.ts` - Server actions
- `lib/supabase/middleware.ts` - Middleware
- `proxy.ts` - Main middleware

## Testing

### Manual Testing Checklist

- [ ] Login with LDAP credentials
- [ ] View predictions in data grid
- [ ] Filter and sort data
- [ ] Pin/unpin columns
- [ ] Resize columns
- [ ] Hide/show columns
- [ ] Export to CSV
- [ ] Logout
- [ ] Refresh page (state persistence)

### Testing on HTTP

The app is configured to work on HTTP with IP addresses:
```
http://192.168.11.80:3456
```

Test that cookies are set correctly in browser DevTools.

## CI/CD

GitLab CI/CD is currently disabled via workflow rules in `.gitlab-ci.yml`.

To enable:
```yaml
workflow:
  rules:
    - when: always
```

Pipelines include:
- **Build**: Docker image build and push
- **Deploy Staging**: Port 3457 (manual)
- **Deploy Production**: Port 3456 (manual)

## Common Issues

### Cookies Not Setting

Check:
1. All Supabase clients have `secure: false`
2. No `domain` is set in cookie options
3. `sameSite: 'lax'` is configured
4. Browser allows cookies from IP addresses

### Data Grid State Not Persisting

Check:
1. localStorage key: `prediction-data-grid-settings`
2. State structure includes all required fields
3. No errors in browser console

### LDAP Authentication Failing

Check:
1. LDAP environment variables are set
2. LDAP server is accessible
3. Bind DN and password are correct
4. User exists in LDAP directory

## Commit Messages

Use conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Formatting
- `refactor:` Code restructuring
- `test:` Tests
- `chore:` Maintenance

Example:
```
feat: add column pinning to data grid
fix: cookies not setting on HTTP
docs: update README with deployment info
```

## Questions?

Contact the development team or create an issue in GitLab.
