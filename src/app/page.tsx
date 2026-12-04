import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { LabSection } from "@/components/sections/LabSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CapabilitiesSection />
        <ProjectsSection />
        <ApproachSection />
        <TechnologySection />
        <LabSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
