This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Admin access

Set `SUPABASE_ADMIN_USER_IDS` in `.env.local` to a comma-separated list of the authorized Supabase Auth user IDs. Set the same server-side environment variable in production. Requests to admin pages and server actions are denied unless the signed-in user's ID is on this list. The app fails closed if the variable is missing.

Supabase Auth sends signup confirmation emails. Set the project's Site URL and allow the `/login` callback URL under **Authentication > URL Configuration** (for example, `http://localhost:3000/login` for development and `https://your-domain/login` for production). The callback must be allowed so the browser can complete email confirmation before navigating to the admin page.

Email delivery is managed by Supabase, not this app. For production, configure a custom SMTP provider under **Authentication > SMTP Settings**, then check Supabase Auth logs and the provider's delivery/bounce logs if messages are missing.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
