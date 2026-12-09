import { NextResponse } from "next/server";
import { loadTopics } from "@/lib/database";
import { generateFragmentPost } from "@/lib/llm";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const OLD_TEMPLATE_PATTERN = /^(How should we approach the trending topic:|Explore the trending topic:)/;
const MIN_RELEVANT_TOPICS = 6;

function calculateEducationalScore(title: string): number {
  const lowerTitle = title.toLowerCase();
  
  const educationalKeywords = [
    "science", "research", "study", "technology", "ai", "climate",
    "policy", "economy", "health", "medical", "education", "discovery",
    "innovation", "breakthrough", "environment", "sustainability",
  ];
  
  const entertainmentKeywords = [
    "celebrity", "actor", "singer", "nfl", "nba", "mlb", "nhl",
    "movie", "album", "concert", "kardashian", "reality",
    "gossip", "dating", "playoff", "championship", "coach",
    "seahawks", "lambert", "bayless", "culkin", "fleury",
  ];
  
  let score = 0;
  educationalKeywords.forEach(kw => {
    if (lowerTitle.includes(kw)) score += 15;
  });
  entertainmentKeywords.forEach(kw => {
    if (lowerTitle.includes(kw)) score -= 25;
  });
  
  return score;
}

export async function GET() {
  try {
    let topics = await loadTopics();
    
    // Filter out entertainment/gossip topics
    const relevantTopics = topics.filter(t => calculateEducationalScore(t.title) >= 0);
    
    // If we have fewer than MIN_RELEVANT_TOPICS, use seed data
    if (relevantTopics.length < MIN_RELEVANT_TOPICS) {
      console.log(`Only ${relevantTopics.length} relevant topics, using seed data exclusively`);
      // Load topics will return seed data if file is empty/small
      topics = await loadTopics();
    } else {
      topics = relevantTopics;
    }
    
    // Regenerate any questions using old templates
    for (const topic of topics) {
      if (OLD_TEMPLATE_PATTERN.test(topic.content)) {
        try {
          const newContent = await generateFragmentPost(topic);
          topic.content = newContent;
          console.log(`✅ Regenerated question for: ${topic.title.substring(0, 50)}`);
        } catch (error) {
          console.error(`Failed to regenerate question for: ${topic.title}`, error);
        }
      }
    }
    
    return NextResponse.json({ topics: topics.slice(0, 12) });
  } catch (error) {
    console.error("Failed to load trending topics:", error);
    return NextResponse.json({ topics: [] });
  }
}
