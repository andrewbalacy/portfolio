import type { Metadata } from "next";
import BackgroundList from "@/components/background/BackgroundList";
import Intro from "@/components/intro/Intro";
import ProjectList from "@/components/projects/ProjectList";
import Footer from "@/components/shared/Footer";
import Section from "@/components/shared/Section";
import { EDUCATION, EXPERIENCE } from "@/lib/background";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="container-portfolio pb-12 pt-14 text-body sm:pt-20">
      <main className="space-y-14 sm:space-y-16">
        <Intro />
        <Section id="projects" title="Projects">
          <ProjectList />
        </Section>
        <Section id="experience" title="Experience">
          <BackgroundList entries={EXPERIENCE} />
        </Section>
        <Section id="education" title="Education &amp; certifications">
          <BackgroundList entries={EDUCATION} />
        </Section>
      </main>
      <Footer />
    </div>
  );
}
