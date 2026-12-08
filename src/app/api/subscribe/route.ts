import { NextRequest, NextResponse } from "next/server";
import { saveSubscriber, getSubscriberByEmail } from "@/lib/database";
import { sendConfirmationEmail } from "@/lib/email";
import crypto from "crypto";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, name, topics } = body;

    if (!email || !name || !topics || topics.length === 0) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    const existing = await getSubscriberByEmail(email);
    if (existing && existing.confirmed) {
      return NextResponse.json(
        { error: "This email is already subscribed" },
        { status: 400 }
      );
    }

    const subscriber = {
      id: crypto.randomUUID(),
      email: email.toLowerCase().trim(),
      name: name.trim(),
      topics: topics,
      confirmed: false,
      createdAt: new Date().toISOString(),
      confirmToken: crypto.randomBytes(32).toString("hex"),
    };

    await saveSubscriber(subscriber);

    const emailSent = await sendConfirmationEmail(subscriber);

    if (!emailSent && process.env.EMAIL_DRY_RUN !== "false") {
      console.log("Confirmation email logged to console (dry run mode)");
    }

    return NextResponse.json({
      success: true,
      message: "Confirmation email sent. Please check your inbox.",
    });
  } catch (error) {
    console.error("Subscription error:", error);
    return NextResponse.json(
      { error: "Failed to process subscription" },
      { status: 500 }
    );
  }
}
