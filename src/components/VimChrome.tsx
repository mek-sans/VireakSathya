import type { ReactNode } from 'react';
import { Terminal } from 'lucide-react';
import type { BufferId, BufferMeta } from '../data/portfolio';

interface BufferTabBarProps {
  buffers: BufferMeta[];
  activeBuffer: BufferId;
  handle: string;
  onSelect: (id: BufferId) => void;
}

export function BufferTabBar({ buffers, activeBuffer, handle, onSelect }: BufferTabBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#292e42] bg-[#16161e]/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#about"
          onClick={() => onSelect('about')}
          className="flex shrink-0 items-center gap-2 py-3 font-mono text-xs font-semibold text-[#7aa2f7]"
        >
          <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>nvim {handle}</span>
        </a>

        <nav
          aria-label="Buffer navigation"
          className="flex items-center overflow-x-auto py-1.5 font-mono text-xs"
        >
          {buffers.map((buf) => {
            const isActive = buf.id === activeBuffer;
            return (
              <a
                key={buf.id}
                href={`#${buf.id}`}
                onClick={() => onSelect(buf.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex shrink-0 items-center gap-1.5 rounded-t border-b-2 px-3 py-2 transition ${
                  isActive
                    ? 'border-[#7aa2f7] bg-[#1a1b26] text-[#c0caf5]'
                    : 'border-transparent text-[#565f89] hover:bg-[#1a1b26]/50 hover:text-[#a9b1d6]'
                }`}
              >
                <span className="text-[#7dcfff]">{buf.index}:</span>
                <span>{buf.filename}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

interface GutterSectionProps {
  id: BufferId;
  lineStart: number;
  filename: string;
  heading: string;
  children: ReactNode;
  rightSlot?: ReactNode;
}

export function GutterSection({
  id,
  lineStart,
  filename,
  heading,
  children,
  rightSlot,
}: GutterSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-16 border-t border-[#292e42]/80 py-12"
    >
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex items-baseline gap-3">
          <span className="select-none font-mono text-xs text-[#565f89]" aria-hidden="true">
            {String(lineStart).padStart(2, '0')}
          </span>
          <div>
            <p className="font-mono text-xs text-[#7dcfff]"># {filename}</p>
            <h2
              id={`${id}-heading`}
              className="mt-0.5 text-2xl font-bold tracking-tight text-[#c0caf5]"
            >
              {heading}
            </h2>
          </div>
        </div>
        {rightSlot}
      </div>

      <div className="sm:pl-7">{children}</div>
    </section>
  );
}

interface StatusLineProps {
  activeBuffer: BufferMeta;
  scrollPercent: number;
}

export function StatusLine({ activeBuffer, scrollPercent }: StatusLineProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#292e42] bg-[#16161e] font-mono text-xs text-[#a9b1d6]"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-1.5 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="rounded bg-[#7aa2f7] px-2 py-0.5 font-bold text-[#15161e]">
            NORMAL
          </span>
          <span className="text-[#c0caf5]">{activeBuffer.filename}</span>
          <span className="hidden text-[#565f89] sm:inline">[utf-8 · markdown]</span>
        </div>

        <div className="flex items-center gap-4 text-[#565f89]">
          <span className="hidden md:inline">j/k scroll · 1-6 buffers · g/G top/bottom</span>
          <span className="text-[#9ece6a]">
            {scrollPercent === 0 ? 'Top' : scrollPercent >= 98 ? 'Bot' : `${scrollPercent}%`}
          </span>
        </div>
      </div>
    </div>
  );
}
