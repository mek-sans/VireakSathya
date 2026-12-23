import { useState } from 'react';
import { PROJECTS, type ProjectCategory } from '../data/portfolio';
import { SectionHeader } from './Decorations';

const CATEGORIES: ProjectCategory[] = ['All', 'Full Stack & Backend', 'AI / ML'];

function ProjectBanner({ id, title, period }: { id: string; title: string; period: string }) {
  if (id === 'khmer-vqc') {
    return (
      <div className="relative flex h-44 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1f1b2e] via-[#282C33] to-[#1a1d24] p-4">
        <div className="flex items-center justify-between text-xs text-[#ABB2BF]">
          <span className="text-[#C778DD]">krs.muymethy.tech</span>
          <span>{period}</span>
        </div>
        <div className="my-auto flex items-center justify-between gap-3">
          <div>
            <div className="text-xl font-bold tracking-tight text-white">Khmer VQC</div>
            <div className="mt-1 text-xs text-[#ABB2BF]">4-class Quantum Voice Classifier</div>
          </div>
          <div className="border border-[#C778DD]/60 bg-[#C778DD]/10 px-2.5 py-1.5 text-right">
            <div className="text-sm font-semibold text-white">72.00%</div>
            <div className="text-[10px] text-[#C778DD]">Accuracy</div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'derleng') {
    return (
      <div className="relative flex h-44 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1b2329] via-[#282C33] to-[#1a1d24] p-4">
        <div className="flex items-center justify-between text-xs text-[#ABB2BF]">
          <span className="text-[#C778DD]">derleng.platform</span>
          <span>{period}</span>
        </div>
        <div className="my-auto flex items-center justify-between gap-3">
          <div>
            <div className="text-2xl font-bold tracking-tight text-white">Derleng</div>
            <div className="mt-1 text-xs text-[#ABB2BF]">Real-time Orders &amp; PDF Invoices</div>
          </div>
          <div className="space-y-1 text-[11px] text-[#ABB2BF]">
            <div className="border border-[#ABB2BF]/40 px-2 py-0.5">Socket.io</div>
            <div className="border border-[#ABB2BF]/40 px-2 py-0.5">MongoDB</div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'telegram-fraud-bot') {
    return (
      <div className="relative flex h-44 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1c2620] via-[#282C33] to-[#1a1d24] p-4">
        <div className="flex items-center justify-between text-xs text-[#ABB2BF]">
          <span className="text-[#C778DD]">@fraud_guard_bot</span>
          <span>{period}</span>
        </div>
        <div className="my-auto flex items-center justify-between gap-3">
          <div>
            <div className="text-xl font-bold tracking-tight text-white">Fraud Guard</div>
            <div className="mt-1 text-xs text-[#ABB2BF]">Automated Telegram Screening</div>
          </div>
          <div className="flex h-12 w-12 items-center justify-center border border-[#C778DD] text-lg font-bold text-[#C778DD]">
            !
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#231e2c] via-[#282C33] to-[#1a1d24] p-4">
      <div className="flex items-center justify-between text-xs text-[#ABB2BF]">
        <span className="text-[#C778DD]">codefinder.ir</span>
        <span>{period}</span>
      </div>
      <div className="my-auto">
        <div className="text-xl font-bold tracking-tight text-white">{title}</div>
        <div className="mt-1 text-xs text-[#ABB2BF]">Code Indexing &amp; Retrieval Engine</div>
      </div>
    </div>
  );
}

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
            className="flex flex-wrap gap-4 text-sm sm:text-base"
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
                  className={`transition ${
                    active
                      ? 'text-white underline decoration-[#C778DD] underline-offset-4'
                      : 'text-[#ABB2BF] hover:text-white'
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
            <div className="border-b border-[#ABB2BF]">
              <ProjectBanner id={project.id} title={project.title} period={project.period} />
            </div>

            <div className="border-b border-[#ABB2BF] px-2.5 py-2 text-sm text-[#ABB2BF]">
              {project.stack.join(' ')}
            </div>

            <div className="flex flex-1 flex-col gap-4 p-4">
              <h3 className="text-2xl font-medium text-white">{project.title}</h3>
              <p className="text-base leading-relaxed text-[#ABB2BF]">{project.summary}</p>

              {(project.liveUrl || project.githubUrl) && (
                <div className="flex flex-wrap gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open live demo for ${project.title}`}
                      className="inline-block border border-[#C778DD] px-4 py-2 text-base font-medium text-white transition hover:bg-[#C778DD]/15"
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
                      className={`inline-block border px-4 py-2 text-base font-medium transition ${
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
