"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBookOpen,
  faFire,
  faGlobe,
  faFlask,
  faLaptopCode,
  faLandmark,
  faChartLine,
  faArrowRight,
  faChartBar,
} from "@fortawesome/free-solid-svg-icons";

type TrendingTopic = {
  id: string;
  title: string;
  category: string;
  content: string;
  sources: string[];
  trendingScore: number;
  timestamp: string;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const categoryIcons: Record<string, any> = {
  "Current Events": faGlobe,
  "Science": faFlask,
  "Technology": faLaptopCode,
  "History": faLandmark,
  "Economics": faChartLine,
  "default": faBookOpen,
};

const categoryColors: Record<string, string> = {
  "Current Events": "bg-stone-100 text-slate-700 border-slate-200",
  "Science": "bg-green-100 text-green-700 border-green-200",
  "Technology": "bg-purple-100 text-purple-700 border-purple-200",
  "History": "bg-amber-100 text-amber-700 border-amber-200",
  "Economics": "bg-teal-100 text-teal-700 border-teal-200",
};

export default function TrendingTrailsSection() {
  const [topics, setTopics] = useState<TrendingTopic[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    async function fetchTrending() {
      try {
        const response = await fetch("/api/trending");
        if (response.ok) {
          const data = await response.json();
          setTopics(data.topics || []);
        }
      } catch (error) {
        console.error("Failed to fetch trending topics:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchTrending();
  }, []);

  const categories = ["all", ...Array.from(new Set(topics.map((t) => t.category)))];
  const filteredTopics = selectedCategory === "all" 
    ? topics 
    : topics.filter((t) => t.category === selectedCategory);

  return (
    <section id="trending" className="relative py-20 lg:py-28 border-b border-slate-200/70">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/30 to-white" aria-hidden />
      
      <div className="relative frag-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-100 to-red-100 border border-orange-200 mb-6">
            <FontAwesomeIcon icon={faFire} className="h-4 w-4 text-orange-600 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-orange-700">
              Live Trending Trails
            </span>
          </div>
          
          <h2 className="text-3xl font-bold tracking-tight text-secondary sm:text-4xl lg:text-5xl">
            Join the conversation on what matters today
          </h2>
          
          <p className="mt-5 text-lg font-medium leading-relaxed text-textMuted">
            AI-generated discussion starters based on trending topics. Each trail is sourced, 
            evidence-seeking, and ready for rigorous classroom or expert debate.
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? "bg-secondary text-white shadow-lg shadow-teal-500/20"
                  : "bg-white text-secondary border border-slate-200 hover:border-secondary hover:shadow-md"
              }`}
            >
              {cat === "all" ? "All Topics" : cat}
            </button>
          ))}
        </motion.div>

        {/* Topics grid */}
        {loading ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="frag-card p-6 animate-pulse"
              >
                <div className="h-6 bg-slate-200 rounded w-3/4 mb-4" />
                <div className="h-4 bg-slate-200 rounded w-full mb-2" />
                <div className="h-4 bg-slate-200 rounded w-5/6" />
              </div>
            ))}
          </div>
        ) : filteredTopics.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-14 text-center py-16"
          >
            <FontAwesomeIcon icon={faChartBar} className="h-12 w-12 text-slate-300 mb-4" />
            <p className="text-lg text-textMuted">No trending topics available yet.</p>
            <p className="text-sm text-textMuted mt-2">Check back soon for new discussions!</p>
          </motion.div>
        ) : (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTopics.map((topic, index) => (
              <motion.article
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="frag-card-interactive p-6 group"
              >
                {/* Category badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                    categoryColors[topic.category] || "bg-slate-100 text-slate-700 border-slate-200"
                  }`}>
                    <FontAwesomeIcon 
                      icon={categoryIcons[topic.category] || categoryIcons.default} 
                      className="h-3 w-3" 
                    />
                    {topic.category}
                  </span>
                  
                  <div className="flex items-center gap-1 text-orange-600">
                    <FontAwesomeIcon icon={faFire} className="h-3.5 w-3.5" />
                    <span className="text-xs font-bold">{topic.trendingScore}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-secondary mb-3 leading-tight group-hover:text-highlight transition-colors">
                  {topic.title}
                </h3>

                {/* Content preview */}
                <p className="text-sm font-medium leading-relaxed text-textMuted mb-4 line-clamp-3">
                  {topic.content}
                </p>

                {/* Sources */}
                {topic.sources && topic.sources.length > 0 && (
                  <div className="flex items-start gap-2 mb-4 text-xs">
                    <FontAwesomeIcon 
                      icon={faBookOpen} 
                      className="h-3 w-3 text-secondary-medium mt-0.5 shrink-0" 
                    />
                    <span className="text-textMuted font-medium line-clamp-2">
                      {topic.sources[0]}
                    </span>
                  </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <span className="text-xs text-textMuted">
                    {new Date(topic.timestamp).toLocaleDateString()}
                  </span>
                  
                  <button className="inline-flex items-center gap-2 text-xs font-bold text-highlight hover:text-highlight-dark transition-colors group-hover:gap-3">
                    Join discussion
                    <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center"
        >
          <p className="text-base font-medium text-textMuted mb-4">
            Want these topics delivered to your inbox?
          </p>
          <a
            href="#subscribe"
            className="frag-btn-primary inline-flex items-center gap-2 px-8 py-4 text-base font-bold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Subscribe to trending trails
            <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
