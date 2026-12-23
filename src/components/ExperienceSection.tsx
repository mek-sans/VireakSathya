import { EXPERIENCES } from '../data/portfolio';
import { SectionHeader } from './Decorations';

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="pb-20">
      <SectionHeader id="experience" title="experience" />

      <div className="space-y-6">
        {EXPERIENCES.map((exp) => (
          <article
            key={`${exp.company}-${exp.period}`}
            className="border border-[#ABB2BF]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ABB2BF] px-4 py-3">
              <div>
                <h3 className="text-lg font-medium text-white sm:text-xl">{exp.role}</h3>
                <p className="text-sm text-[#C778DD]">
                  {exp.company} · {exp.product}
                </p>
              </div>
              <span className="text-sm text-[#ABB2BF]">{exp.period}</span>
            </div>

            <div className="border-b border-[#ABB2BF] px-4 py-2 text-sm text-[#ABB2BF]">
              {exp.stack.join(' · ')}
            </div>

            <ul className="space-y-2 p-4 text-sm leading-relaxed text-[#ABB2BF] sm:text-base">
              {exp.highlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="select-none text-[#C778DD]" aria-hidden="true">
                    &gt;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
