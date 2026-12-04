import AboutMeSection from "@/components/sections/aboutmeSection";
import ProjectSection from "@/components/sections/projectSection";
import WelcomeSection from "@/components/sections/welcomeSection";
import WritingSection from "@/components/sections/writingSection";
import { SkillsMarquee } from "@/components/skills";

export default function Home() {
  return (
    <main>
      <WelcomeSection />

      <SkillsMarquee />

      <ProjectSection />

      <AboutMeSection />

      <WritingSection />
    </main>
  );
}
