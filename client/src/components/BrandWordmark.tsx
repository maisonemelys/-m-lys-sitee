import { Link } from "wouter";

type BrandWordmarkProps = {
  compact?: boolean;
  className?: string;
  link?: boolean;
};

export default function BrandWordmark({ compact = false, className = "", link = true }: BrandWordmarkProps) {
  const content = (
    <span className={`inline-flex flex-col items-center text-center text-[#7A263A] ${className}`}>
      <span className={`${compact ? "text-[1.6rem] sm:text-[1.9rem]" : "text-[clamp(4rem,11vw,9.5rem)]"} font-wordmark leading-[0.76] tracking-[-0.09em]`}>ÉMÉLYS</span>
      <span className={`${compact ? "mt-1 text-xl" : "mt-3 text-[clamp(2rem,4vw,4rem)]"} font-brand leading-none text-[#6A4C59]`}>Parisian Loungewear</span>
    </span>
  );

  return link ? <Link href="/" aria-label="ÉMÉLYS — accueil">{content}</Link> : content;
}
