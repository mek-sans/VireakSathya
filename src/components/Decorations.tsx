import type { ReactNode } from 'react';
import { Github, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function DotGrid({
  rows = 5,
  cols = 5,
  className = '',
}: {
  rows?: number;
  cols?: number;
  className?: string;
}) {
  return (
    <div
      className={`grid gap-3 select-none pointer-events-none ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      aria-hidden="true"
    >
      {Array.from({ length: rows * cols }).map((_, i) => (
        <span key={i} className="block h-1 w-1 rounded-full bg-[#ABB2BF]" />
      ))}
    </div>
  );
}

export function InterlockingSquares({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 155 155"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <rect x="0.5" y="38.5" width="77" height="77" stroke="#C778DD" />
      <rect x="38.5" y="0.5" width="77" height="77" stroke="#C778DD" />
      <rect x="77.5" y="38.5" width="77" height="77" stroke="#C778DD" />
      <rect x="38.5" y="77.5" width="77" height="77" stroke="#C778DD" />
    </svg>
  );
}

export function BrandMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 0H8V4H4V8H0V16H8V12H12V8H16V0H12ZM4 12H8V8H4V12ZM12 4H8V8H12V4Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface SectionHeaderProps {
  id: string;
  title: string;
  rightSlot?: ReactNode;
}

export function SectionHeader({ id, title, rightSlot }: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <h2
          id={`${id}-heading`}
          className="shrink-0 text-2xl font-medium tracking-tight text-white sm:text-[32px]"
        >
          <span className="text-[#C778DD]">#</span>
          {title}
        </h2>
        <div className="h-px max-w-[511px] flex-1 bg-[#C778DD]" aria-hidden="true" />
      </div>
      {rightSlot}
    </div>
  );
}

export function SocialRail() {
  return (
    <aside
      aria-label="Social links"
      className="fixed left-4 top-0 z-20 hidden flex-col items-center gap-2 xl:flex"
    >
      <div className="h-48 w-px bg-[#ABB2BF]" aria-hidden="true" />
      <a
        href={PROFILE.githubUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        className="p-1.5 text-[#ABB2BF] transition hover:text-white"
      >
        <Github className="h-5 w-5" aria-hidden="true" />
      </a>
      <a
        href={`mailto:${PROFILE.email}`}
        aria-label="Email"
        className="p-1.5 text-[#ABB2BF] transition hover:text-white"
      >
        <Mail className="h-5 w-5" aria-hidden="true" />
      </a>
    </aside>
  );
}
