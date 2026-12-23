import { Github, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { BrandMark } from './Decorations';

export function Footer() {
  return (
    <footer className="border-t border-[#ABB2BF] py-8">
      <div className="mx-auto max-w-[1024px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 text-base font-bold text-white">
                <BrandMark className="h-4 w-4 text-white" />
                {PROFILE.handle}
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-sm text-[#ABB2BF] transition hover:text-white"
              >
                {PROFILE.email}
              </a>
            </div>
            <p className="text-sm text-white">
              Full Stack, Backend &amp; AI/ML Developer
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-xl font-medium text-white">Media</h3>
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-[#ABB2BF] transition hover:text-white"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="text-[#ABB2BF] transition hover:text-white"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-[#ABB2BF]">
          &copy; Copyright 2026. {PROFILE.name}
        </p>
      </div>
    </footer>
  );
}
