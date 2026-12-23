import { PROFILE } from '../data/portfolio';
import { DotGrid, InterlockingSquares, SectionHeader } from './Decorations';

export function AboutSection() {
  return (
    <section id="about-me" aria-labelledby="about-me-heading" className="pb-20">
      <SectionHeader id="about-me" title="about-me" />

      <div className="grid items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 text-base leading-relaxed text-[#ABB2BF]">
          <p>Hello, I&apos;m {PROFILE.name} ({PROFILE.handle})!</p>
          <p>{PROFILE.bio}</p>
          <p>
            Currently pursuing my <span className="text-white">B.S. in Computer Science</span>{' '}
            (Specialization in Software Engineering, 2023 – Present) at{' '}
            <span className="text-white">Cambodia Academy of Digital Technology (CADT)</span>.
          </p>

          <div className="pt-1">
            <a
              href="#interests"
              className="inline-block border border-[#C778DD] px-4 py-2 text-base font-medium text-white transition hover:bg-[#C778DD]/15"
            >
              Read more -&gt;
            </a>
          </div>
        </div>

        <div className="relative flex min-h-[280px] flex-col justify-between border-b border-[#C778DD] px-4 py-6">
          <DotGrid rows={5} cols={5} className="self-start" />

          <div className="my-auto space-y-2 py-4 text-sm">
            <div>
              <span className="text-[#C778DD]">location:</span>{' '}
              <span className="text-white">{PROFILE.location}</span>
            </div>
            <div>
              <span className="text-[#C778DD]">education:</span>{' '}
              <span className="text-white">CADT — Software Engineering</span>
            </div>
            <div>
              <span className="text-[#C778DD]">languages:</span>{' '}
              <span className="text-white">Khmer (Native), English (Intermediate)</span>
            </div>
          </div>

          <div className="flex items-end justify-between">
            <InterlockingSquares className="h-20 w-20 opacity-80" />
            <DotGrid rows={4} cols={5} />
          </div>
        </div>
      </div>
    </section>
  );
}
