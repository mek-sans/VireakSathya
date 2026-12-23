import { useState } from 'react';
import { PROJECTS, type ProjectCategory } from '../data/portfolio';
import { SectionHeader } from './Decorations';

const CATEGORIES: ProjectCategory[] = ['All', 'Full Stack & Backend', 'AI / ML'];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="pb-20">
      <SectionHeader
        id="projects"
        title="projects"
        rightSlot={
          <div
            className="flex flex-wrap gap-2 text-sm"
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
                  className={`border px-2.5 py-1 transition ${
                    active
                      ? 'border-[#C778DD] text-white'
                      : 'border-[#ABB2BF]/40 text-[#ABB2BF] hover:border-[#ABB2BF] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        }
      />

      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col border border-[#ABB2BF] bg-[#282C33]"
          >
            <div className="flex items-center justify-between border-b border-[#ABB2BF] bg-[#1e2228] px-4 py-2.5 text-xs text-[#ABB2BF]">
              <span className="text-[#C778DD]">{project.category}</span>
              <span>{project.period}</span>
            </div>

            <div className="border-b border-[#ABB2BF] px-3 py-2 text-sm text-[#ABB2BF]">
              {project.stack.join(' ')}
            </div>

            <div className="flex flex-1 flex-col gap-3 p-4">
              <h3 className="text-xl font-medium text-white sm:text-2xl">{project.title}</h3>
              <p className="text-sm leading-relaxed text-[#ABB2BF]">{project.summary}</p>

              {(project.liveUrl || project.githubUrl) && (
                <div className="mt-1 flex flex-wrap gap-3 pt-1">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open live demo for ${project.title}`}
                      className="inline-block border border-[#C778DD] px-4 py-1.5 text-sm font-medium text-white transition hover:bg-[#C778DD]/15"
                    >
                      Live &lt;~&gt;
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className={`inline-block border px-4 py-1.5 text-sm font-medium transition ${
                        project.liveUrl
                          ? 'border-[#ABB2BF] text-[#ABB2BF] hover:border-white hover:text-white'
                          : 'border-[#C778DD] text-white hover:bg-[#C778DD]/15'
                      }`}
                    >
                      Source &lt;~&gt;
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
