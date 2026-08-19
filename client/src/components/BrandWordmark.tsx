import { Link } from "wouter";

type BrandWordmarkProps = {
  compact?: boolean;
  className?: string;
  link?: boolean;
};

export default function BrandWordmark({ compact = false, className = "", link = true }: BrandWordmarkProps) {
  const content = (
    <span className={`inline-flex items-center justify-center ${className}`}>
      <img src="/manus-storage/emelys-isolated-wordmark-clean_41c54daa.png" alt="ÉMÉLYS — Parisian Loungewear" className={compact ? "h-9 w-32 object-contain sm:h-10 sm:w-36" : "h-auto w-[min(82vw,600px)] object-contain"} />
    </span>
  );

  return link ? <Link href="/" aria-label="ÉMÉLYS — accueil">{content}</Link> : content;
}
