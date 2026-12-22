import { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectCategory,
} from './data/portfolio';

const CATEGORIES: ProjectCategory[] = ['All', 'Full Stack & Backend', 'AI / ML', 'Mobile'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
        >
          <a
            href="#top"
            className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-white"
          >
            <Terminal className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>{PROFILE.handle}</span>
          </a>

          <div className="hidden items-center gap-6 text-sm text-slate-300 sm:flex">
            <a href="#experience" className="transition hover:text-white">
              Experience
            </a>
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </div>

          <a
            href={PROFILE.cvUrl}
            download="Eng_Vireak_Sathya_CV.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300 transition hover:bg-sky-500/20"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
        {/* Hero */}
        <section aria-labelledby="hero-heading" className="pb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            {PROFILE.availability}
          </div>

          <h1
            id="hero-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            {PROFILE.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-sky-300 sm:text-xl">{PROFILE.title}</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">{PROFILE.bio}</p>

          <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.cvUrl}
              download="Eng_Vireak_Sathya_CV.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV (PDF)
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              View Projects
            </a>
            <div className="flex items-center gap-2 pl-1">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" aria-labelledby="experience-heading" className="border-t border-slate-800/80 py-14">
          <div className="mb-8 flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 text-sky-400" aria-hidden="true" />
            <h2 id="experience-heading" className="text-2xl font-bold tracking-tight text-white">
              Experience
            </h2>
          </div>

          <div className="space-y-6">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className="rounded-xl border border-slate-800 bg-slate-900/60 p-6"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                    <p className="text-sm font-medium text-sky-300">
                      {exp.company} · {exp.product}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-400">{exp.period}</span>
                </div>

                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-700/80 bg-slate-800/80 px-2.5 py-0.5 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" aria-labelledby="projects-heading" className="border-t border-slate-800/80 py-14">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Code2 className="h-5 w-5 text-sky-400" aria-hidden="true" />
              <h2 id="projects-heading" className="text-2xl font-bold tracking-tight text-white">
                Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-sky-500 text-slate-950'
                        : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-slate-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                      <p className="text-xs font-medium text-sky-300">
                        {project.role} · {project.period}
                      </p>
                    </div>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2 py-1 text-xs text-slate-300 transition hover:border-slate-500 hover:text-white"
                      >
                        <span>Code</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-400">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-950/70 px-2 py-0.5 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills & Education */}
        <section id="skills" aria-labelledby="skills-heading" className="border-t border-slate-800/80 py-14">
          <div className="mb-8 flex items-center gap-2.5">
            <Terminal className="h-5 w-5 text-sky-400" aria-hidden="true" />
            <h2 id="skills-heading" className="text-2xl font-bold tracking-tight text-white">
              Technical Skills
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.label}
                className="rounded-xl border border-slate-800 bg-slate-900/50 p-5"
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  {group.label}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 text-xs text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <div className="flex items-start gap-3">
              <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
              <div>
                <h3 className="text-base font-semibold text-white">
                  Cambodia Academy of Digital Technology (CADT)
                </h3>
                <p className="text-sm text-slate-300">
                  Bachelor&apos;s Degree in Computer Science — Specialization in Software Engineering
                  (2023 – Present)
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Languages: Khmer (Native), English (Intermediate)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-heading" className="border-t border-slate-800/80 py-14">
          <h2 id="contact-heading" className="text-2xl font-bold tracking-tight text-white">
            Get in Touch
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-300">
            Currently looking for Full Stack, Backend, Software Engineering, or AI/ML internships
            (remote, abroad, or in Phnom Penh).
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-900 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
      </footer>
    </div>
  );
}
