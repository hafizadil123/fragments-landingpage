import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  id?: string;
  background?: "white" | "stone" | "none";
  padding?: "sm" | "md" | "lg";
  className?: string;
}

export default function Section({ 
  children, 
  id,
  background = "white",
  padding = "md",
  className = "" 
}: SectionProps) {
  const bgClasses = {
    white: "bg-white",
    stone: "bg-stone-50",
    none: "",
  };

  const paddingClasses = {
    sm: "py-12 sm:py-16",
    md: "py-16 sm:py-20",
    lg: "py-20 sm:py-24",
  };

  return (
    <section 
      id={id}
      className={`${bgClasses[background]} ${paddingClasses[padding]} ${className}`}
    >
      <div className="frag-container">
        {children}
      </div>
    </section>
  );
}
