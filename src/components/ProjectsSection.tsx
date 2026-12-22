import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory } from '../data/portfolio';
import { GutterSection } from './VimChrome';

const CATEGORIES: ProjectCategory[] = ['All', 'Full Stack & Backend', 'AI / ML', 'Mobile'];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <GutterSection
      id="projects"
      lineStart={3}
      filename="projects.md"
      heading="Projects"
      rightSlot={
        <div
          className="flex flex-wrap gap-1.5 font-mono"
          role="group"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-md px-2.5 py-1 text-xs transition ${
                  active
                    ? 'bg-[#7aa2f7] font-semibold text-[#15161e]'
                    : 'border border-[#292e42] bg-[#1f2335] text-[#a9b1d6] hover:border-[#7aa2f7]/50 hover:text-[#c0caf5]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      }
    >
      <div className="grid gap-5 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-xl border border-[#292e42] bg-[#1f2335]/60 p-5 transition hover:border-[#7aa2f7]/40"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-[#c0caf5]">{project.title}</h3>
                  <p className="mt-0.5 font-mono text-xs text-[#7dcfff]">
                    {project.role} · {project.period}
                  </p>
                </div>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="inline-flex shrink-0 items-center gap-1 rounded border border-[#292e42] bg-[#16161e] px-2 py-1 font-mono text-xs text-[#a9b1d6] transition hover:border-[#7aa2f7]/60 hover:text-[#c0caf5]"
                  >
                    <span>src</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#a9b1d6]">{project.summary}</p>

              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#9aa5ce]">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#292e42] bg-[#16161e] px-2 py-0.5 font-mono text-[11px] text-[#bb9af7]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </GutterSection>
  );
}
