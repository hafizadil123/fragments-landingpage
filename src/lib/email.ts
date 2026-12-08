import { Subscriber } from "./database";
import { TrendingTopic } from "./trending";

export type EmailProvider = "resend" | "sendgrid" | "smtp" | "console";

type EmailConfig = {
  provider: EmailProvider;
  apiKey?: string;
  fromEmail: string;
  fromName: string;
  dryRun: boolean;
};

function getConfig(): EmailConfig {
  const dryRun = process.env.EMAIL_DRY_RUN !== "false";
  const provider = (process.env.EMAIL_PROVIDER || "console") as EmailProvider;

  return {
    provider: dryRun ? "console" : provider,
    apiKey: process.env.EMAIL_API_KEY || process.env.RESEND_API_KEY || process.env.SENDGRID_API_KEY,
    fromEmail: process.env.EMAIL_FROM || "noreply@fragmenttrails.com",
    fromName: process.env.EMAIL_FROM_NAME || "FragmentTrails",
    dryRun,
  };
}

async function sendViaResend(
  config: EmailConfig,
  to: string,
  subject: string,
  html: string
): Promise<boolean> {
  if (!config.apiKey) {
    console.error("Resend API key not configured");
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        from: `${config.fromName} <${config.fromEmail}>`,
        to: [to],
        subject,
        html,
      }),
    });

    return response.ok;
  } catch (error) {
    console.error("Resend send error:", error);
    return false;
  }
}

async function sendViaSendGrid(
  config: EmailConfig,
  to: string,
  subject: string,
  html: string
): Promise<boolean> {
  if (!config.apiKey) {
    console.error("SendGrid API key not configured");
    return false;
  }

  try {
    const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: to }] }],
        from: { email: config.fromEmail, name: config.fromName },
        subject,
        content: [{ type: "text/html", value: html }],
      }),
    });

    return response.ok;
  } catch (error) {
    console.error("SendGrid send error:", error);
    return false;
  }
}

function logToConsole(to: string, subject: string, html: string) {
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("📧 DRY RUN: Email would be sent");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log(`To: ${to}`);
  console.log(`Subject: ${subject}`);
  console.log("─────────────────────────────────────────────────────");
  console.log(html);
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
}

export async function sendEmail(
  to: string,
  subject: string,
  html: string
): Promise<boolean> {
  const config = getConfig();

  if (config.dryRun || config.provider === "console") {
    logToConsole(to, subject, html);
    return true;
  }

  switch (config.provider) {
    case "resend":
      return sendViaResend(config, to, subject, html);
    case "sendgrid":
      return sendViaSendGrid(config, to, subject, html);
    default:
      console.error(`Unsupported email provider: ${config.provider}`);
      return false;
  }
}

export function renderConfirmationEmail(
  subscriber: Subscriber,
  confirmUrl: string
): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Confirm Your Subscription</title>
</head>
<body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc;">
  <div style="background-color: white; border-radius: 12px; padding: 32px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
    <div style="text-align: center; margin-bottom: 32px;">
      <h1 style="color: #1e40af; font-size: 28px; margin: 0;">FragmentTrails</h1>
      <p style="color: #0d9488; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; margin-top: 8px;">Fragments</p>
    </div>
    
    <h2 style="color: #1e40af; font-size: 24px; margin-bottom: 16px;">Confirm your subscription</h2>
    
    <p style="margin-bottom: 16px;">Hi ${subscriber.name},</p>
    
    <p style="margin-bottom: 16px;">
      Thank you for subscribing to trending trails! Click the button below to confirm your email address and start receiving educational discussion starters.
    </p>
    
    <div style="text-align: center; margin: 32px 0;">
      <a href="${confirmUrl}" style="display: inline-block; background-color: #1e40af; color: white; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;">
        Confirm Subscription
      </a>
    </div>
    
    <p style="font-size: 14px; color: #64748b; margin-bottom: 16px;">
      Or copy and paste this link into your browser:<br>
      <a href="${confirmUrl}" style="color: #0d9488; word-break: break-all;">${confirmUrl}</a>
    </p>
    
    <p style="font-size: 14px; color: #64748b; margin-top: 32px;">
      You're subscribed to: <strong>${subscriber.topics.join(", ")}</strong>
    </p>
    
    <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 32px 0;">
    
    <p style="font-size: 12px; color: #94a3b8; text-align: center;">
      If you didn't request this subscription, you can safely ignore this email.
    </p>
  </div>
</body>
</html>
  `;
}

export function renderTopicEmail(
  subscriber: Subscriber,
  topic: TrendingTopic,
  discussionUrl: string,
  unsubscribeUrl: string
): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Trending Trail</title>
</head>
<body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc;">
  <div style="background-color: white; border-radius: 12px; padding: 32px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
    <div style="text-align: center; margin-bottom: 32px;">
      <h1 style="color: #1e40af; font-size: 28px; margin: 0;">FragmentTrails</h1>
      <p style="color: #0d9488; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; margin-top: 8px;">Fragments</p>
    </div>
    
    <div style="display: inline-block; background: linear-gradient(135deg, #fef3c7, #fecaca); padding: 8px 16px; border-radius: 999px; margin-bottom: 24px;">
      <span style="font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em; color: #ea580c;">
        🔥 Trending in ${topic.category}
      </span>
    </div>
    
    <h2 style="color: #1e40af; font-size: 22px; margin-bottom: 16px; line-height: 1.3;">
      ${topic.title}
    </h2>
    
    <p style="margin-bottom: 16px;">Hi ${subscriber.name},</p>
    
    <p style="margin-bottom: 20px; font-size: 16px; line-height: 1.7;">
      ${topic.content}
    </p>
    
    ${
      topic.sources && topic.sources.length > 0
        ? `
    <div style="background-color: #f1f5f9; padding: 16px; border-radius: 8px; margin-bottom: 24px;">
      <p style="font-size: 13px; color: #475569; margin: 0; font-weight: 600;">📚 Suggested source:</p>
      <p style="font-size: 13px; color: #64748b; margin: 8px 0 0 0;">
        <a href="${topic.sources[0]}" style="color: #0d9488; text-decoration: none;">${topic.sources[0]}</a>
      </p>
    </div>
    `
        : ""
    }
    
    <div style="text-align: center; margin: 32px 0;">
      <a href="${discussionUrl}" style="display: inline-block; background-color: #1e40af; color: white; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;">
        Join the Discussion
      </a>
    </div>
    
    <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 32px 0;">
    
    <p style="font-size: 12px; color: #94a3b8; text-align: center;">
      You're receiving this because you subscribed to ${topic.category} topics.<br>
      <a href="${unsubscribeUrl}" style="color: #64748b; text-decoration: underline;">Unsubscribe</a> or 
      <a href="${unsubscribeUrl.replace("unsubscribe", "preferences")}" style="color: #64748b; text-decoration: underline;">manage preferences</a>
    </p>
  </div>
</body>
</html>
  `;
}

export async function sendConfirmationEmail(subscriber: Subscriber): Promise<boolean> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const confirmUrl = `${baseUrl}/api/confirm?email=${encodeURIComponent(
    subscriber.email
  )}&token=${subscriber.confirmToken}`;

  const html = renderConfirmationEmail(subscriber, confirmUrl);
  return sendEmail(subscriber.email, "Confirm your FragmentTrails subscription", html);
}

export async function sendTopicEmail(
  subscriber: Subscriber,
  topic: TrendingTopic
): Promise<boolean> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const discussionUrl = `${process.env.NEXT_PUBLIC_FRONTEND_APP_URL || "https://app.fragmenttrails.com"}/discuss/trending/${topic.id}`;
  const unsubscribeUrl = `${baseUrl}/api/unsubscribe?email=${encodeURIComponent(subscriber.email)}`;

  const html = renderTopicEmail(subscriber, topic, discussionUrl, unsubscribeUrl);
  return sendEmail(
    subscriber.email,
    `New trending trail: ${topic.title}`,
    html
  );
}
