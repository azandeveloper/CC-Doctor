# CC-Doctor

This repository now includes a minimal Node/Express web app + API implementing:

- Sign-up / login / logout using bcrypt-hashed passwords
- JWT access + refresh tokens stored in HttpOnly cookies
- Refresh flow to keep users authenticated
- Prisma models for users, profiles, sessions, password reset tokens, and follow relationships
- Profile editing and follow/unfollow endpoints
- Jest + Supertest unit + e2e tests for the main happy paths

## Running

1. Install deps: `npm install`
2. Set env (optional):

```bash
export DATABASE_URL="file:./dev.db"
export JWT_ACCESS_SECRET="dev-access-secret"
export JWT_REFRESH_SECRET="dev-refresh-secret"
```

3. Create the DB schema:

```bash
npx prisma db push
```

4. Start:

```bash
npm start
```

Then open http://localhost:3000
