import { Code2, Github, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ProfileHero() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-16 pb-14 pt-6">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_240px]">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-[#9ece6a]/30 bg-[#9ece6a]/10 px-3 py-1 font-mono text-xs text-[#9ece6a]">
            <span className="h-2 w-2 rounded-full bg-[#9ece6a]" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <p className="font-mono text-xs text-[#7dcfff]"># about.md</p>
          <h1
            id="about-heading"
            className="mt-1 text-3xl font-bold tracking-tight text-[#c0caf5] sm:text-5xl"
          >
            {PROFILE.name}
          </h1>
          <p className="mt-2.5 font-mono text-sm font-medium text-[#7aa2f7] sm:text-base">
            {PROFILE.title}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#a9b1d6] sm:text-base">
            {PROFILE.bio}
          </p>

          <div className="mt-4 flex items-center gap-2 font-mono text-xs text-[#565f89]">
            <MapPin className="h-3.5 w-3.5 text-[#7dcfff]" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#7aa2f7] px-4 py-2 font-mono text-xs font-semibold text-[#15161e] transition hover:bg-[#89b4fa]"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>:e projects.md</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#292e42] bg-[#1f2335] px-4 py-2 font-mono text-xs text-[#c0caf5] transition hover:border-[#7aa2f7]/60"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>github.com/mek-sans</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-[#292e42] bg-[#1f2335] px-4 py-2 font-mono text-xs text-[#c0caf5] transition hover:border-[#7aa2f7]/60"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        <div className="mx-auto w-48 sm:w-56 md:w-full">
          <div className="overflow-hidden rounded-xl border border-[#292e42] bg-gradient-to-b from-[#24283b] to-[#16161e] p-2 shadow-lg">
            <div className="overflow-hidden rounded-lg bg-[#292e42]/40">
              <img
                src={PROFILE.avatarUrl}
                alt="Portrait of Eng Vireak Sathya"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <div className="mt-2 flex items-center justify-between px-1 font-mono text-[11px] text-[#565f89]">
              <span>@{PROFILE.handle}</span>
              <span className="text-[#9ece6a]">● online</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
