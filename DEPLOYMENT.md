# Deployment Guide

Homie is designed to deploy instantly with no backend setup.

## What Ships Today

- Next.js front end
- Teddy-bear Homie UI
- Browser-persisted memories and preferences
- `localStorage`-based auth and user state

This means the app works out of the box on a single device/browser. Nothing needs to be provisioned before deployment.

## Recommended Hosting

### Vercel

Best fit for this project.

```bash
npm install -g vercel
vercel
```

### Netlify

Also works as a zero-config static deployment target.

Build settings:

- Build command: `npm run build`
- Publish directory: `.next`
- Node version: 18+

## Required Environment Variables

None.

The app does not need:

- database credentials
- auth provider keys
- API gateway settings

## Browser Persistence

Current data is saved locally in the browser.

- memories persist per browser profile
- login/auth state persists per browser profile
- theme and UI preferences persist per browser profile
- data does not sync across devices

## Optional Future Database Setup

If you later want cross-device accounts and synced memories, add a backend and replace the local storage layer with API calls.

Suggested approach:

1. Add a backend service for auth and memory APIs.
2. Store users and memories in MongoDB, Supabase, or Firebase.
3. Swap browser storage helpers for server calls.
4. Keep the UI components unchanged.

Suggested modules to replace:

- `lib/auth.ts`
- `lib/user-data.ts`

## If You Add MongoDB Later

Use MongoDB only when the app needs shared accounts or synced memory data.

Typical setup:

- Create a database cluster
- Add a backend connection string
- Define collections for users, memories, and embeddings
- Move `localStorage` reads/writes behind API routes

## Pre-Deployment Checklist

- `npm run build` succeeds
- Home page loads
- Bear component renders correctly
- Theme and memory persistence work in the browser
- No environment variables are required

## Notes

- The current app is intentionally simple and deploys with no database setup.
- The architecture diagram in the README reflects the larger planned system, not a required deployment dependency for this repo snapshot.

