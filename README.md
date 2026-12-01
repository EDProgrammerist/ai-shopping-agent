# Aisle | AI Shopping Agent

![Aisle landing page with the headline “Meet your shopping agent”](./design/aisle-thumbnail.png)

![Next.js](https://img.shields.io/badge/next%20js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-626CD9?style=for-the-badge&logo=Stripe&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-%236E9F18?style=for-the-badge&logo=Vitest&logoColor=%23fcd703)

Aisle searches Target in a live browser, recommends up to three products, and adds your chosen item to your Target cart. You can watch the agent work and take over the browser to check out yourself.

## How it works

1. Sign in and describe what you’re looking for, such as “Find noise-canceling headphones under $100.”
2. Watch the agent search Target in the live browser and review the product cards in chat. Aisle shows prices and includes ratings and review counts when available.
3. Select **Add to cart** on a product. Aisle verifies that it appears in your Target cart.
4. Select **Take control** in the browser panel to sign in to Target or complete checkout yourself.

## Tech stack

| Area | Technology and role |
| --- | --- |
| Frontend | Next.js App Router, React, TypeScript, Tailwind CSS, and shadcn/ui |
| Backend | Convex stores conversations, shopping runs, and product results and streams updates to the chat |
| Browser automation | Browserbase provides the live browser and persistent browser contexts. Stagehand extracts results and interacts with the cart |
| Accounts and billing | Clerk handles sign-in. Stripe manages Aisle subscriptions and the billing portal |
| Testing and monitoring | Vitest and `convex-test` cover backend flows. Sentry captures errors |

## Quick start

Use Node.js 24.x and npm. You’ll need a Convex project, a Clerk application, and a Browserbase API key to run the shopping flow.

```bash
git clone https://github.com/EDProgrammerist/ai-shopping-agent.git
cd ai-shopping-agent
npm ci
```

1. Run `npx convex dev` and follow the prompts to connect a Convex cloud development deployment. Leave it running while you develop.
2. Enable the **Convex** integration in the Clerk Dashboard. Add the Clerk keys to `.env.local` and set `CLERK_JWT_ISSUER_DOMAIN` to Clerk’s Frontend API URL in your Convex deployment. [Convex and Clerk setup](https://docs.convex.dev/auth/clerk)
3. Set `BROWSERBASE_API_KEY` on the Convex deployment. Set `GEMINI_API_KEY` there if you want to use the app’s explicit Gemini model configuration.
4. In a second terminal, run `npm run dev`. Open [localhost:3000](http://localhost:3000), sign up, and start a chat.

### Environment variables

**Next.js `.env.local`**

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_CONVEX_URL` | Convex deployment URL, written by `npx convex dev` |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `CLERK_SECRET_KEY` | Clerk server key |
| `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_AUTH_TOKEN` | Optional Next.js monitoring and source map uploads |

**Convex deployment settings**

Set these in the Convex Dashboard or with `npx convex env set VARIABLE_NAME`.

| Variable | Purpose |
| --- | --- |
| `CLERK_JWT_ISSUER_DOMAIN` | Clerk Frontend API URL used to validate Convex tokens |
| `BROWSERBASE_API_KEY` | Browserbase API key for shopping runs |
| `GEMINI_API_KEY` | Optional key for the Gemini model configured in Stagehand |
| `CLERK_WEBHOOK_SIGNING_SECRET` | Signing secret for Clerk account deletion events |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Required to enable Aisle subscription billing |
| `STRIPE_PRICE_MONTHLY`, `STRIPE_PRICE_YEARLY` | Stripe price IDs for the two Pro billing intervals |
| `SITE_URL` | App origin for Stripe redirects, such as `http://localhost:3000` for local development |
| `SENTRY_DSN`, `SENTRY_ENVIRONMENT` | Optional Convex error monitoring settings |

### Webhooks

Register webhook URLs on your Convex deployment’s HTTP Actions domain (`https://<deployment>.convex.site`). Enable the Stripe Customer Portal to use the billing management flow in Settings.

| Provider | Endpoint | Events |
| --- | --- | --- |
| Clerk | `/clerk/webhook` | `user.deleted` |
| Stripe | `/stripe/webhook` | Checkout, subscription, and invoice events listed in [`convex/stripe.ts`](./convex/stripe.ts) |

## Repository structure

```text
app/          Landing, authentication, chat, pricing, and settings routes
components/   Landing, chat, live browser, and shared UI components
convex/       Schema, shopping actions, account data, billing, webhooks, and backend tests
design/       Design references and README thumbnail
lib/          Shared helpers and configuration
public/       Images and videos served by the app
```

## Development checks

| Command | What it does |
| --- | --- |
| `npm run lint` | Runs ESLint |
| `npm test` | Runs the Vitest suite |
| `npm run build` | Builds the Next.js app for production |
| `npm start` | Serves the production build locally |

## Deployment

For a Vercel deployment, set the production Clerk keys and `CONVEX_DEPLOY_KEY` in Vercel, then use `npx convex deploy --cmd 'npm run build'` as the build command. Configure the backend variables in the production Convex deployment and point Clerk and Stripe at its HTTP Actions URLs for the features you enable. [Convex deployment guide for Vercel](https://docs.convex.dev/production/hosting/vercel)

Badges from [Badges4-README.md-Profile](https://alexandresanlim.github.io/Badges4-README.md-Profile/#/).
