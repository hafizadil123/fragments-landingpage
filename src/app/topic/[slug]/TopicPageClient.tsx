"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/app/components/ui/PageHeader";
import Card from "@/app/components/ui/Card";
import Section from "@/app/components/ui/Section";
import Button from "@/app/components/ui/Button";

interface Topic {
  slug: string;
  title: string;
  description?: string;
  questions?: string[];
  source?: string;
  pubDate?: string;
  isSeed?: boolean;
}

interface TopicPageClientProps {
  topic: Topic;
}

export default function TopicPageClient({ topic }: TopicPageClientProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  const discussionAngles = topic.questions && topic.questions.length > 0 
    ? topic.questions 
    : [
        "What are the key factors driving this development, and what evidence supports your analysis?",
        "How does this topic connect to other areas of study, and what interdisciplinary insights emerge?",
        "What are the potential implications or applications of this topic in real-world contexts?",
        "What historical context or precedents inform our understanding of this topic?",
        "How might different stakeholders view or be affected by this topic?",
      ];

  return (
    <>
      {/* Hero Section */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto">
          {/* Category Tag */}
          <div className="flex items-center gap-2 mb-6">
            {topic.isSeed ? (
              <span className="px-3 py-1 text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-200 rounded-full">
                Featured Topic
              </span>
            ) : (
              <span className="px-3 py-1 text-xs font-semibold text-slate-600 bg-slate-100 border border-slate-200 rounded-full">
                This Week
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-slate-900 leading-tight mb-6">
            {topic.title}
          </h1>

          {/* Description */}
          {topic.description && (
            <p className="text-xl leading-relaxed text-slate-600 mb-8">
              {topic.description}
            </p>
          )}

          {/* Summary */}
          <Card padding="lg" className="bg-stone-50">
            <h2 className="text-lg font-bold text-slate-900 mb-3">
              💡 Discussion Summary
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {topic.description || `${topic.title} is a trending educational topic that offers rich opportunities for classroom discussion. This topic connects multiple disciplines and encourages critical thinking through evidence-based analysis.`}
            </p>
          </Card>
        </div>
      </Section>

      {/* Discussion Prompts */}
      <Section background="stone" padding="md">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-slate-900 mb-6">
            Discussion Prompts & Angles
          </h2>
          
          <div className="space-y-4">
            {discussionAngles.slice(0, 5).map((question, idx) => (
              <Card key={idx} padding="md">
                <div className="flex gap-4">
                  <span className="text-teal-600 font-serif text-2xl font-bold shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-slate-900 font-medium leading-relaxed">
                      {question}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Sources */}
      {topic.source && !topic.isSeed && (
        <Section background="white" padding="md">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-6">
              Sources
            </h2>
            <Card padding="md">
              <div className="flex items-start gap-3">
                <span className="text-2xl">📰</span>
                <div>
                  <p className="font-semibold text-slate-900">{topic.source}</p>
                  {topic.pubDate && (
                    <p className="text-sm text-slate-500 mt-1">
                      Published: {new Date(topic.pubDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </Section>
      )}

      {/* Subscribe CTA */}
      <Section background="stone" padding="lg">
        <div className="max-w-2xl mx-auto text-center">
          {!subscribed ? (
            <>
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">
                Get notified of similar topics
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Subscribe to receive AI-generated discussion starters when new trending topics match your interests.
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@school.edu"
                  required
                  className="flex-1 px-4 py-3 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                />
                <Button type="submit" size="md">
                  Subscribe
                </Button>
              </form>
              <p className="text-sm text-slate-500 mt-4">
                Free, unsubscribe anytime.{" "}
                <Link href="/trending" className="text-teal-600 hover:underline">
                  Browse all topics →
                </Link>
              </p>
            </>
          ) : (
            <>
              <div className="text-5xl mb-4">✓</div>
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">
                You're subscribed!
              </h2>
              <p className="text-lg text-slate-600">
                Check your email to confirm your subscription.
              </p>
            </>
          )}
        </div>
      </Section>

      {/* Related Topics */}
      <Section background="white" padding="md">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-slate-900 mb-6">
            Explore more topics
          </h2>
          <div className="text-center">
            <Link href="/trending">
              <Button variant="outline" size="lg">
                Browse All Trending Topics
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
