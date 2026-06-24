import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface HeroBannerProps {
  overline: string;
  headline: string;
  subtext: string;
  ctaText: string;
  ctaHref: string;
  backgroundImage: string;
}

export function HeroBanner({
  overline,
  headline,
  subtext,
  ctaText,
  ctaHref,
  backgroundImage,
}: HeroBannerProps) {
  return (
    <div className="relative h-[400px] md:h-[450px] rounded-xl mb-10">
      {/* Background Image with proper overflow */}
      <div className="absolute inset-0 rounded-xl overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/30" />
      </div>

      {/* Content - positioned above background */}
      <div className="relative h-full flex items-center px-8 md:px-12 lg:px-16">
        <div className="max-w-2xl">
          <p className="text-[var(--accent)] text-xs font-semibold mb-3 uppercase tracking-widest">
            {overline}
          </p>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-[family-name:var(--font-display)] leading-tight">
            {headline}
          </h1>
          <p className="text-gray-300 text-sm md:text-base lg:text-lg mb-8 leading-relaxed max-w-xl">
            {subtext}
          </p>
          <div>
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium rounded-lg transition-colors group"
            >
              <span>{ctaText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
