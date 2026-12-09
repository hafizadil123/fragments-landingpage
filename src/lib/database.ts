import fs from "fs/promises";
import path from "path";
import { TrendingTopic } from "./trending";

const DATA_DIR = path.join(process.cwd(), "data");
const TOPICS_FILE = path.join(DATA_DIR, "topics.json");
const SUBSCRIBERS_FILE = path.join(DATA_DIR, "subscribers.json");

export type Subscriber = {
  id: string;
  email: string;
  name: string;
  topics: string[];
  confirmed: boolean;
  createdAt: string;
  confirmToken?: string;
};

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch {
    // Directory already exists
  }
}

export async function saveTopics(topics: TrendingTopic[]): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(TOPICS_FILE, JSON.stringify(topics, null, 2), "utf-8");
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
}

export async function loadTopics(): Promise<TrendingTopic[]> {
  try {
    const content = await fs.readFile(TOPICS_FILE, "utf-8");
    const topics: TrendingTopic[] = JSON.parse(content);
    if (topics.length > 0) {
      // Mark as real trending data (not seed) and ensure slugs
      return topics.map((t: TrendingTopic) => {
        const topicWithSlug = t as TrendingTopic & { slug?: string };
        return {
          ...t,
          slug: topicWithSlug.slug || slugify(t.title),
          isSeed: false,
        };
      });
    }
  } catch {
    // File doesn't exist or is empty
  }
  
  // Load seed data if no topics exist
  try {
    const seedPath = path.join(process.cwd(), "src", "data", "topics.json");
    const seedContent = await fs.readFile(seedPath, "utf-8");
    const seedTopics: TrendingTopic[] = JSON.parse(seedContent);
    console.log(`📚 Loaded ${seedTopics.length} seed topics (no trending data yet)`);
    // Mark as seed data and ensure slugs
    return seedTopics.map((t: TrendingTopic) => {
      const topicWithSlug = t as TrendingTopic & { slug?: string };
      return {
        ...t,
        slug: topicWithSlug.slug || slugify(t.title),
        isSeed: true,
      };
    });
  } catch (error) {
    console.warn("Failed to load seed topics:", error);
    return [];
  }
}

export async function saveSubscriber(subscriber: Subscriber): Promise<void> {
  await ensureDataDir();
  
  let subscribers: Subscriber[] = [];
  try {
    const content = await fs.readFile(SUBSCRIBERS_FILE, "utf-8");
    subscribers = JSON.parse(content);
  } catch {
    // File doesn't exist yet
  }

  const existing = subscribers.findIndex((s) => s.email === subscriber.email);
  if (existing >= 0) {
    subscribers[existing] = subscriber;
  } else {
    subscribers.push(subscriber);
  }

  await fs.writeFile(SUBSCRIBERS_FILE, JSON.stringify(subscribers, null, 2), "utf-8");
}

export async function loadSubscribers(): Promise<Subscriber[]> {
  try {
    const content = await fs.readFile(SUBSCRIBERS_FILE, "utf-8");
    return JSON.parse(content);
  } catch {
    return [];
  }
}

export async function getSubscriberByEmail(email: string): Promise<Subscriber | null> {
  const subscribers = await loadSubscribers();
  return subscribers.find((s) => s.email === email) || null;
}

export async function confirmSubscriber(email: string, token: string): Promise<boolean> {
  const subscribers = await loadSubscribers();
  const subscriber = subscribers.find((s) => s.email === email && s.confirmToken === token);
  
  if (!subscriber) {
    return false;
  }

  subscriber.confirmed = true;
  subscriber.confirmToken = undefined;
  
  await fs.writeFile(SUBSCRIBERS_FILE, JSON.stringify(subscribers, null, 2), "utf-8");
  return true;
}

export async function getMatchingSubscribers(topic: TrendingTopic): Promise<Subscriber[]> {
  const subscribers = await loadSubscribers();
  
  const categoryMap: Record<string, string> = {
    "Current Events": "current-events",
    "Science": "science",
    "Technology": "technology",
    "History": "history",
    "Economics": "economics",
    "Education": "education",
  };

  const topicId = categoryMap[topic.category] || "current-events";

  return subscribers.filter(
    (s) => s.confirmed && s.topics.includes(topicId)
  );
}
