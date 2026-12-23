import { useEffect, useState } from 'react';
import { Github, Mail } from 'lucide-react';
import { InterestsSection } from './components/InterestsSection';
import { ProfileHero } from './components/ProfileHero';
import { ProjectsSection } from './components/ProjectsSection';
import { EditorSection, StatusLine } from './components/VimChrome';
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

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      setScrollPercent(pct);

      for (let i = BUFFERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(BUFFERS[i].id);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveBuffer(BUFFERS[i].id);
          break;
        }
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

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
    <div className="min-h-screen bg-[#1a1b26] pb-16 text-[#c0caf5]">
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <ProfileHero />

        <EditorSection id="experience" lineStart={14} heading="Experience">
          <div className="space-y-6">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className="border-l-2 border-[#292e42] pl-4 transition hover:border-[#7aa2f7]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-mono text-base font-semibold text-[#c0caf5]">{exp.role}</h3>
                    <p className="font-mono text-xs text-[#7dcfff]">
                      {exp.company} · {exp.product}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#565f89]">{exp.period}</span>
                </div>

                <ul className="mt-2.5 space-y-1.5 font-mono text-xs leading-relaxed text-[#a9b1d6]">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="select-none text-[#9ece6a]" aria-hidden="true">
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] text-[#9ece6a]">
                  {exp.stack.map((tech) => (
                    <span key={tech}>#{tech.toLowerCase().replace(/\s+/g, '-')}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </EditorSection>

        <ProjectsSection />

        <EditorSection id="skills" lineStart={48} heading="Technical Skills">
          <div className="space-y-2.5 font-mono text-xs">
            {SKILL_GROUPS.map((group) => (
              <div key={group.label} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                <span className="w-44 shrink-0 text-[#7dcfff]">{group.label}:</span>
                <span className="text-[#c0caf5]">{group.items.join(' · ')}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 border-l-2 border-[#292e42] pl-4">
            <p className="font-mono text-sm font-semibold text-[#c0caf5]">
              Cambodia Academy of Digital Technology (CADT)
            </p>
            <p className="mt-0.5 text-sm text-[#a9b1d6]">
              B.S. in Computer Science — Specialization in Software Engineering (2023 – Present)
            </p>
            <p className="mt-1 font-mono text-xs text-[#565f89]">
              languages: Khmer (Native) · English (Intermediate)
            </p>
          </div>
        </EditorSection>

        <InterestsSection />

        <EditorSection id="contact" lineStart={82} heading="Contact">
          <p className="max-w-xl text-sm leading-relaxed text-[#a9b1d6]">
            Open to Full Stack, Backend, Software Engineering, or AI/ML internships (remote,
            abroad, or in Phnom Penh).
          </p>

          <div className="mt-4 flex flex-wrap gap-5 font-mono text-xs">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-[#7aa2f7] underline decoration-[#292e42] underline-offset-4 hover:decoration-[#7aa2f7]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#7aa2f7] underline decoration-[#292e42] underline-offset-4 hover:decoration-[#7aa2f7]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>github.com/mek-sans</span>
            </a>
          </div>
        </EditorSection>

        <div className="mt-6 select-none font-mono text-xs leading-6 text-[#3b4261]" aria-hidden="true">
          <div>~</div>
          <div>~</div>
        </div>
      </main>

      <StatusLine activeBuffer={currentMeta} scrollPercent={scrollPercent} />
    </div>
  );
}
