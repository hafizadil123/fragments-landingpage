import { Metadata } from "next";
import Link from "next/link";
import Card from "@/app/components/ui/Card";
import Section from "@/app/components/ui/Section";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Search - Fragments",
  description: "Search for topics and discussions.",
};

export default function SearchPage() {
  return (
    <>
      <Navbar />
      <div className="flex min-h-screen flex-col bg-stone-50">
        <main className="flex-1">
          <Section className="bg-white border-b border-slate-200 py-12 sm:py-16">
            <div className="frag-container">
              <p className="text-sm font-semibold uppercase tracking-wider text-teal-600 mb-3">
                Search
              </p>
              <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
                Search discussions and articles
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl">
                Find educational topics, discussions, and blog posts across the platform.
              </p>
            </div>
          </Section>

          <Section className="py-12 sm:py-16">
            <div className="frag-container">
              <Card className="p-8 text-center">
                <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3">
                  Coming Soon
                </h2>
                <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
                  Search functionality is coming soon.
                </p>
                <Link
                  href="/trending"
                  className="inline-flex items-center rounded-lg bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 transition-colors"
                >
                  Explore Trending Topics
                </Link>
              </Card>
            </div>
          </Section>
        </main>
      </div>
      <Footer />
    </>
  );
}
