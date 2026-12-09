import { Metadata } from "next";
import Link from "next/link";
import Card from "@/app/components/ui/Card";
import Section from "@/app/components/ui/Section";

export const metadata: Metadata = {
  title: "Communities - Fragments",
  description: "Join communities around educational topics.",
};

export default function CommunitiesPage() {
  return (
    <>
      <Section className="bg-white border-b border-slate-200 py-12 sm:py-16">
        <div className="frag-container">
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
            Communities
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Connect with others around shared educational interests.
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
              Communities are currently in development. Check back soon!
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
    </>
  );
}
