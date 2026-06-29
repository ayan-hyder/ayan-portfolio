import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { EducationSection } from "@/components/education-section";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { Navbar } from "@/components/navbar";
import { Particles } from "@/components/particles";
import { ProjectsSection } from "@/components/projects-section";
import { SkillsSection } from "@/components/skills-section";
import { Spotlight } from "@/components/spotlight";

export default function Home() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-black">
      <Spotlight />
      <Particles />
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_18%_8%,rgba(59,130,246,0.18),transparent_34rem),radial-gradient(circle_at_84%_14%,rgba(34,211,238,0.08),transparent_30rem),radial-gradient(circle_at_50%_80%,rgba(59,130,246,0.08),transparent_34rem),linear-gradient(180deg,#000000_0%,#020617_44%,#000000_100%)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30 [mask-image:radial-gradient(circle_at_center,black,transparent_76%)]" />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
