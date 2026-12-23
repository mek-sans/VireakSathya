import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory } from '../data/portfolio';
import { EditorSection } from './VimChrome';

const CATEGORIES: ProjectCategory[] = ['All', 'Full Stack & Backend', 'AI / ML', 'Mobile'];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <EditorSection
      id="projects"
      lineStart={24}
      heading="Projects"
      rightSlot={
        <div
          className="flex flex-wrap gap-1 font-mono text-xs"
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
                className={`px-2 py-0.5 transition ${
                  active
                    ? 'bg-[#7aa2f7] font-semibold text-[#15161e]'
                    : 'text-[#565f89] hover:text-[#c0caf5]'
                }`}
              >
                [{category}]
              </button>
            );
          })}
        </div>
      }
    >
      <div className="space-y-6">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="border-l-2 border-[#292e42] pl-4 transition hover:border-[#7aa2f7]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="font-mono text-base font-semibold text-[#c0caf5]">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-[#7dcfff]">
                  {project.role} · {project.period}
                </p>
              </div>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#7aa2f7] underline decoration-[#292e42] underline-offset-4 hover:decoration-[#7aa2f7]"
                >
                  <span>source</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <p className="mt-2 text-sm leading-relaxed text-[#a9b1d6]">{project.summary}</p>

            <ul className="mt-2 space-y-1 font-mono text-xs leading-relaxed text-[#9aa5ce]">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2">
                  <span className="select-none text-[#9ece6a]" aria-hidden="true">
                    +
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-2.5 flex flex-wrap gap-2 font-mono text-[11px] text-[#bb9af7]">
              {project.stack.map((tech) => (
                <span key={tech}>#{tech.toLowerCase().replace(/\s+/g, '-')}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </EditorSection>
  );
}
