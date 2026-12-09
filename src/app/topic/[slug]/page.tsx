import { Metadata } from "next";
import { loadTopics } from "@/lib/database";
import TopicPageClient from "./TopicPageClient";
import Link from "next/link";

interface TopicPageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function fetchTopicData(slug: string) {
  try {
    const topics = await loadTopics();
    const topic = topics.find((t) => {
      const topicWithSlug = t as typeof t & { slug?: string };
      return topicWithSlug.slug === slug;
    });
    return topic || null;
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  try {
    const topics = await loadTopics();
    return topics.slice(0, 12).map((t) => {
      const topicWithSlug = t as typeof t & { slug?: string };
      return {
        slug: topicWithSlug.slug || '',
      };
    }).filter(p => p.slug);
  } catch {
    return [];
  }
}

export const dynamicParams = true;

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = await fetchTopicData(slug);
  
  if (!topic) {
    return {
      title: "Topic Not Found | FragmentTrails",
      description: "This trending topic could not be found. Explore other trending topics.",
    };
  }

  return {
    title: `${topic.title} — Discussion Topic`,
    description: topic.content || `Explore ${topic.title} with AI-generated discussion prompts.`,
  };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const topic = await fetchTopicData(slug);

  if (!topic) {
    return (
      <div className="min-h-screen bg-stone-50 py-16">
        <div className="frag-container">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
              Topic Not Found
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              This trending topic could not be found. It may have been removed or the link is incorrect.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/"
                className="inline-flex items-center rounded-lg bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 transition-colors"
              >
                View All Topics
              </Link>
              <Link
                href="/trending"
                className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors"
              >
                Browse Trending
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Get related topics (excluding current)
  const allTopics = await loadTopics();
  const relatedTopics = allTopics
    .filter((t) => {
      const tWithSlug = t as typeof t & { slug?: string };
      return tWithSlug.slug !== slug;
    })
    .slice(0, 6)
    .map((t) => t as typeof t & { slug: string });

  const topicWithSlug = topic as typeof topic & { slug: string };
  return <TopicPageClient topic={topicWithSlug} relatedTopics={relatedTopics} />;
}
