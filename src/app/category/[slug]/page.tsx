import { Metadata } from "next";
import { loadTopics } from "@/lib/database";
import Link from "next/link";
import Card from "@/app/components/ui/Card";
import Section from "@/app/components/ui/Section";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Category - Fragments",
};

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categoryName = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  
  const topics = await loadTopics();
  const categoryTopics = topics.filter(t => {
    const topicCat = (t as typeof t & { category?: string }).category;
    return topicCat?.toLowerCase().replace(/\s+/g, '-') === slug;
  });

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen flex-col bg-stone-50">
        <main className="flex-1">
          <Section className="bg-white border-b border-slate-200 py-12 sm:py-16">
            <div className="frag-container">
              <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
                {categoryName}
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl">
                Browse topics in {categoryName.toLowerCase()}.
              </p>
            </div>
          </Section>

          <Section className="py-12 sm:py-16">
            <div className="frag-container">
              {categoryTopics.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {categoryTopics.map((topic) => {
                    const t = topic as typeof topic & { slug?: string; description?: string };
                    return (
                      <Link key={topic.id} href={`/topic/${t.slug || topic.id}/`}>
                        <Card className="p-6 h-full hover:shadow-lg transition-all hover:-translate-y-1">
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
              ) : (
                <Card className="p-8 text-center">
                  <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3">
                    No Topics Yet
                  </h2>
                  <Link
                    href="/trending"
                    className="inline-flex items-center rounded-lg bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 transition-colors"
                  >
                    Explore All Topics
                  </Link>
                </Card>
              )}
            </div>
          </Section>
        </main>
      </div>
      <Footer />
    </>
  );
}
