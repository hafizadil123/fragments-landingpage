import { NextRequest, NextResponse } from "next/server";
import { fetchTrendingTopics } from "@/lib/trending";
import { saveTopics, loadTopics, getMatchingSubscribers } from "@/lib/database";
import { generateFragmentPost } from "@/lib/llm";
import { sendTopicEmail } from "@/lib/email";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const MAX_EMAILS_PER_RUN = 50;
const RATE_LIMIT_DELAY_MS = 100;

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    console.log("⏰ Cron job started: Fetching trending topics...");

    const existingTopics = await loadTopics();
    const existingIds = new Set(existingTopics.map((t) => t.title));

    const newTopics = await fetchTrendingTopics();
    const freshTopics = newTopics.filter((t) => !existingIds.has(t.title));

    console.log(`📊 Found ${freshTopics.length} new trending topics`);

    for (const topic of freshTopics) {
      try {
        const generated = await generateFragmentPost(topic);
        if (generated && generated !== topic.content) {
          topic.content = generated;
        }
        console.log(`✅ Generated unique prompt for: ${topic.title}`);
      } catch (error) {
        console.error(`Failed to generate content for: ${topic.title}`, error);
      }
    }

    const allTopics = [...freshTopics, ...existingTopics].slice(0, 20);
    await saveTopics(allTopics);

    let emailsSent = 0;
    let emailsFailed = 0;

    for (const topic of freshTopics) {
      const subscribers = await getMatchingSubscribers(topic);
      console.log(`📧 Found ${subscribers.length} subscribers for: ${topic.title}`);

      for (const subscriber of subscribers) {
        if (emailsSent >= MAX_EMAILS_PER_RUN) {
          console.log(`⚠️  Rate limit reached: ${MAX_EMAILS_PER_RUN} emails per run`);
          break;
        }

        try {
          const sent = await sendTopicEmail(subscriber, topic);
          if (sent) {
            emailsSent++;
            await new Promise((resolve) => setTimeout(resolve, RATE_LIMIT_DELAY_MS));
          } else {
            emailsFailed++;
          }
        } catch (error) {
          console.error(`Failed to send email to ${subscriber.email}:`, error);
          emailsFailed++;
        }
      }

      if (emailsSent >= MAX_EMAILS_PER_RUN) break;
    }

    const result = {
      success: true,
      newTopics: freshTopics.length,
      totalTopics: allTopics.length,
      emailsSent,
      emailsFailed,
      dryRun: process.env.EMAIL_DRY_RUN !== "false",
    };

    console.log("✅ Cron job completed:", result);

    return NextResponse.json(result);
  } catch (error) {
    console.error("❌ Cron job failed:", error);
    return NextResponse.json(
      { error: "Cron job failed", details: String(error) },
      { status: 500 }
    );
  }
}
