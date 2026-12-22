import { INTERESTS } from '../data/portfolio';
import { GutterSection } from './VimChrome';

export function InterestsSection() {
  return (
    <GutterSection id="interests" lineStart={5} filename="interests.md" heading="Interests & Notes">
      <div className="grid gap-4 md:grid-cols-3">
        {INTERESTS.map((item) => (
          <article
            key={item.topic}
            className="rounded-xl border border-[#292e42] bg-[#1f2335]/50 p-5"
          >
            <span className="inline-block rounded border border-[#292e42] bg-[#16161e] px-2 py-0.5 font-mono text-[11px] text-[#e0af68]">
              :{item.tag}
            </span>
            <h3 className="mt-3 text-sm font-semibold text-[#c0caf5]">{item.topic}</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#9aa5ce]">{item.note}</p>
          </article>
        ))}
      </div>
    </GutterSection>
  );
}
