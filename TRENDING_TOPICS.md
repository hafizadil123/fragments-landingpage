# Trending Topics & Email Subscription System

This document explains the trending topics feature and email subscription system added to the Fragments landing page.

## Overview

The system automatically:
1. Fetches trending topics from Google Trends
2. Generates educational discussion prompts using an LLM
3. Displays topics on the landing page with category filtering
4. Emails subscribers when topics match their interests
5. Updates automatically via Vercel Cron (every 3 hours)

## Architecture

### Data Flow

```
Google Trends RSS → Safety Filter → LLM Generation → Storage → Display
                                                     ↓
                                           Match Subscribers → Email
```

### Components

#### Frontend
- **`Hero3D.tsx`**: 3D interactive hero section with React Three Fiber
- **`TrendingTrailsSection.tsx`**: Displays trending topics with filtering
- **`SubscribeSection.tsx`**: Email subscription form with topic selection

#### Backend
- **`/api/trending`**: Returns cached trending topics (refreshes if >2 hours old)
- **`/api/subscribe`**: Creates new subscription with confirmation token
- **`/api/confirm`**: Validates email confirmation
- **`/api/unsubscribe`**: Removes subscriber
- **`/api/cron`**: Scheduled job for fetching trends and sending emails

#### Libraries
- **`src/lib/trending.ts`**: Google Trends fetching and filtering
- **`src/lib/llm.ts`**: LLM integration (OpenAI, Anthropic, Google)
- **`src/lib/email.ts`**: Email sending with provider abstraction
- **`src/lib/database.ts`**: JSON file-based data storage

### Data Storage

Simple JSON file storage in `/data/`:
- **`topics.json`**: Cached trending topics
- **`subscribers.json`**: Email subscribers with preferences

> **Note**: For production at scale, migrate to a proper database (PostgreSQL, MongoDB, etc.).

## Environment Variables

### Required

```bash
# Site URL (required for confirmation links)
NEXT_PUBLIC_SITE_URL=https://fragmenttrails.com

# LLM Provider (choose one: openai, anthropic, google)
LLM_PROVIDER=openai

# LLM API Key (based on provider)
OPENAI_API_KEY=sk-...
# ANTHROPIC_API_KEY=sk-ant-...
# GOOGLE_AI_API_KEY=...

# Email Provider (choose one: resend, sendgrid, smtp, console)
EMAIL_PROVIDER=console

# Email Settings
EMAIL_DRY_RUN=true  # IMPORTANT: Set to "false" for live sending
EMAIL_FROM=noreply@fragmenttrails.com
EMAIL_FROM_NAME=FragmentTrails

# Email API Key (based on provider)
RESEND_API_KEY=re_...
# SENDGRID_API_KEY=SG...

# Cron Job Security
CRON_SECRET=your-random-secret-here
```

### Optional

```bash
# LLM Model Override
LLM_MODEL=gpt-4o-mini  # Default varies by provider

# Email Rate Limiting (defaults shown)
# MAX_EMAILS_PER_RUN=50
# RATE_LIMIT_DELAY_MS=100
```

## Configuration

### LLM Providers

#### OpenAI (Default)
```bash
LLM_PROVIDER=openai
OPENAI_API_KEY=sk-...
LLM_MODEL=gpt-4o-mini  # or gpt-4, gpt-3.5-turbo
```

#### Anthropic
```bash
LLM_PROVIDER=anthropic
ANTHROPIC_API_KEY=sk-ant-...
LLM_MODEL=claude-3-5-sonnet-20241022  # or claude-3-opus-20240229
```

#### Google AI
```bash
LLM_PROVIDER=google
GOOGLE_AI_API_KEY=...
LLM_MODEL=gemini-1.5-flash  # or gemini-1.5-pro
```

### Email Providers

#### Resend (Recommended)
```bash
EMAIL_PROVIDER=resend
RESEND_API_KEY=re_...
```

#### SendGrid
```bash
EMAIL_PROVIDER=sendgrid
SENDGRID_API_KEY=SG...
```

#### Console (Development/Dry-run)
```bash
EMAIL_PROVIDER=console
# Logs emails to console instead of sending
```

## Safety Features

### 1. Content Safety Filtering

Before LLM generation, topics are filtered for:
- Violence, death, tragedy keywords
- Adult content
- Inappropriate subjects for K-12 audiences

Unsafe topics are skipped entirely.

### 2. Dry-Run Mode

**Default**: `EMAIL_DRY_RUN=true`

When enabled:
- Emails are logged to console (not sent)
- Full HTML is displayed in logs
- Perfect for testing and development

To enable live sending:
```bash
EMAIL_DRY_RUN=false
```

### 3. Double Opt-In

Users must:
1. Submit subscription form
2. Click confirmation link in email
3. Only then receive topic notifications

### 4. Rate Limiting

Cron job limits:
- **Max 50 emails per run** (configurable)
- **100ms delay between sends** (configurable)
- Prevents API rate limit issues
- Gradual rollout of notifications

### 5. Unsubscribe

Every email includes:
- One-click unsubscribe link
- Preference management link (future)
- Clear opt-out instructions

## Cron Job

### Schedule

Runs **once daily at 13:00 UTC** via Vercel Cron (configured in `vercel.json`):

```json
"crons": [
  {
    "path": "/api/cron",
    "schedule": "0 13 * * *"
  }
]
```

> **Note**: Daily schedule is required for Vercel Hobby plan. Vercel Pro plans allow more frequent runs (e.g., every 3 hours with `0 */3 * * *`).

### What It Does

1. Fetches latest Google Trends
2. Filters for new topics (not already in cache)
3. Generates LLM discussion prompts
4. Saves to `data/topics.json`
5. Finds subscribers matching each topic's category
6. Sends email notifications (respects rate limits)

### Authentication

Secured with `CRON_SECRET`:

```bash
curl -H "Authorization: Bearer YOUR_CRON_SECRET" \
  https://your-site.com/api/cron
```

Vercel Cron jobs automatically include the secret.

### Manual Trigger

For testing:

```bash
curl -H "Authorization: Bearer ${CRON_SECRET}" \
  http://localhost:3000/api/cron
```

## Email Templates

### Confirmation Email

Sent when user subscribes:
- Welcome message
- Confirmation button (must click to activate)
- List of subscribed topics
- Clean, branded HTML design

### Topic Notification Email

Sent when trending topic matches interests:
- Topic title and category
- LLM-generated discussion prompt
- Source link (if available)
- "Join Discussion" CTA
- Unsubscribe link

## Testing

### 1. Test Trending API

```bash
curl http://localhost:3000/api/trending
```

Expected response:
```json
{
  "topics": [
    {
      "id": "trend-...",
      "title": "Example Topic",
      "category": "Science",
      "content": "LLM-generated discussion prompt...",
      "sources": ["https://..."],
      "trendingScore": 85,
      "timestamp": "2026-12-08T..."
    }
  ]
}
```

### 2. Test Subscription

```bash
curl -X POST http://localhost:3000/api/subscribe \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "name": "Test User",
    "topics": ["science", "technology"]
  }'
```

Check console logs for confirmation email HTML.

### 3. Test Confirmation

After subscribing, copy the confirmation URL from logs and visit it in browser.

### 4. Test Cron Job

```bash
curl -H "Authorization: Bearer your-secret" \
  http://localhost:3000/api/cron
```

Watch console for:
- Topics fetched
- LLM generation progress
- Subscriber matching
- Email sending (dry-run logs)

## Production Checklist

Before going live:

- [ ] Add all required environment variables to Vercel
- [ ] Set `EMAIL_DRY_RUN=false`
- [ ] Configure valid email provider API key
- [ ] Test confirmation email delivery
- [ ] Test unsubscribe flow
- [ ] Verify cron job runs successfully on Vercel
- [ ] Monitor initial cron runs for errors
- [ ] Check data/ directory permissions
- [ ] Set up monitoring/alerting for failed emails
- [ ] Review and adjust rate limits if needed

## Scaling Considerations

### Current Limitations

1. **JSON file storage**: Not suitable for >1000 subscribers
2. **No concurrency**: Race conditions possible with simultaneous writes
3. **No queue system**: Email sending blocks cron execution
4. **No retry logic**: Failed emails are lost

### Recommended Upgrades

**For 1,000+ subscribers:**
- Migrate to PostgreSQL or MongoDB
- Add connection pooling
- Implement proper error handling

**For 10,000+ subscribers:**
- Use a job queue (BullMQ, Inngest)
- Separate cron trigger from email sending
- Add retry logic with exponential backoff
- Use dedicated email service with templates
- Add real-time monitoring

**For 100,000+ subscribers:**
- Microservices architecture
- Distributed queue system
- Email service with batching
- CDN for static assets
- Database read replicas

## Troubleshooting

### No topics appearing

1. Check `/api/trending` returns data
2. Verify Google Trends RSS is accessible
3. Check safety filter isn't too aggressive
4. Look for errors in server logs

### LLM generation failing

1. Verify API key is correct
2. Check LLM provider is set correctly
3. Test with console.log in `generateFragmentPost`
4. Ensure model name is valid

### Emails not sending (dry-run mode)

This is expected! Set `EMAIL_DRY_RUN=false` to send real emails.

### Emails not sending (live mode)

1. Check email provider API key
2. Verify EMAIL_FROM domain is verified with provider
3. Look for rate limit errors
4. Check provider dashboard for bounces/blocks

### Cron job not running

1. Verify `vercel.json` is deployed
2. Check Vercel dashboard > Settings > Cron Jobs
3. Ensure CRON_SECRET is set in environment variables
4. Look for execution logs in Vercel Functions

## API Reference

### GET `/api/trending`

Returns cached trending topics.

**Response:**
```json
{
  "topics": TrendingTopic[]
}
```

**Caching:** Refreshes if cache is >2 hours old.

### POST `/api/subscribe`

Creates new subscription.

**Request:**
```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "topics": ["science", "technology"]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Confirmation email sent. Please check your inbox."
}
```

### GET `/api/confirm`

Confirms email subscription.

**Query params:**
- `email`: User email
- `token`: Confirmation token

**Response:** HTML success/error page

### GET `/api/unsubscribe`

Removes subscriber.

**Query params:**
- `email`: User email to unsubscribe

**Response:** HTML confirmation page

### GET `/api/cron`

Scheduled job (called by Vercel Cron).

**Headers:**
- `Authorization: Bearer {CRON_SECRET}`

**Response:**
```json
{
  "success": true,
  "newTopics": 5,
  "totalTopics": 15,
  "emailsSent": 42,
  "emailsFailed": 0,
  "dryRun": false
}
```

## Support

For issues or questions:
1. Check this documentation
2. Review environment variables
3. Enable detailed logging
4. Check Vercel function logs
5. Verify external APIs (Google Trends, LLM, Email) are accessible
