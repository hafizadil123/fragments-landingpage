"use client";

import Link from "next/link";
import { frontendAppBaseUrl } from "../../utils/frontendAppBaseUrl";

export default function FinalCtaSection() {
  return (
    <section
      id="journey"
      className="bg-stone-50 py-16 sm:py-24"
    >
      <div className="frag-container">
        <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-serif font-bold text-slate-900 sm:text-4xl lg:text-5xl">
          Bring Fragments to your learners this term
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
          Free account in minutes. Invite your cohort, launch a trail—no sales
          call required.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={`${frontendAppBaseUrl}/auth/register`}
            className="inline-flex min-w-[12rem] items-center justify-center rounded-lg bg-teal-600 px-8 py-4 text-base font-bold text-white shadow-lg transition hover:bg-teal-700 hover:shadow-xl"
          >
            Get started
          </Link>
          <Link
            href={`${frontendAppBaseUrl}/auth/login`}
            className="inline-flex min-w-[12rem] items-center justify-center rounded-lg border-2 border-slate-300 bg-white px-8 py-4 text-base font-bold text-slate-900 transition hover:border-teal-500 hover:bg-slate-50"
          >
            Sign in
          </Link>
        </div>
        <p className="mt-6 text-sm text-slate-600">
          Need a district-wide rollout or custom terms?{" "}
          <Link href="/contact/" className="text-teal-600 underline-offset-2 hover:underline">
            Talk to our team
          </Link>
          .
        </p>
        </div>
      </div>
    </section>
  );
}
