import { Metadata } from "next";
import { loadTopics } from "@/lib/database";
import Link from "next/link";
import Card from "@/app/components/ui/Card";
import Section from "@/app/components/ui/Section";

export const metadata: Metadata = {
  title: "Discover - Fragments",
  description: "Discover new educational topics and conversations.",
};

export default async function DiscoverPage() {
  const topics = await loadTopics();
  
  return (
    <>
      <Section className="bg-white border-b border-slate-200 py-12 sm:py-16">
        <div className="frag-container">
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
            Discover
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Find new topics and discussions tailored to your interests.
          </p>
        </div>
      </Section>

      <Section className="py-12 sm:py-16">
        <div className="frag-container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => {
              const t = topic as typeof topic & { slug?: string; category?: string; description?: string };
              return (
                <Link key={topic.id} href={`/topic/${t.slug || topic.id}/`}>
                  <Card className="p-6 h-full hover:shadow-lg transition-all hover:-translate-y-1">
                    {t.category && (
                      <span className="inline-block px-2 py-1 rounded bg-stone-100 text-slate-700 text-xs font-semibold mb-3">
                        {t.category}
                      </span>
                    )}
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {topic.title}
                    </h3>
                    {t.description && (
                      <p className="text-sm text-slate-600 line-clamp-3">
                        {t.description}
                      </p>
                    )}
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </Section>
    </>
  );
}
