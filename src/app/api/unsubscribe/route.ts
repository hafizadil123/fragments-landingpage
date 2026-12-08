import { NextRequest, NextResponse } from "next/server";
import { loadSubscribers } from "@/lib/database";
import fs from "fs/promises";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");

    if (!email) {
      return new NextResponse("Missing email parameter", { status: 400 });
    }

    const subscribers = await loadSubscribers();
    const filtered = subscribers.filter((s) => s.email !== email);

    const SUBSCRIBERS_FILE = path.join(process.cwd(), "data", "subscribers.json");
    await fs.writeFile(SUBSCRIBERS_FILE, JSON.stringify(filtered, null, 2), "utf-8");

    return new NextResponse(
      `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Unsubscribed</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 500px;
      margin: 100px auto;
      padding: 20px;
      text-align: center;
    }
    h1 { color: #64748b; }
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
  <h1>You've been unsubscribed</h1>
  <p>You will no longer receive trending trail notifications.</p>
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
    console.error("Unsubscribe error:", error);
    return NextResponse.json(
      { error: "Failed to unsubscribe" },
      { status: 500 }
    );
  }
}
