import { Metadata } from "next";
import Link from "next/link";
import Card from "@/app/components/ui/Card";
import Section from "@/app/components/ui/Section";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Categories - Fragments",
  description: "Browse topics by category.",
};

const categories = [
  { name: "Science", slug: "science", icon: "🔬", count: 4 },
  { name: "Technology", slug: "technology", icon: "💻", count: 3 },
  { name: "Economics", slug: "economics", icon: "📊", count: 2 },
  { name: "Current Events", slug: "current-events", icon: "📰", count: 2 },
  { name: "Education", slug: "education", icon: "📚", count: 1 },
];

export default function CategoriesPage() {
  return (
    <>
      <Navbar />
      <div className="flex min-h-screen flex-col bg-stone-50">
        <main className="flex-1">
          <Section className="bg-white border-b border-slate-200 py-12 sm:py-16">
            <div className="frag-container">
              <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
                Categories
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl">
                Browse educational topics by category.
              </p>
            </div>
          </Section>

          <Section className="py-12 sm:py-16">
            <div className="frag-container">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {categories.map((cat) => (
                  <Link key={cat.slug} href={`/category/${cat.slug}/`}>
                    <Card className="p-6 hover:shadow-lg transition-all hover:-translate-y-1">
                      <div className="text-4xl mb-4">{cat.icon}</div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{cat.name}</h3>
                      <div className="text-sm text-slate-500">
                        {cat.count} {cat.count === 1 ? 'topic' : 'topics'}
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </Section>
        </main>
      </div>
      <Footer />
    </>
  );
}
