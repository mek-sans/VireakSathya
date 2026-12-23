import { INTERESTS } from '../data/portfolio';
import { EditorSection } from './VimChrome';

export function InterestsSection() {
  return (
    <EditorSection id="interests" lineStart={68} heading="Interests & Notes">
      <div className="space-y-4">
        {INTERESTS.map((item) => (
          <article
            key={item.topic}
            className="border-l-2 border-[#292e42] pl-4 transition hover:border-[#e0af68]"
          >
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="font-mono text-xs text-[#e0af68]">:{item.tag}</span>
              <h3 className="font-mono text-sm font-semibold text-[#c0caf5]">{item.topic}</h3>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-[#9aa5ce]">{item.note}</p>
          </article>
        ))}
      </div>
    </EditorSection>
  );
}
