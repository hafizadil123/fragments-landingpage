import type { Metadata } from "next";
import { loadTopics } from "@/lib/database";
import Link from "next/link";
import Card from "@/app/components/ui/Card";
import Section from "@/app/components/ui/Section";

export const metadata: Metadata = {
  title: "Explore - Fragments",
  description: "Browse educational topics by category. Discover discussions in science, technology, economics, and current events.",
  alternates: { canonical: "/explore/" },
};

const categories = [
  { name: "Science", slug: "science", icon: "🔬", description: "Climate, health, energy, and biodiversity" },
  { name: "Technology", slug: "technology", icon: "💻", description: "AI, quantum computing, automation, and cybersecurity" },
  { name: "Economics", slug: "economics", icon: "📊", description: "Labor markets, housing, and policy analysis" },
  { name: "Current Events", slug: "current-events", icon: "📰", description: "Social media, misinformation, and contemporary issues" },
  { name: "Education", slug: "education", icon: "📚", description: "Learning technology and educational equity" },
];

export default async function ExplorePage() {
  const topics = await loadTopics();
  const recentTopics = topics.slice(0, 6);

  // Group topics by category
  const topicsByCategory = topics.reduce((acc, topic) => {
    const t = topic as typeof topic & { category?: string };
    const cat = t.category || "Other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(topic);
    return acc;
  }, {} as Record<string, typeof topics>);

  return (
    <>
      {/* Header */}
      <Section className="bg-white border-b border-slate-200 py-12 sm:py-16">
        <div className="frag-container">
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
            Explore Topics
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Browse educational discussions by category. Find topics in science, technology, economics, and more.
          </p>
        </div>
      </Section>

      {/* Category Grid */}
      <Section className="py-12 sm:py-16">
        <div className="frag-container">
          <h2 className="text-2xl font-serif font-bold text-slate-900 mb-8">
            Browse by Category
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Card key={cat.slug} className="p-6 hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="text-4xl mb-4">{cat.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{cat.name}</h3>
                <p className="text-sm text-slate-600 mb-4">{cat.description}</p>
                <div className="text-sm text-slate-500">
                  {topicsByCategory[cat.name]?.length || 0} topics
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Featured Topics */}
      <Section className="bg-white py-12 sm:py-16">
        <div className="frag-container">
          <h2 className="text-2xl font-serif font-bold text-slate-900 mb-8">
            Featured Topics
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recentTopics.map((topic) => {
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
          <div className="text-center mt-8">
            <Link
              href="/trending"
              className="inline-flex items-center rounded-lg bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 transition-colors"
            >
              View All Topics
            </Link>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-slate-200 py-12 sm:py-16">
        <div className="frag-container">
          <Card className="p-8 bg-gradient-to-br from-teal-50 to-stone-50 border-teal-200 text-center">
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3">
              Start Exploring
            </h2>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Dive into educational discussions and join conversations on topics that matter.
            </p>
            <Link
              href="/trending"
              className="inline-flex items-center rounded-lg bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 transition-colors"
            >
              See Trending Topics
            </Link>
          </Card>
        </div>
      </Section>
    </>
  );
}
