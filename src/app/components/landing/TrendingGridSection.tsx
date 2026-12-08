"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface TrendingTopic {
  slug: string;
  title: string;
  description?: string;
  questions?: string[];
  source?: string;
  pubDate?: string;
  isSeed?: boolean;
}

export default function TrendingGridSection() {
  const [topics, setTopics] = useState<TrendingTopic[]>([]);
  const [filteredTopics, setFilteredTopics] = useState<TrendingTopic[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetch("/api/trending")
      .then((res) => res.json())
      .then((data) => {
        const allTopics = data.topics || [];
        setTopics(allTopics);
        setFilteredTopics(allTopics);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });

    // Listen for hero search events
    const handleHeroSearch = (e: CustomEvent) => {
      const query = e.detail as string;
      setSearchQuery(query);
    };

    window.addEventListener('heroSearch', handleHeroSearch as EventListener);
    return () => {
      window.removeEventListener('heroSearch', handleHeroSearch as EventListener);
    };
  }, []);

  const filterTopics = (query: string) => {
    if (!query.trim()) {
      setFilteredTopics(topics);
      return;
    }
    const lowerQuery = query.toLowerCase();
    const filtered = topics.filter(
      (topic) =>
        topic.title.toLowerCase().includes(lowerQuery) ||
        topic.description?.toLowerCase().includes(lowerQuery) ||
        topic.questions?.some((q) => q.toLowerCase().includes(lowerQuery))
    );
    setFilteredTopics(filtered);
  };

  useEffect(() => {
    filterTopics(searchQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topics, searchQuery]);

  if (loading) {
    return (
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="frag-container">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-10">
            Trending now
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="bg-white p-6 border border-slate-200 rounded-lg animate-pulse"
              >
                <div className="h-6 bg-slate-200 rounded mb-3 w-3/4" />
                <div className="h-4 bg-slate-100 rounded mb-2" />
                <div className="h-4 bg-slate-100 rounded w-5/6" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="trending-section" className="bg-white py-16 sm:py-20">
      <div className="frag-container">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">
              Trending now
            </h2>
            {searchQuery && (
              <p className="text-sm text-slate-600 mt-2">
                Showing {filteredTopics.length} result{filteredTopics.length !== 1 ? 's' : ''} for "{searchQuery}"
              </p>
            )}
          </div>
          <Link
            href="/trending"
            className="text-sm font-semibold text-teal-600 hover:text-teal-700"
          >
            All trends →
          </Link>
        </div>

        {searchQuery && filteredTopics.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600">No topics found matching "{searchQuery}"</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setFilteredTopics(topics);
                sessionStorage.removeItem('heroSearchQuery');
              }}
              className="mt-4 text-sm font-semibold text-teal-600 hover:text-teal-700"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(searchQuery ? filteredTopics : filteredTopics.slice(0, 6)).map((topic) => (
            <article
              key={topic.slug}
              className="bg-stone-50 p-6 border border-slate-200 rounded-lg hover:border-teal-500 hover:shadow-md transition-all group"
            >
              <Link href={`/topic/${topic.slug}`}>
                <div className="flex items-start gap-2 mb-2">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-600 transition-colors leading-snug">
                    {topic.title}
                  </h3>
                  {topic.isSeed && (
                    <span className="shrink-0 px-2 py-0.5 text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-200 rounded">
                      Featured
                    </span>
                  )}
                </div>
                {topic.description && (
                  <p className="text-sm text-slate-600 mb-3 leading-relaxed line-clamp-2">
                    {topic.description}
                  </p>
                )}
                {topic.questions && topic.questions.length > 0 && (
                  <div className="text-xs text-slate-500">
                    <span className="font-semibold">Discussion:</span>{" "}
                    {topic.questions[0]}
                  </div>
                )}
                {topic.source && !topic.isSeed && (
                  <div className="text-xs text-slate-400 mt-2">
                    Source: {topic.source}
                  </div>
                )}
              </Link>
            </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
