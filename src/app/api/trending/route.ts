import { NextResponse } from "next/server";
import { fetchTrendingTopics } from "@/lib/trending";
import { loadTopics, saveTopics } from "@/lib/database";
import { generateFragmentPost } from "@/lib/llm";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    let topics = await loadTopics();

    if (topics.length === 0 || shouldRefresh(topics)) {
      topics = await fetchTrendingTopics();

      for (const topic of topics) {
        try {
          const generated = await generateFragmentPost(topic);
          if (generated && generated !== topic.content) {
            topic.content = generated;
          }
        } catch (error) {
          console.error(`Failed to generate content for topic: ${topic.title}`, error);
        }
      }

      await saveTopics(topics);
    }

    return NextResponse.json({ topics });
  } catch (error) {
    console.error("Failed to fetch trending topics:", error);
    return NextResponse.json(
      { error: "Failed to fetch trending topics" },
      { status: 500 }
    );
  }
}

function shouldRefresh(topics: Array<{ timestamp: string }>): boolean {
  if (topics.length === 0) return true;

  const latestTimestamp = new Date(topics[0].timestamp).getTime();
  const now = Date.now();
  const hoursSinceUpdate = (now - latestTimestamp) / (1000 * 60 * 60);

  return hoursSinceUpdate > 2;
}
