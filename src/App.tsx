import { useEffect, useState } from 'react';
import { Github, GraduationCap, Mail } from 'lucide-react';
import { InterestsSection } from './components/InterestsSection';
import { ProfileHero } from './components/ProfileHero';
import { ProjectsSection } from './components/ProjectsSection';
import { BufferTabBar, GutterSection, StatusLine } from './components/VimChrome';
import {
  BUFFERS,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
  type BufferId,
} from './data/portfolio';

export default function App() {
  const [activeBuffer, setActiveBuffer] = useState<BufferId>('about');
  const [scrollPercent, setScrollPercent] = useState(0);

  const jumpToBuffer = (id: BufferId) => {
    setActiveBuffer(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      setScrollPercent(pct);

      for (let i = BUFFERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(BUFFERS[i].id);
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveBuffer(BUFFERS[i].id);
          break;
        }
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const idx = Number(event.key);
      if (idx >= 1 && idx <= BUFFERS.length) {
        jumpToBuffer(BUFFERS[idx - 1].id);
        return;
      }

      if (event.key === 'j') {
        window.scrollBy({ top: 180, behavior: 'smooth' });
      } else if (event.key === 'k') {
        window.scrollBy({ top: -180, behavior: 'smooth' });
      } else if (event.key === 'g') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (event.key === 'G') {
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const currentMeta = BUFFERS.find((b) => b.id === activeBuffer) ?? BUFFERS[0];

  return (
    <div className="min-h-screen bg-[#1a1b26] pb-14 text-[#c0caf5]">
      <BufferTabBar
        buffers={BUFFERS}
        activeBuffer={activeBuffer}
        handle={PROFILE.handle}
        onSelect={setActiveBuffer}
      />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <ProfileHero />

        <GutterSection id="experience" lineStart={2} filename="experience.md" heading="Experience">
          <div className="space-y-5">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className="rounded-xl border border-[#292e42] bg-[#1f2335]/60 p-5"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="text-base font-semibold text-[#c0caf5]">{exp.role}</h3>
                    <p className="font-mono text-xs text-[#7aa2f7]">
                      {exp.company} · {exp.product}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#565f89]">{exp.period}</span>
                </div>

                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#a9b1d6]">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#292e42] bg-[#16161e] px-2 py-0.5 font-mono text-[11px] text-[#9ece6a]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </GutterSection>

        <ProjectsSection />

        <GutterSection id="skills" lineStart={4} filename="skills.md" heading="Technical Skills">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.label}
                className="rounded-xl border border-[#292e42] bg-[#1f2335]/50 p-4"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7dcfff]">
                  {group.label}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-[#292e42] bg-[#16161e] px-2 py-0.5 font-mono text-xs text-[#c0caf5]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-[#292e42] bg-[#1f2335]/50 p-5">
            <div className="flex items-start gap-3">
              <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#7aa2f7]" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-[#c0caf5]">
                  Cambodia Academy of Digital Technology (CADT)
                </h3>
                <p className="mt-0.5 text-sm text-[#a9b1d6]">
                  Bachelor&apos;s Degree in Computer Science — Specialization in Software Engineering
                  (2023 – Present)
                </p>
                <p className="mt-1 font-mono text-xs text-[#565f89]">
                  Languages: Khmer (Native) · English (Intermediate)
                </p>
              </div>
            </div>
          </div>
        </GutterSection>

        <InterestsSection />

        <GutterSection id="contact" lineStart={6} filename="contact.md" heading="Get in Touch">
          <p className="max-w-xl text-sm leading-relaxed text-[#a9b1d6]">
            Open to Full Stack, Backend, Software Engineering, or AI/ML internships (remote,
            abroad, or in Phnom Penh) — and always happy to connect on engineering or tooling.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#7aa2f7] px-4 py-2 font-mono text-xs font-semibold text-[#15161e] transition hover:bg-[#89b4fa]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{PROFILE.email}</span>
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
          </div>
        </GutterSection>
      </main>

      <StatusLine activeBuffer={currentMeta} scrollPercent={scrollPercent} />
    </div>
  );
}
