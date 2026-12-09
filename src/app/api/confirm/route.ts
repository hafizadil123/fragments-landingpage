import { NextRequest, NextResponse } from "next/server";
import { confirmSubscriber } from "@/lib/database";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");
    const token = searchParams.get("token");

    if (!email || !token) {
      return new NextResponse(
        `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Invalid Link</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 500px;
      margin: 100px auto;
      padding: 20px;
      text-align: center;
    }
    h1 { color: #ef4444; }
  </style>
</head>
<body>
  <h1>Invalid confirmation link</h1>
  <p>This link is invalid or has expired.</p>
</body>
</html>
        `,
        {
          status: 400,
          headers: { "Content-Type": "text/html" },
        }
      );
    }

    const confirmed = await confirmSubscriber(email, token);

    if (!confirmed) {
      return new NextResponse(
        `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Confirmation Failed</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 500px;
      margin: 100px auto;
      padding: 20px;
      text-align: center;
    }
    h1 { color: #ef4444; }
  </style>
</head>
<body>
  <h1>Confirmation failed</h1>
  <p>This link is invalid or has already been used.</p>
</body>
</html>
        `,
        {
          status: 400,
          headers: { "Content-Type": "text/html" },
        }
      );
    }

    return new NextResponse(
      `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Subscription Confirmed</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 500px;
      margin: 100px auto;
      padding: 20px;
      text-align: center;
    }
    h1 { color: #10b981; }
    a {
      display: inline-block;
      margin-top: 20px;
      padding: 12px 24px;
      background-color: #1e40af;
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <h1>✓ Subscription confirmed!</h1>
  <p>You'll now receive trending trail notifications based on your interests.</p>
  <a href="/">Return to FragmentTrails</a>
</body>
</html>
      `,
      {
        status: 200,
        headers: { "Content-Type": "text/html" },
      }
    );
  } catch (error) {
    console.error("Confirmation error:", error);
    return NextResponse.json(
      { error: "Failed to confirm subscription" },
      { status: 500 }
    );
  }
}
