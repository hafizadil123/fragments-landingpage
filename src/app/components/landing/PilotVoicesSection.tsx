"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faGraduationCap, 
  faChalkboardTeacher,
  faUserGraduate,
  faSchool
} from "@fortawesome/free-solid-svg-icons";

const useCases = [
  {
    icon: faGraduationCap,
    title: "AP & IB Programs",
    description: "Structured trails help students practice evidence-based argumentation at the rigor required for college-level coursework.",
  },
  {
    icon: faChalkboardTeacher,
    title: "Higher Education",
    description: "Move seminar discussions online without losing depth—threaded trails preserve context and facilitate async participation.",
  },
  {
    icon: faUserGraduate,
    title: "Independent Educators",
    description: "Quality-based recognition and transparent moderation support instructors building their professional reputation.",
  },
  {
    icon: faSchool,
    title: "District-Wide Programs",
    description: "Cohort controls, audit trails, and consistent standards scale from a single classroom to multi-department implementations.",
  },
];

export default function PilotVoicesSection() {
  return (
    <section id="use-cases" className="relative overflow-hidden border-y border-slate-800/60 bg-slate-900 py-16 sm:py-20">
      <div className="frag-container">
        <AnimateOnScroll className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-400">Built with educators</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">From K-12 to higher ed and beyond</h2>
          <p className="mt-4 text-lg font-medium leading-relaxed text-slate-300">
            Designed for structured academic discourse across educational contexts and disciplines.
          </p>
        </AnimateOnScroll>

        <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-10">
          {useCases.map((useCase, i) => (
            <li key={useCase.title}>
              <AnimateOnScroll delayMs={i * 80}>
                <article className="h-full rounded-2xl border border-slate-800 bg-slate-950/50 p-6 backdrop-blur-sm transition-all hover:border-teal-500/30 hover:shadow-lg hover:shadow-teal-500/10">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/20 to-cyan-600/20 text-teal-400 ring-1 ring-teal-500/30">
                    <FontAwesomeIcon icon={useCase.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-white">
                    {useCase.title}
                  </h3>
                  <p className="mt-2 text-base font-medium leading-relaxed text-slate-300">
                    {useCase.description}
                  </p>
                </article>
              </AnimateOnScroll>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
