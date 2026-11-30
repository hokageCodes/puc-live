import HeroSection from "../components/sections/HeroSection";
import AboutSection from "../components/sections/AboutSection";
import ValuesSection from "../components/sections/ValueSection";
import PracticeAreasSection from "../components/sections/OurPracticeAreas";
import TeamSection from "../components/sections/TeamSection";

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />
      <AboutSection />
      <ValuesSection />
      <PracticeAreasSection />
      <TeamSection />
    </main>
  );
}
