"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faAtom,
  faBook,
  faCalculator,
  faDollarSign,
  faFlask,
  faGlobe,
  faLanguage,
  faLeaf,
} from "@fortawesome/free-solid-svg-icons";
import AnimateOnScroll from "./AnimateOnScroll";

const disciplines: { icon: IconDefinition; label: string }[] = [
  { icon: faBook, label: "History" },
  { icon: faGlobe, label: "Geography" },
  { icon: faDollarSign, label: "Economics" },
  { icon: faFlask, label: "Chemistry" },
  { icon: faLeaf, label: "Biology" },
  { icon: faAtom, label: "Physics" },
  { icon: faCalculator, label: "Mathematics" },
  { icon: faLanguage, label: "English" },
  { icon: faBook, label: "Other literatures" },
  { icon: faLanguage, label: "Modern languages" },
  { icon: faBook, label: "Religious studies" },
];

export default function DisciplinesSection() {
  return (
    <section
      id="academic"
      className="bg-stone-50 py-16 sm:py-20"
    >
      <div className="frag-container">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-serif font-bold text-slate-900 sm:text-4xl">
            One format across disciplines
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Humanities, sciences, math, and professional programs—same trail
            structure, adapted to how each field argues with evidence.
          </p>
        </div>

        <ul className="mx-auto mt-10 flex w-full max-w-4xl flex-wrap gap-x-3 gap-y-3 sm:mt-12">
          {disciplines.map((d, i) => (
            <li key={`${d.label}-${i}`}>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-all hover:border-teal-500 hover:shadow-sm">
                <FontAwesomeIcon
                  icon={d.icon}
                  className="h-3.5 w-3.5 text-slate-400"
                />
                {d.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
