"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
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
  isSeed?: boolean;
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

const categoryColors: Record<string, { bg: string; text: string; glow: string }> = {
  "Current Events": { bg: "from-blue-500/20 to-blue-600/10", text: "text-blue-400", glow: "shadow-blue-500/20" },
  "Science": { bg: "from-green-500/20 to-green-600/10", text: "text-green-400", glow: "shadow-green-500/20" },
  "Technology": { bg: "from-purple-500/20 to-purple-600/10", text: "text-purple-400", glow: "shadow-purple-500/20" },
  "History": { bg: "from-amber-500/20 to-amber-600/10", text: "text-amber-400", glow: "shadow-amber-500/20" },
  "Economics": { bg: "from-teal-500/20 to-teal-600/10", text: "text-teal-400", glow: "shadow-teal-500/20" },
};

function AnimatedCounter({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    
    let startTime: number;
    const duration = 1000;
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * value));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [inView, value]);

  return <span ref={ref}>{count}</span>;
}

export default function EnhancedTrendingSection() {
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
    <section id="trending" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(13,148,136,0.1),transparent_50%)]" />
      
      <div className="relative frag-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div 
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 backdrop-blur-sm mb-8"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FontAwesomeIcon icon={faFire} className="h-5 w-5 text-orange-400" />
            <span className="text-sm font-bold uppercase tracking-wider text-orange-300">
              <AnimatedCounter value={filteredTopics.length} /> Live Trending Trails
            </span>
          </motion.div>
          
          <h2 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-white via-teal-100 to-blue-100">
            Join the conversation on what matters today
          </h2>
          
          <p className="mt-6 text-xl font-medium leading-relaxed text-slate-300">
            AI-generated discussion starters based on trending topics. Each trail is sourced, 
            evidence-seeking, and ready for rigorous classroom or expert debate.
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 flex flex-wrap justify-center gap-3"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-lg shadow-teal-500/50"
                  : "bg-white/5 text-slate-300 border border-slate-700 hover:border-teal-500/50 backdrop-blur-sm hover:bg-white/10"
              }`}
            >
              {cat === "all" ? "All Topics" : cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Topics grid */}
        {loading ? (
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-slate-700/50 p-8 animate-pulse"
              >
                <div className="h-6 bg-slate-700/50 rounded w-3/4 mb-4" />
                <div className="h-4 bg-slate-700/50 rounded w-full mb-2" />
                <div className="h-4 bg-slate-700/50 rounded w-5/6" />
              </div>
            ))}
          </div>
        ) : filteredTopics.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-16 text-center py-20"
          >
            <FontAwesomeIcon icon={faChartBar} className="h-16 w-16 text-slate-600 mb-6" />
            <p className="text-xl text-slate-400">No trending topics available yet.</p>
            <p className="text-sm text-slate-500 mt-2">Check back soon for new discussions!</p>
          </motion.div>
        ) : (
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTopics.map((topic, index) => {
              const colors = categoryColors[topic.category] || { bg: "from-slate-500/20 to-slate-600/10", text: "text-slate-400", glow: "shadow-slate-500/20" };
              
              return (
                <motion.article
                  key={topic.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border border-slate-700/50 p-8 transition-all duration-300 hover:border-teal-500/50 hover:shadow-2xl hover:shadow-teal-500/20"
                  style={{
                    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
                  }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = (y - centerY) / 20;
                    const rotateY = (centerX - x) / 20;
                    e.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
                  }}
                >
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 to-blue-500/0 group-hover:from-teal-500/10 group-hover:to-blue-500/10 transition-all duration-300" />
                  
                  {/* Category badge */}
                  <div className="relative flex items-center justify-between mb-4">
                    <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r ${colors.bg} border border-current/20 ${colors.text}`}>
                      <FontAwesomeIcon 
                        icon={categoryIcons[topic.category] || categoryIcons.default} 
                        className="h-3.5 w-3.5" 
                      />
                      {topic.category}
                    </span>
                    
                    {topic.trendingScore > 0 ? (
                      <div className="flex items-center gap-1.5 text-orange-400">
                        <FontAwesomeIcon icon={faFire} className="h-4 w-4" />
                        <span className="text-sm font-bold">{topic.trendingScore}</span>
                      </div>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/20 text-teal-400 border border-teal-500/30">
                        New
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="relative text-xl font-bold text-white mb-4 leading-tight group-hover:text-teal-300 transition-colors line-clamp-2">
                    {topic.title}
                  </h3>

                  {/* Content preview */}
                  <p className="relative text-sm font-medium leading-relaxed text-slate-400 mb-5 line-clamp-3">
                    {topic.content}
                  </p>

                  {/* Sources */}
                  <div className="relative flex items-center gap-2 mb-5 text-xs">
                    <FontAwesomeIcon 
                      icon={faBookOpen} 
                      className="h-3.5 w-3.5 text-teal-400 shrink-0" 
                    />
                    <span className="text-slate-500 font-medium">
                      {topic.isSeed ? 'Featured topic' : 'Source: Google Trends · US'}
                    </span>
                    {!topic.isSeed && topic.sources && topic.sources.length > 0 && topic.sources[0].startsWith('http') && (
                      <a 
                        href={topic.sources[0]} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-teal-400 hover:text-teal-300 transition-colors ml-1"
                      >
                        <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="relative flex items-center justify-between pt-5 border-t border-slate-700/50">
                    <span className="text-xs text-slate-500 font-medium">
                      {topic.isSeed ? 'This week' : new Date(topic.timestamp).toLocaleDateString()}
                    </span>
                    
                    <button className="inline-flex items-center gap-2 text-xs font-bold text-teal-400 hover:text-teal-300 transition-all group-hover:gap-3">
                      Join discussion
                      <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-lg font-medium text-slate-300 mb-6">
            Want these topics delivered to your inbox?
          </p>
          <a
            href="#subscribe"
            className="inline-flex items-center gap-3 px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-teal-500 to-blue-600 rounded-xl shadow-2xl shadow-teal-500/50 hover:shadow-teal-500/70 hover:scale-105 transition-all duration-300"
          >
            Subscribe to trending trails
            <FontAwesomeIcon icon={faArrowRight} className="h-5 w-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
