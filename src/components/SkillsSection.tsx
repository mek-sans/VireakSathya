import { SKILL_GROUPS } from '../data/portfolio';
import { DotGrid, InterlockingSquares, SectionHeader } from './Decorations';

function SkillBox({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="border border-[#ABB2BF] bg-[#282C33]">
      <h3 className="border-b border-[#ABB2BF] px-2.5 py-2 text-base font-semibold text-white">
        {label}
      </h3>
      <p className="px-2.5 py-2 text-sm leading-relaxed text-[#ABB2BF]">
        {items.join(' ')}
      </p>
    </div>
  );
}

export function SkillsSection() {
  const [languages, backend, frontend, databases, aiml, tools] = SKILL_GROUPS;

  return (
    <section id="skills" aria-labelledby="skills-heading" className="pb-20">
      <SectionHeader id="skills" title="skills" />

      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
        <div className="relative hidden h-72 lg:block" aria-hidden="true">
          <DotGrid rows={5} cols={5} className="absolute left-2 top-4" />
          <div className="absolute right-8 top-0 h-20 w-20 border border-[#ABB2BF]" />
          <DotGrid rows={5} cols={5} className="absolute bottom-10 left-32" />
          <div className="absolute bottom-4 right-2 h-14 w-14 border border-[#ABB2BF]" />
          <InterlockingSquares className="absolute bottom-0 left-4 h-28 w-28" />
        </div>

        <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-3">
          <div className="space-y-4">
            {languages && <SkillBox label={languages.label} items={languages.items} />}
            {aiml && <SkillBox label={aiml.label} items={aiml.items} />}
          </div>
          <div className="space-y-4">
            {databases && <SkillBox label={databases.label} items={databases.items} />}
            {backend && <SkillBox label={backend.label} items={backend.items} />}
          </div>
          <div className="space-y-4">
            {tools && <SkillBox label={tools.label} items={tools.items} />}
            {frontend && <SkillBox label={frontend.label} items={frontend.items} />}
          </div>
        </div>
      </div>
    </section>
  );
}
