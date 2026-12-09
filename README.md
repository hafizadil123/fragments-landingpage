# Fragments Landing Page

Modern, interactive landing page for FragmentTrails featuring 3D visualizations and an AI-powered trending topics system.

## ✨ New Features

### 🎨 3D Interactive Hero
- Built with React Three Fiber and three.js
- Animated 3D fragment trail visualization
- Smooth scroll-driven animations
- Fully responsive with reduced-motion support

### 📈 Trending Topics System
- Real-time trending topics from Google Trends
- AI-generated educational discussion prompts (OpenAI, Anthropic, or Google AI)
- Email notifications for subscribed topics
- Automatic updates via Vercel Cron (every 3 hours)
- **Safety**: Content filtering, dry-run mode, double opt-in

📖 **[Full documentation →](./TRENDING_TOPICS.md)**

## Prerequisites

- Node.js 20+
- npm (or yarn / pnpm)
- LLM API key (OpenAI, Anthropic, or Google AI) for trending topics
- Email provider API key (Resend or SendGrid) for notifications

## Local setup

1. Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd fragments-landingpage
npm install
```

2. Copy the environment template and fill in your values:

```bash
cp .env.example .env.local
```

3. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment variables

All public variables use the `NEXT_PUBLIC_` prefix. See `.env.example` for the full template.

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes (production) | Canonical site URL, no trailing slash (e.g. `https://fragmenttrails.com`). Used for SEO, sitemap, and canonical links. |
| `NEXT_PUBLIC_API_BASE_URL` | Yes | Backend API base URL for the contact form. |
| `NEXT_PUBLIC_FRONTEND_APP_URL` | No | Main app URL for sign-up links. Defaults to `https://app.fragmenttrails.com`. |
| `NEXT_PUBLIC_FRONTEND_APP_BASE_URL` | No | Base URL for auth links when the app runs on a separate origin. Leave unset for same-origin `/auth/*` paths. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | No | Google Analytics 4 measurement ID. |
| `NEXT_PUBLIC_GTM_ID` | No | Google Tag Manager container ID. |
| `NEXT_PUBLIC_CLARITY_ID` | No | Microsoft Clarity project ID. |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | No | Google AdSense client ID (`ca-pub-…`). Loads only after “Accept all” cookie consent. |
| `NEXT_PUBLIC_ADSENSE_SLOT_BLOG` | No | AdSense unit slot for blog article pages. Leave unset to hide units. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | No | Google Search Console verification code. |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | No | Bing Webmaster Tools verification code. |
| `NEXT_PUBLIC_HOMEPAGE_DEMO_VIDEO_URL` | No | Demo video URL shown on the homepage. |
| `NEXT_PUBLIC_HOMEPAGE_DEMO_VIDEO_TITLE` | No | Title for the demo video section. |
| `NEXT_PUBLIC_WEB_VITALS_ENDPOINT` | No | Optional endpoint to POST web vitals metrics. |

For local development, `.env.local` is loaded automatically and is gitignored.

## Build and run locally

```bash
npm run build
npm run start
```

Lint the project:

```bash
npm run lint
```

## Deploy to Vercel

This project is optimized for Vercel deployment with API routes, Cron jobs, and automatic previews.

### Initial Setup

1. Import the repository in [Vercel](https://vercel.com/new)
2. Set the framework preset to **Next.js** (auto-detected)
3. Add environment variables under **Settings → Environment Variables**:

**Required:**
```
NEXT_PUBLIC_SITE_URL=https://fragmenttrails.com
LLM_PROVIDER=openai
OPENAI_API_KEY=sk-...
EMAIL_PROVIDER=resend
EMAIL_DRY_RUN=true
RESEND_API_KEY=re_...
EMAIL_FROM=noreply@fragmenttrails.com
CRON_SECRET=<generate-random-secret>
```

4. Deploy

### Cron Jobs

The `vercel.json` includes a cron configuration that runs `/api/cron` once daily at 13:00 UTC to:
- Fetch new trending topics
- Generate AI discussion prompts
- Send email notifications to subscribers

Vercel automatically manages the cron schedule. No additional setup needed.

> **Note**: Daily schedule is configured for Vercel Hobby plan compatibility. Vercel Pro plans allow more frequent runs (e.g., every 3 hours).

### Going Live with Email

**Important:** Email sending is in **dry-run mode** by default for safety.

To enable live email notifications:
1. Verify your sending domain with your email provider
2. Test with a small group first
3. Set `EMAIL_DRY_RUN=false` in Vercel environment variables
4. Redeploy

Each push to the connected branch triggers a new deployment with preview URLs.

### Post-deploy checks

- Confirm the site loads at your production URL.
- Verify `/sitemap.xml` and `/robots.txt` are reachable.
- Test the contact form against your production API (`NEXT_PUBLIC_API_BASE_URL`).
- Confirm sign-up links point to the correct app URL.

## Deploy elsewhere

⚠️ **Important:** This site now requires a **Node.js runtime** for API routes and cannot be deployed as a static site.

Compatible platforms:
- Vercel (recommended - includes Cron)
- Netlify Functions
- AWS Amplify
- Railway
- Render
- Any Node.js host supporting Next.js 15

### Manual Deployment

```bash
npm install
npm run build
npm run start
```

Set all environment variables in your hosting provider's dashboard. The app listens on port `3000` by default; configure `PORT` if needed.

### Cron Job Setup

For non-Vercel hosts, set up a cron job to call `/api/cron` every 3 hours:

```bash
# Example crontab entry
0 */3 * * * curl -H "Authorization: Bearer ${CRON_SECRET}" https://your-domain.com/api/cron
```

Or use a third-party cron service like [cron-job.org](https://cron-job.org/).
