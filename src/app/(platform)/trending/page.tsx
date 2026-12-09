import type { Metadata } from "next";
import { loadTopics } from "@/lib/database";
import Link from "next/link";
import Card from "@/app/components/ui/Card";
import Section from "@/app/components/ui/Section";

export const metadata: Metadata = {
  title: "Trending Topics - Fragments",
  description: "Explore trending educational topics and discussions. High-quality conversations on current events in education, science, and technology.",
  alternates: { canonical: "/trending/" },
};

export default async function TrendingPage() {
  const topics = await loadTopics();
  const topTopics = topics.slice(0, 10);

  return (
    <>
      {/* Header */}
      <Section className="bg-white border-b border-slate-200 py-12 sm:py-16">
        <div className="frag-container">
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
            Trending Topics
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Explore high-quality discussions on current events in education, science, and technology.
            Each topic includes AI-generated discussion prompts to spark meaningful conversations.
          </p>
        </div>
      </Section>

      {/* Popular Right Now */}
      <Section className="py-12 sm:py-16">
        <div className="frag-container">
          <h2 className="text-2xl font-serif font-bold text-slate-900 mb-8">
            Popular Right Now
          </h2>
          <div className="space-y-3">
            {topTopics.map((topic, idx) => {
              const topicWithSlug = topic as typeof topic & { slug?: string; category?: string; description?: string };
              return (
                <Link
                  key={topic.id}
                  href={`/topic/${topicWithSlug.slug || topic.id}/`}
                  className="block"
                >
                  <Card className="p-5 hover:shadow-lg transition-all hover:-translate-y-0.5">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
                        <span className="text-lg font-bold text-teal-700">{idx + 1}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          {topicWithSlug.category && (
                            <span className="inline-block px-2 py-1 rounded bg-stone-100 text-slate-700 text-xs font-semibold">
                              {topicWithSlug.category}
                            </span>
                          )}
                          <span className="text-xs text-slate-500">Trending</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">
                          {topic.title}
                        </h3>
                        {topicWithSlug.description && (
                          <p className="text-sm text-slate-600 line-clamp-2">
                            {topicWithSlug.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </Section>

      {/* All Trending Topics Grid */}
      <Section className="bg-white py-12 sm:py-16">
        <div className="frag-container">
          <h2 className="text-2xl font-serif font-bold text-slate-900 mb-8">
            All Trending Topics
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => {
              const topicWithSlug = topic as typeof topic & { slug?: string; category?: string; description?: string };
              return (
                <Link
                  key={topic.id}
                  href={`/topic/${topicWithSlug.slug || topic.id}/`}
                  className="block"
                >
                  <Card className="p-6 h-full hover:shadow-lg transition-all hover:-translate-y-1">
                    {topicWithSlug.category && (
                      <span className="inline-block px-2 py-1 rounded bg-stone-100 text-slate-700 text-xs font-semibold mb-3">
                        {topicWithSlug.category}
                      </span>
                    )}
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {topic.title}
                    </h3>
                    {topicWithSlug.description && (
                      <p className="text-sm text-slate-600 line-clamp-3">
                        {topicWithSlug.description}
                      </p>
                    )}
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 py-12 sm:py-16">
        <div className="frag-container">
          <Card className="p-8 bg-gradient-to-br from-teal-50 to-stone-50 border-teal-200 text-center">
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3">
              Join the Conversation
            </h2>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Subscribe to get weekly digests of trending topics and new discussions delivered to your inbox.
            </p>
            <Link
              href="/#newsletter"
              className="inline-flex items-center rounded-lg bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 transition-colors"
            >
              Subscribe to Newsletter
            </Link>
          </Card>
        </div>
      </Section>
    </>
  );
}
