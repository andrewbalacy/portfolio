import BackgroundList from "@/components/background/BackgroundList";
import Intro from "@/components/intro/Intro";
import ProjectList from "@/components/projects/ProjectList";
import Footer from "@/components/shared/Footer";
import Section from "@/components/shared/Section";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from "@/lib/background";

export default function Home() {
  return (
    <div className="container-portfolio pb-12 pt-16 sm:pt-24">
      <main className="space-y-16 sm:space-y-20">
        <Intro />
        <Section id="projects" title="Selected projects">
          <ProjectList />
        </Section>
        <Section id="experience" title="Experience">
          <BackgroundList entries={EXPERIENCE} />
        </Section>
        <Section id="education" title="Education">
          <BackgroundList entries={EDUCATION} />
        </Section>
        <Section id="certifications" title="Certifications">
          <p className="text-foreground">Anthropic, June 2026</p>
          <ul className="mt-1 text-muted">
            {CERTIFICATIONS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
