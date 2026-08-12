# Clintergate Contracting — Migration Guide

This repository contains the Clintergate Contracting website source and the current public/business content needed to recreate it on another hosting provider.

## Included

The repository includes the React/TypeScript/Tailwind frontend, Express/tRPC backend, Drizzle schema and migrations, branding assets, and `database_export.json` containing the current `listings`, `reviews`, and `termsAndConditions` rows.

## Deliberately excluded

Credentials, database passwords, OAuth tokens, JWT/session secrets, server logs, Manus project metadata, and the `users` table are excluded. The users table contains personal identity data, and the Manus OAuth identity is not portable to another hosting provider. Create the new administrator account through the target host's authentication system and assign it the `admin` role according to that host's database model.

## Requirements

Use Node.js 18 or newer and a MySQL-compatible database such as MySQL, MariaDB, or TiDB. Create the following values in the target host's secret manager; do not commit them to GitHub:

```text
NODE_ENV=production
PORT=3000
DATABASE_URL=mysql://user:password@host:port/database_name
JWT_SECRET=<generate-a-long-random-secret>
VITE_APP_ID=<target-oauth-application-id>
VITE_OAUTH_PORTAL_URL=<target-login-portal-url>
OAUTH_SERVER_URL=<target-oauth-server-url>
OWNER_OPEN_ID=<target-owner-identity>
OWNER_NAME=<target-owner-name>
BUILT_IN_FORGE_API_URL=<target-api-url-if-used>
BUILT_IN_FORGE_API_KEY=<target-api-key-if-used>
VITE_FRONTEND_FORGE_API_URL=<target-frontend-api-url-if-used>
VITE_FRONTEND_FORGE_API_KEY=<target-frontend-api-key-if-used>
```

The OAuth and Manus built-in service variables are platform-specific. Replace those integrations if the new host does not provide equivalent services.

## Install, migrate, and build

```bash
pnpm install
pnpm db:push
pnpm build
pnpm start
```

The production server reads `PORT` and binds to `0.0.0.0`. Configure the host to route traffic to that port.

## Restore current content

After creating the schema, import `database_export.json` into the target database. It contains the current listings, reviews, and Terms & Conditions content. Preserve IDs and timestamps where the target database permits it. Create the new administrator account on the target host and set its role to `admin`; do not copy session cookies or JWT secrets.

## Final checklist

Configure the new domain, update the canonical URL in `client/index.html`, configure OAuth redirect URLs, set secrets through the hosting provider, run migrations, import the content export, and test the public pages and admin workflows.
