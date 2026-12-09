"use client";

import { useState } from "react";
import Link from "next/link";
import Card from "@/app/components/ui/Card";
import Section from "@/app/components/ui/Section";
import Button from "@/app/components/ui/Button";

interface Topic {
  slug: string;
  title: string;
  description?: string;
  content?: string;
  questions?: string[];
  source?: string;
  pubDate?: string;
  category?: string;
  sources?: string[];
  isSeed?: boolean;
}

interface TopicPageClientProps {
  topic: Topic;
  relatedTopics?: Topic[];
}

export default function TopicPageClient({ topic, relatedTopics = [] }: TopicPageClientProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) {
      return new Date().toLocaleDateString("en-US", { 
        month: "short", 
        day: "numeric",
        year: "numeric" 
      });
    }
    try {
      return new Date(dateString).toLocaleDateString("en-US", { 
        month: "short", 
        day: "numeric",
        year: "numeric" 
      });
    } catch {
      return new Date().toLocaleDateString("en-US", { 
        month: "short", 
        day: "numeric",
        year: "numeric" 
      });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Breadcrumbs */}
      <div className="border-b border-slate-200 bg-white py-3">
        <div className="frag-container">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-slate-600 hover:text-slate-900">
              Home
            </Link>
            <span className="text-slate-400">/</span>
            <Link href="/trending" className="text-slate-600 hover:text-slate-900">
              Trending
            </Link>
            <span className="text-slate-400">/</span>
            <span className="text-slate-900 font-medium">{topic.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <Section className="bg-white border-b border-slate-200 py-12 sm:py-16">
        <div className="frag-container">
          <div className="max-w-3xl">
            {topic.category && (
              <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold uppercase tracking-wide mb-4">
                {topic.category}
              </span>
            )}
            
            <div className="flex items-center gap-3 text-sm text-slate-600 mb-4">
              <span className="font-semibold text-teal-600">Trending</span>
              <span>·</span>
              <span>Updated {formatDate(topic.pubDate)}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900 mb-4">
              {topic.title}
            </h1>
            
            {topic.description && (
              <p className="text-xl text-slate-600 leading-relaxed">
                {topic.description}
              </p>
            )}
          </div>
        </div>
      </Section>

      {/* Content */}
      <Section className="py-12 sm:py-16">
        <div className="frag-container">
          <div className="max-w-3xl">
            {topic.content && (
              <Card className="p-6 sm:p-8 mb-8">
                <p className="text-lg leading-relaxed text-slate-700">
                  {topic.content}
                </p>
              </Card>
            )}

            {/* Discussion Questions */}
            {topic.questions && topic.questions.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-serif font-bold text-slate-900 mb-6">
                  Discussion Prompts
                </h2>
                <div className="space-y-4">
                  {topic.questions.map((question, idx) => (
                    <Card key={idx} className="p-5 hover:shadow-md transition-shadow">
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center">
                          <span className="text-sm font-bold text-teal-700">{idx + 1}</span>
                        </div>
                        <p className="text-base text-slate-700 leading-relaxed flex-1">
                          {question}
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Sources */}
            {topic.sources && topic.sources.length > 0 && (
              <Card className="p-6 mb-12">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Sources</h3>
                <ul className="space-y-2">
                  {topic.sources.map((source, idx) => (
                    <li key={idx}>
                      <a 
                        href={source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-600 hover:text-teal-700 underline text-sm"
                      >
                        {source}
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {/* Newsletter */}
            {!subscribed ? (
              <Card className="p-6 sm:p-8 bg-gradient-to-br from-teal-50 to-stone-50 border-teal-200">
                <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">
                  Stay Updated on Trending Topics
                </h3>
                <p className="text-slate-600 mb-4">
                  Get weekly digests of trending discussions and new topics.
                </p>
                <form onSubmit={handleSubscribe} className="flex gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    required
                  />
                  <Button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white">
                    Subscribe
                  </Button>
                </form>
              </Card>
            ) : (
              <Card className="p-6 bg-teal-50 border-teal-200">
                <p className="text-teal-900 font-semibold">
                  ✓ Thanks for subscribing! Check your email to confirm.
                </p>
              </Card>
            )}
          </div>
        </div>
      </Section>

      {/* Related Topics */}
      {relatedTopics.length > 0 && (
        <Section className="bg-white border-t border-slate-200 py-12 sm:py-16">
          <div className="frag-container">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8">
              Related Topics
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedTopics.slice(0, 6).map((related) => (
                <Link key={related.slug} href={`/topic/${related.slug}/`}>
                  <Card className="p-6 h-full hover:shadow-lg transition-all hover:-translate-y-1">
                    {related.category && (
                      <span className="inline-block px-2 py-1 rounded bg-stone-100 text-slate-700 text-xs font-semibold mb-3">
                        {related.category}
                      </span>
                    )}
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {related.title}
                    </h3>
                    {related.description && (
                      <p className="text-sm text-slate-600 line-clamp-2">
                        {related.description}
                      </p>
                    )}
                  </Card>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/trending">
                <Button className="bg-teal-600 hover:bg-teal-700 text-white">
                  View All Trending Topics
                </Button>
              </Link>
            </div>
          </div>
        </Section>
      )}
    </div>
  );
}
