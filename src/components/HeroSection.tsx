import { PROFILE } from '../data/portfolio';
import { DotGrid, InterlockingSquares } from './Decorations';

export function HeroSection() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative pt-14 pb-20 sm:pt-20 sm:pb-24">
      <div className="grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h1
            id="hero-heading"
            className="text-[28px] font-semibold leading-[1.3] text-white sm:text-[32px]"
          >
            {PROFILE.name} is a{' '}
            <span className="text-[#C778DD]">full stack</span> and{' '}
            <span className="text-[#C778DD]">AI/ML developer</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-[#ABB2BF]">
            He crafts clean backend systems, real-time web apps, and practical ML solutions
          </p>

          <div className="mt-6">
            <a
              href="#contacts"
              className="inline-block border border-[#C778DD] px-4 py-2 text-base font-medium text-white transition hover:bg-[#C778DD]/15"
            >
              Contact me !!
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[380px] md:ml-auto">
          <div className="relative flex justify-center">
            <InterlockingSquares className="absolute -left-2 top-10 z-0 h-36 w-36 opacity-90" />

            <div className="relative z-10 w-[290px] sm:w-[320px]">
              <img
                src={PROFILE.avatarUrl}
                alt="Portrait of Eng Vireak Sathya"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>

            <DotGrid
              rows={5}
              cols={5}
              className="absolute bottom-6 right-1 z-20"
            />
          </div>

          <div className="flex items-center gap-2.5 border border-[#ABB2BF] bg-[#282C33] px-2.5 py-2 text-sm sm:text-base">
            <span
              className="h-4 w-4 shrink-0 bg-[#C778DD]"
              aria-hidden="true"
            />
            <p className="text-[#ABB2BF]">
              Open to{' '}
              <span className="font-semibold text-white">Internships</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
