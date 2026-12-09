interface PageHeaderProps {
  title: string;
  description?: string;
  label?: string;
  className?: string;
}

export default function PageHeader({ title, description, label, className = "" }: PageHeaderProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {label && (
        <span className="inline-block text-xs font-semibold uppercase tracking-wide text-teal-600 mb-3">
          {label}
        </span>
      )}
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-900 leading-tight">
        {title}
      </h1>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}
