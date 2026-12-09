import { Metadata } from "next";
import { notFound } from "next/navigation";
import TopicPageClient from "./TopicPageClient";

interface TopicPageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function fetchTopicData(slug: string) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/trending`, {
      next: { revalidate: 3600 },
    });
    
    if (!res.ok) return null;
    
    const data = await res.json();
    const topic = data.topics?.find((t: { slug: string }) => t.slug === slug);
    
    return topic || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = await fetchTopicData(slug);
  
  if (!topic) {
    return {
      title: "Topic Not Found",
    };
  }

  return {
    title: `${topic.title} — Discussion Topic`,
    description: topic.description || `Explore ${topic.title} with AI-generated discussion prompts.`,
  };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const topic = await fetchTopicData(slug);

  if (!topic) {
    notFound();
  }

  return <TopicPageClient topic={topic} />;
}
