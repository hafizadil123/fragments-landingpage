import { Metadata } from "next";
import { loadTopics } from "@/lib/database";
import Link from "next/link";
import Card from "@/app/components/ui/Card";
import Section from "@/app/components/ui/Section";

export const metadata: Metadata = {
  title: "Discussions - Fragments",
  description: "Browse educational discussions and conversations.",
};

export default async function DiscussionsPage() {
  const topics = await loadTopics();
  
  return (
    <>
      <Section className="bg-white border-b border-slate-200 py-12 sm:py-16">
        <div className="frag-container">
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
            Discussions
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Join conversations on trending educational topics.
          </p>
        </div>
      </Section>

      <Section className="py-12 sm:py-16">
        <div className="frag-container">
          <div className="space-y-4">
            {topics.map((topic) => {
              const t = topic as typeof topic & { slug?: string; category?: string; description?: string };
              return (
                <Link key={topic.id} href={`/topic/${t.slug || topic.id}/`}>
                  <Card className="p-6 hover:shadow-lg transition-all hover:-translate-y-0.5">
                    <div className="flex items-start gap-4">
                      {t.category && (
                        <span className="inline-block px-2 py-1 rounded bg-stone-100 text-slate-700 text-xs font-semibold">
                          {t.category}
                        </span>
                      )}
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-slate-900 mb-1">
                          {topic.title}
                        </h3>
                        {t.description && (
                          <p className="text-sm text-slate-600 line-clamp-2">
                            {t.description}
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
    </>
  );
}
