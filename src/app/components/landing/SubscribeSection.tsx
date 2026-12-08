"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faCheckCircle,
  faExclamationCircle,
  faBell,
  faGlobe,
  faFlask,
  faLaptopCode,
  faLandmark,
  faChartLine,
  faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";

const TOPICS = [
  { id: "current-events", label: "Current Events", icon: faGlobe },
  { id: "science", label: "Science", icon: faFlask },
  { id: "technology", label: "Technology", icon: faLaptopCode },
  { id: "history", label: "History", icon: faLandmark },
  { id: "economics", label: "Economics", icon: faChartLine },
  { id: "education", label: "Education", icon: faGraduationCap },
];

export default function SubscribeSection() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleTopic = (topicId: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || name.trim().length === 0) {
      toast.error("Please enter your name");
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (selectedTopics.length === 0) {
      toast.error("Please select at least one topic of interest");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name,
          topics: selectedTopics,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        toast.success("Successfully subscribed! Check your email to confirm.");
      } else {
        toast.error(data.error || "Subscription failed. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="subscribe" className="bg-white py-20">
        <div className="frag-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-teal-100 border-2 border-teal-500 mb-6">
              <FontAwesomeIcon icon={faCheckCircle} className="h-10 w-10 text-teal-600" />
            </div>
            
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">
              You're all set!
            </h2>
            
            <p className="text-lg text-slate-600 mb-6">
              We've sent a confirmation email to <span className="font-semibold text-teal-600">{email}</span>.
              Click the link to activate your subscription.
            </p>
            
            <p className="text-sm text-slate-500">
              You'll receive notifications when new trending trails match your interests.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="subscribe" className="bg-white py-20">
      <div className="frag-container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-serif font-bold text-slate-900 sm:text-4xl">
            Get trending trails in your inbox
          </h2>
          
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Choose your interests and receive AI-generated discussion starters when trending topics 
            match what you care about. Unsubscribe anytime.
          </p>
        </div>

        {/* Form */}
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-stone-50 p-8 lg:p-10 shadow-sm">
            {/* Name and Email */}
            <div className="grid gap-6 sm:grid-cols-2 mb-8">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
                  Your name *
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
                  placeholder="Jane Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                  Email address *
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
                  placeholder="jane@example.com"
                />
              </div>
            </div>

            {/* Topics */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-slate-900 mb-4">
                Topics of interest * <span className="text-xs text-slate-500 font-normal">(select at least one)</span>
              </label>
              
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => toggleTopic(topic.id)}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                      selectedTopics.includes(topic.id)
                        ? "border-teal-500 bg-teal-50 shadow-md"
                        : "border-slate-200 bg-white hover:border-teal-300 hover:bg-slate-50"
                    }`}
                  >
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                        selectedTopics.includes(topic.id)
                          ? "bg-teal-600 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <FontAwesomeIcon icon={topic.icon} className="h-5 w-5" />
                    </div>
                    
                    <div className="flex-1">
                      <span
                        className={`font-semibold text-sm ${
                          selectedTopics.includes(topic.id) ? "text-teal-700" : "text-slate-900"
                        }`}
                      >
                        {topic.label}
                      </span>
                    </div>
                    
                    {selectedTopics.includes(topic.id) && (
                      <FontAwesomeIcon icon={faCheckCircle} className="h-5 w-5 text-teal-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Consent */}
            <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faExclamationCircle} className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />
                <div className="text-sm text-slate-700">
                  <p className="font-semibold mb-1 text-slate-900">Privacy & Consent</p>
                  <p className="leading-relaxed">
                    By subscribing, you agree to receive educational content via email. 
                    We'll send you a confirmation email first. All content is filtered for 
                    educational appropriateness. You can unsubscribe at any time using the 
                    link in every email.
                  </p>
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 text-base font-bold bg-teal-600 text-white rounded-xl shadow-lg hover:bg-teal-700 hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="inline-flex items-center gap-3">
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-white border-r-transparent"></span>
                  Subscribing...
                </span>
              ) : (
                <span className="inline-flex items-center justify-center gap-2">
                  <FontAwesomeIcon icon={faEnvelope} className="h-4 w-4" />
                  Subscribe to trending trails
                </span>
              )}
            </button>

            <p className="mt-4 text-center text-xs text-slate-500">
              No spam. Quality educational content only. Unsubscribe anytime.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
