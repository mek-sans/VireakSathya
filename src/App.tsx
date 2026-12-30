import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { SocialRail } from './components/Decorations';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InterestsSection } from './components/InterestsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { QuoteSection } from './components/QuoteSection';
import { ScrollFade } from './components/ScrollFade';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#282C33] text-[#ABB2BF]">
      <SocialRail />

      <main className="mx-auto max-w-[1024px] px-4 sm:px-6">
        <ScrollFade>
          <HeroSection />
        </ScrollFade>
        <ScrollFade delay={60}>
          <QuoteSection />
        </ScrollFade>
        <ScrollFade>
          <ProjectsSection />
        </ScrollFade>
        <ScrollFade>
          <ExperienceSection />
        </ScrollFade>
        <ScrollFade>
          <SkillsSection />
        </ScrollFade>
        <ScrollFade>
          <AboutSection />
        </ScrollFade>
        <ScrollFade>
          <InterestsSection />
        </ScrollFade>
        <ScrollFade>
          <ContactSection />
        </ScrollFade>
      </main>

      <ScrollFade>
        <Footer />
      </ScrollFade>
    </div>
  );
}
