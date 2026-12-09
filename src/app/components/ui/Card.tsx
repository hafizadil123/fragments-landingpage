import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export default function Card({ 
  children, 
  className = "", 
  hover = true,
  padding = "md" 
}: CardProps) {
  const paddingClasses = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  const hoverClasses = hover 
    ? "hover:border-teal-500 hover:shadow-md transition-all" 
    : "";

  return (
    <div className={`bg-white border border-slate-200 rounded-lg ${paddingClasses[padding]} ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
}
