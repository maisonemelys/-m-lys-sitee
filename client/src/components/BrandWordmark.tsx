import { Link } from "wouter";

type BrandWordmarkProps = {
  compact?: boolean;
  className?: string;
  link?: boolean;
};

export default function BrandWordmark({ compact = false, className = "", link = true }: BrandWordmarkProps) {
  const content = (
    <span className={`inline-flex items-center justify-center ${className}`}>
      <img
        src="/brand/emelys-logo-cygne.png"
        alt="ÉMÉLYS — Parisian Loungewear"
        className={compact ? "h-8 w-auto max-w-[136px] object-contain sm:h-9 sm:max-w-[160px]" : "h-auto w-[min(82vw,560px)] object-contain"}
      />
    </span>
  );

  return link ? <Link href="/" aria-label="ÉMÉLYS — accueil">{content}</Link> : content;
}
