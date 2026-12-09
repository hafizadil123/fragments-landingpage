import type { Metadata } from "next";
import DiscussionCard from "@/app/components/discuss/DiscussionCard";
import FeedTabs from "@/app/components/discuss/FeedTabs";
import { getTrendingDiscussions } from "@/lib/discussions/data";
import Link from "next/link";
import { frontendAppBaseUrl } from "@/app/utils/frontendAppBaseUrl";
import PageHeader from "@/app/components/ui/PageHeader";
import Card from "@/app/components/ui/Card";

export const metadata: Metadata = {
  title: "Trending - FragmentTrails",
  description: "Trending discussions and questions on scholarship evaluation, interview assessment, and educational technology. High-signal conversations ranked by helpfulness.",
  alternates: { canonical: "/trending/" },
};

export default function TrendingPage() {
  const feed = getTrendingDiscussions(12);

  return (
    <div>
      <header className="mb-6 sm:mb-8">
        <PageHeader
          title="Trending"
          description="High-signal conversations ranked by helpfulness—not noise. Discover the most valuable discussions on scholarship evaluation, interview assessment, and educational technology that the community finds most useful."
        />
      </header>

      <Card padding="md" className="mb-8 bg-amber-50 border-amber-200">
        <h2 className="text-lg font-bold text-slate-900 mb-3">How Trending Works</h2>
        <p className="text-sm text-slate-600 mb-3">
          Unlike social media platforms that prioritize engagement metrics like likes and shares, FragmentTrails ranks trending content based on helpfulness and quality. Discussions rise to the top when community members find them valuable for their work in scholarship evaluation and educational assessment.
        </p>
        <p className="text-sm text-slate-600 mb-3">
          For scholarship committees, trending discussions highlight the most pressing challenges and innovative solutions in the field. See what other committees are discussing about evaluation criteria, interview techniques, and assessment tools to inform your own processes.
        </p>
        <p className="text-sm text-slate-600">
          Educators can discover trending topics in classroom discourse, assessment strategies, and educational technology. Find out what teaching methods and engagement techniques are proving most effective in similar educational contexts.
        </p>
      </Card>

      <div className="mb-8">
        <h2 className="text-lg font-bold text-slate-900 mb-3">Quality Over Engagement</h2>
        <ul className="space-y-2 text-sm text-slate-600">
          <li className="flex items-start gap-2">
            <span className="text-teal-600 font-bold">•</span>
            <span><strong>Helpfulness Ranking:</strong> Content rises based on how useful it is to the community, not how many clicks it gets.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-teal-600 font-bold">•</span>
            <span><strong>Expert Validation:</strong> Contributions from scholarship committees and educators carry more weight in trending calculations.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-teal-600 font-bold">•</span>
            <span><strong>Relevance Scoring:</strong> Discussions are ranked based on their relevance to scholarship evaluation and educational assessment.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-teal-600 font-bold">•</span>
            <span><strong>Time-Weighted:</strong> Recent valuable content gets priority, ensuring trending discussions remain current and actionable.</span>
          </li>
        </ul>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-bold text-slate-900 mb-3">Trending Now</h2>
        <p className="text-sm text-slate-600 mb-4">
          Explore these high-value discussions that the community has found most helpful. Each trending thread represents a topic that scholarship committees and educators are actively engaging with and finding valuable for their work.
        </p>
      </div>

      <FeedTabs active="/trending/" />

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {feed.map((item) => (
          <DiscussionCard key={item.slug} item={item} emphasize />
        ))}
      </div>

      <Card padding="md" className="mt-8 bg-stone-50">
        <h2 className="text-lg font-bold text-slate-900 mb-3">Contribute to Trending Discussions</h2>
        <p className="text-sm text-slate-600 mb-4">
          Share your insights on scholarship evaluation, interview assessment, and educational technology. High-quality contributions help the entire community and can rise to the trending list when others find them valuable.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`${frontendAppBaseUrl}/auth/register`}
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-teal-700 shadow-lg"
          >
            Start Free Trial
          </Link>
          <Link
            href="/explore/"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-900 transition hover:bg-slate-50"
          >
            Explore Discussions
          </Link>
        </div>
      </Card>
    </div>
  );
}
