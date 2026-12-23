import { PROFILE } from '../data/portfolio';
import { DotGrid, InterlockingSquares, SectionHeader } from './Decorations';

export function AboutSection() {
  return (
    <section id="about-me" aria-labelledby="about-me-heading" className="pb-20">
      <SectionHeader id="about-me" title="about-me" />

      <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5 text-base leading-relaxed text-[#ABB2BF]">
          <p>Hello, I&apos;m {PROFILE.name} ({PROFILE.handle})!</p>
          <p>{PROFILE.bio}</p>
          <p>
            Currently pursuing my <span className="text-white">B.S. in Computer Science</span>{' '}
            (Specialization in Software Engineering, 2023 – Present) at{' '}
            <span className="text-white">Cambodia Academy of Digital Technology (CADT)</span>.
          </p>

          <div className="pt-2">
            <a
              href="#interests"
              className="inline-block border border-[#C778DD] px-4 py-2 text-base font-medium text-white transition hover:bg-[#C778DD]/15"
            >
              Interests &amp; notes -&gt;
            </a>
          </div>
        </div>

        <div className="relative border border-[#ABB2BF] p-5">
          <DotGrid rows={4} cols={5} className="mb-4 opacity-70" />
          <div className="space-y-2 text-sm">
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
          <div className="mt-4 flex justify-end">
            <InterlockingSquares className="h-16 w-16 opacity-80" />
          </div>
        </div>
      </div>
    </section>
  );
}
