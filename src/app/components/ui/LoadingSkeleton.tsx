interface LoadingSkeletonProps {
  className?: string;
  count?: number;
  variant?: "text" | "card" | "circle";
}

export default function LoadingSkeleton({ 
  className = "", 
  count = 1,
  variant = "text"
}: LoadingSkeletonProps) {
  const variantClasses = {
    text: "h-4 w-full rounded",
    card: "h-48 w-full rounded-lg",
    circle: "h-12 w-12 rounded-full",
  };

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse bg-slate-200 ${variantClasses[variant]} ${className}`}
          aria-hidden="true"
        />
      ))}
    </>
  );
}
