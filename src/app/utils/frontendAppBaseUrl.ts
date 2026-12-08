/**
 * Base URL of the main app that serves /auth/* (separate from this landing site when deployed).
 * Set NEXT_PUBLIC_FRONTEND_APP_BASE_URL in .env.local (no trailing slash), e.g. http://localhost:3000
 * Defaults to https://app.fragmenttrails.com when unset.
 */
export const frontendAppBaseUrl = (
  process.env.NEXT_PUBLIC_FRONTEND_APP_BASE_URL ?? "https://app.fragmenttrails.com"
).replace(/\/$/, "");
