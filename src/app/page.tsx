import { AboutSection } from '@/components/AboutSection';
import { JotFormChat } from '@/components/JotFormChat';
import { Ambient3DCanvas } from '@/components/Ambient3DCanvas';
import { ContactSection } from '@/components/ContactSection';
import { CustomCursor } from '@/components/CustomCursor';
import { GitHubSection } from '@/components/GitHubSection';
import { HeroSection } from '@/components/HeroSection';
import { Navbar } from '@/components/Navbar';
import { PortfolioShell } from '@/components/PortfolioShell';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ScrollProgress } from '@/components/ScrollProgress';
import { SkillsSection } from '@/components/SkillsSection';
import { ZoomSection } from '@/components/ZoomSection';

export default function HomePage() {
  return (
    <PortfolioShell>
      <ScrollProgress />
      <Ambient3DCanvas />
      <CustomCursor />
      <Navbar />
      <main id="main" className="relative z-10 overflow-x-clip">
        <ZoomSection isFirst>
          <HeroSection />
        </ZoomSection>
        <ZoomSection>
          <AboutSection />
        </ZoomSection>
        <ZoomSection>
          <SkillsSection />
        </ZoomSection>
        <ZoomSection>
          <ProjectsSection />
        </ZoomSection>
        <ZoomSection>
          <GitHubSection />
        </ZoomSection>
        <ZoomSection>
          <ContactSection />
        </ZoomSection>
      </main>
      <JotFormChat />
    </PortfolioShell>
  );
}
