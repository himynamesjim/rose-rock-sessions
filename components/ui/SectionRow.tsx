import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SectionRowProps {
  title: string;
  viewAllHref?: string;
  children: React.ReactNode;
}

export function SectionRow({ title, viewAllHref, children }: SectionRowProps) {
  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-white font-[family-name:var(--font-display)]">
          {title}
        </h2>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="flex items-center gap-2 text-sm text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors group"
          >
            <span>View all</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        )}
      </div>
      <div className="relative">
        <div className="overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex gap-6">{children}</div>
        </div>
      </div>
    </section>
  );
}
