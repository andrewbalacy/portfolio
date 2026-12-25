import { BACKGROUND, CERTIFICATIONS } from "@/lib/background";
import BackgroundItem from "./BackgroundItem";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="container-portfolio border-t border-border py-20 md:py-28"
    >
      <h2
        id="about-heading"
        className="max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-heading text-foreground sm:text-4xl"
      >
        Before I learned how to build software, I learned what was worth
        building.
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        I have worked in care settings since 2020. That is where I learned to
        follow a workflow, train the people who use it and find where it breaks.
        Graduate school and my own projects are how I learned to build for it.
      </p>

      <ol className="mt-14 border-b border-border">
        {BACKGROUND.map((entry) => (
          <BackgroundItem key={`${entry.place} ${entry.title}`} entry={entry} />
        ))}
      </ol>

      <div className="mt-14 grid gap-x-16 gap-y-3 md:grid-cols-[1fr_2fr]">
        <h3 className="font-medium text-foreground">
          Anthropic course certificates
          <span className="block font-normal text-muted">June 2026</span>
        </h3>
        <ul className="space-y-1 leading-relaxed text-muted">
          {CERTIFICATIONS.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
