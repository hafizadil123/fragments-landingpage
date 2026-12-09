import { Metadata } from "next";
import Link from "next/link";
import Card from "@/app/components/ui/Card";
import Section from "@/app/components/ui/Section";

export const metadata: Metadata = {
  title: "Questions - Fragments",
  description: "Browse questions and get answers from the community.",
};

export default function QuestionsPage() {
  return (
    <>
      <Section className="bg-white border-b border-slate-200 py-12 sm:py-16">
        <div className="frag-container">
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
            Questions
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Ask questions and learn from the community.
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
              The questions feature is currently in development. Check back soon!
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
