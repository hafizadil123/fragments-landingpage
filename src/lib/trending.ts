import Parser from "rss-parser";

export type TrendingTopic = {
  id: string;
  title: string;
  category: string;
  content: string;
  sources: string[];
  trendingScore: number;
  timestamp: string;
  keywords?: string[];
};

type RSSItem = {
  title?: string;
  link?: string;
  pubDate?: string;
  "ht:approx_traffic"?: string;
  "ht:picture"?: string;
  "ht:picture_source"?: string;
  "ht:news_item"?: {
    "ht:news_item_title"?: string;
    "ht:news_item_snippet"?: string;
    "ht:news_item_url"?: string;
    "ht:news_item_source"?: string;
  }[];
};

const UNSAFE_KEYWORDS = [
  "death",
  "killed",
  "shooting",
  "murder",
  "attack",
  "terrorist",
  "suicide",
  "rape",
  "assault",
  "violence",
  "explicit",
  "porn",
  "sex",
  "drug",
  "abuse",
  "torture",
  "massacre",
  "bombing",
  "war crime",
];

const CATEGORY_MAP: Record<string, string> = {
  technology: "Technology",
  tech: "Technology",
  ai: "Technology",
  science: "Science",
  climate: "Science",
  space: "Science",
  politics: "Current Events",
  election: "Current Events",
  government: "Current Events",
  economy: "Economics",
  market: "Economics",
  business: "Economics",
  history: "History",
  education: "Education",
  school: "Education",
  university: "Education",
};

function isSafeContent(title: string): boolean {
  const lowerTitle = title.toLowerCase();
  return !UNSAFE_KEYWORDS.some((keyword) => lowerTitle.includes(keyword));
}

function categorizeByKeywords(title: string): string {
  const lowerTitle = title.toLowerCase();
  for (const [keyword, category] of Object.entries(CATEGORY_MAP)) {
    if (lowerTitle.includes(keyword)) {
      return category;
    }
  }
  return "Current Events";
}

export async function fetchGoogleTrends(geo: string = "US"): Promise<RSSItem[]> {
  const parser = new Parser({
    customFields: {
      item: [
        ["ht:approx_traffic", "approx_traffic"],
        ["ht:picture", "picture"],
        ["ht:picture_source", "picture_source"],
      ],
    },
  });

  try {
    const feed = await parser.parseURL(
      `https://trends.google.com/trending/rss?geo=${geo}`
    );
    return (feed.items || []).slice(0, 15);
  } catch (error) {
    console.error("Failed to fetch Google Trends:", error);
    return [];
  }
}

export function filterAndMapTrends(items: RSSItem[]): TrendingTopic[] {
  const topics: TrendingTopic[] = [];

  for (const item of items) {
    if (!item.title || !isSafeContent(item.title)) {
      continue;
    }

    const category = categorizeByKeywords(item.title);
    const traffic = item["ht:approx_traffic"] || "0";
    const score = parseInt(traffic.replace(/[^0-9]/g, "")) || 50;

    topics.push({
      id: `trend-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      title: item.title,
      category,
      content: `Explore the trending topic: "${item.title}". What perspectives and evidence can we bring to this discussion?`,
      sources: item.link ? [item.link] : [],
      trendingScore: Math.min(100, Math.floor(score / 1000)),
      timestamp: item.pubDate || new Date().toISOString(),
      keywords: item.title.toLowerCase().split(/\s+/).filter((w) => w.length > 3),
    });
  }

  return topics.sort((a, b) => b.trendingScore - a.trendingScore).slice(0, 12);
}

export async function fetchTrendingTopics(): Promise<TrendingTopic[]> {
  const items = await fetchGoogleTrends();
  return filterAndMapTrends(items);
}
