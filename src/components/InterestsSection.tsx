import { INTERESTS } from '../data/portfolio';
import { SectionHeader } from './Decorations';

export function InterestsSection() {
  return (
    <section id="interests" aria-labelledby="interests-heading" className="pb-20">
      <SectionHeader
        id="interests"
        title="interests"
        rightSlot={
          <span className="text-xs text-[#ABB2BF]">// extensible notes &amp; topics</span>
        }
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {INTERESTS.map((item) => (
          <article
            key={item.topic}
            className="flex flex-col border border-[#ABB2BF] bg-[#282C33]"
          >
            <div className="border-b border-[#ABB2BF] px-3 py-2 text-xs text-[#C778DD]">
              :{item.tag}
            </div>
            <div className="flex-1 p-4">
              <h3 className="text-base font-semibold text-white">{item.topic}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#ABB2BF]">{item.note}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
