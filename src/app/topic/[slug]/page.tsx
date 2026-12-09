import { Metadata } from "next";
import { loadTopics } from "@/lib/database";
import TopicPageClient from "./TopicPageClient";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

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
  const topics = await loadTopics();
  return topics.map((topic) => {
    const topicWithSlug = topic as typeof topic & { slug?: string };
    return {
      slug: topicWithSlug.slug || topic.id,
    };
  });
}

export async function generateMetadata({
  params,
}: TopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = await fetchTopicData(slug);

  if (!topic) {
    return {
      title: "Topic Not Found",
      description: "This trending topic could not be found.",
    };
  }

  const topicWithSlug = topic as typeof topic & { slug?: string; description?: string };
  const description =
    topicWithSlug.description ||
    topicWithSlug.content ||
    `Explore the trending topic: ${topicWithSlug.title}`;

  return {
    title: `${topicWithSlug.title} | Fragments`,
    description: description.slice(0, 160),
    openGraph: {
      title: topicWithSlug.title,
      description: description.slice(0, 160),
      type: "article",
    },
  };
}

export const dynamicParams = true;

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const topic = await fetchTopicData(slug);

  if (!topic) {
    return (
      <>
        <Navbar />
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
        <Footer />
      </>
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
  return (
    <>
      <Navbar />
      <TopicPageClient topic={topicWithSlug} relatedTopics={relatedTopics} />
      <Footer />
    </>
  );
}
