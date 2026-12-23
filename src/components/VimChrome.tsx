import type { ReactNode } from 'react';
import type { BufferId, BufferMeta } from '../data/portfolio';

interface EditorSectionProps {
  id: BufferId;
  lineStart: number;
  heading: string;
  children: ReactNode;
  rightSlot?: ReactNode;
}

export function EditorSection({
  id,
  lineStart,
  heading,
  children,
  rightSlot,
}: EditorSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-6 border-t border-[#292e42]/70 py-8"
    >
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-baseline gap-4">
          <span
            className="w-6 shrink-0 select-none text-right font-mono text-xs text-[#3b4261]"
            aria-hidden="true"
          >
            {lineStart}
          </span>
          <h2
            id={`${id}-heading`}
            className="font-mono text-lg font-bold tracking-tight text-[#7aa2f7] sm:text-xl"
          >
            <span className="mr-2 text-[#565f89]" aria-hidden="true">
              ##
            </span>
            {heading}
          </h2>
        </div>
        {rightSlot}
      </div>

      <div className="sm:pl-10">{children}</div>
    </section>
  );
}

interface StatusLineProps {
  activeBuffer: BufferMeta;
  scrollPercent: number;
}

export function StatusLine({ activeBuffer, scrollPercent }: StatusLineProps) {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-30 border-t border-[#292e42] bg-[#16161e] font-mono text-xs">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-1.5 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="bg-[#7aa2f7] px-2 py-0.5 font-bold text-[#15161e]">
            NORMAL
          </span>
          <span className="text-[#c0caf5]">dev-san.md</span>
          <span className="text-[#565f89]">[{activeBuffer.label.toLowerCase()}]</span>
        </div>

        <div className="flex items-center gap-4 text-[#565f89]">
          <span className="hidden sm:inline">j/k scroll · g/G top/bot</span>
          <span className="text-[#7dcfff]">utf-8</span>
          <span className="text-[#9ece6a]">
            {scrollPercent === 0 ? 'Top' : scrollPercent >= 98 ? 'Bot' : `${scrollPercent}%`}
          </span>
        </div>
      </div>
    </footer>
  );
}
