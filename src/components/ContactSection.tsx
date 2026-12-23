import { Github, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from './Decorations';

export function ContactSection() {
  return (
    <section id="contacts" aria-labelledby="contacts-heading" className="pb-24">
      <SectionHeader id="contacts" title="contacts" />

      <div className="grid items-start gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <p className="max-w-lg text-base leading-relaxed text-[#ABB2BF]">
          I&apos;m open to Full Stack, Backend, Software Engineering, or AI/ML internships (remote,
          abroad, or in Phnom Penh). If you have an opportunity or question, don&apos;t hesitate to
          reach out.
        </p>

        <div className="border border-[#ABB2BF] p-4 md:ml-auto md:min-w-[280px]">
          <h3 className="mb-4 text-base font-semibold text-white">Message me here</h3>
          <div className="space-y-3 text-sm sm:text-base">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-2.5 text-[#ABB2BF] transition hover:text-white"
            >
              <Mail className="h-5 w-5 shrink-0 text-[#ABB2BF]" aria-hidden="true" />
              <span className="break-all">{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 text-[#ABB2BF] transition hover:text-white"
            >
              <Github className="h-5 w-5 shrink-0 text-[#ABB2BF]" aria-hidden="true" />
              <span>github.com/mek-sans</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
