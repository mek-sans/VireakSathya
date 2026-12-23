import { Github, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ProfileHero() {
  return (
    <section id="about" aria-labelledby="about-heading" className="pb-10 pt-2">
      <div className="grid items-start gap-8 sm:grid-cols-[1fr_180px]">
        <div>
          <div className="flex items-baseline gap-4">
            <span
              className="w-6 shrink-0 select-none text-right font-mono text-xs text-[#3b4261]"
              aria-hidden="true"
            >
              1
            </span>
            <div>
              <h1
                id="about-heading"
                className="font-mono text-2xl font-bold tracking-tight text-[#c0caf5] sm:text-4xl"
              >
                <span className="mr-2 text-[#565f89]" aria-hidden="true">
                  #
                </span>
                {PROFILE.name}
              </h1>
              <p className="mt-1.5 font-mono text-sm text-[#7dcfff]">{PROFILE.title}</p>
            </div>
          </div>

          <div className="mt-5 space-y-4 sm:pl-10">
            <div className="border-l-2 border-[#292e42] pl-4 font-mono text-xs leading-6 text-[#a9b1d6]">
              <div>
                <span className="text-[#bb9af7]">status:</span>{' '}
                <span className="text-[#9ece6a]">{PROFILE.availability}</span>
              </div>
              <div>
                <span className="text-[#bb9af7]">location:</span> {PROFILE.location}
              </div>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-[#a9b1d6] sm:text-[15px]">
              {PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#7aa2f7] underline decoration-[#292e42] underline-offset-4 transition hover:decoration-[#7aa2f7]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>github.com/mek-sans</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 text-[#7aa2f7] underline decoration-[#292e42] underline-offset-4 transition hover:decoration-[#7aa2f7]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto w-40 sm:mx-0 sm:w-full">
          <div className="border border-[#292e42] bg-[#16161e] p-1.5">
            <img
              src={PROFILE.avatarUrl}
              alt="Portrait of Eng Vireak Sathya"
              className="aspect-[4/5] w-full bg-[#24283b] object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
