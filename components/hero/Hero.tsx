import HeroActions from "./HeroActions";

const ROLES = [
  {
    name: "Health informatics",
    detail:
      "M.S. student at UIC with a Health Data Science concentration and a 4.0 GPA.",
  },
  {
    name: "printr labs.",
    detail:
      "Founder of a one-person digital agency for local service businesses.",
  },
  {
    name: "Applied AI",
    detail:
      "Claude API tools and agent workflows that wait for a person’s approval.",
  },
];

export default function Hero() {
  return (
    <section
      aria-labelledby="intro"
      className="container-portfolio pb-20 pt-32 md:pb-28 md:pt-44"
    >
      <h1
        id="intro"
        className="max-w-4xl text-balance text-4xl font-semibold leading-[1.1] tracking-display text-foreground sm:text-6xl lg:text-7xl"
      >
        I use AI to build practical software for real workflows.
      </h1>
      <p className="animate-fade-up mt-8 max-w-2xl text-lg leading-relaxed text-muted">
        I’m Andrew Balacy. I started in patient care and still work in an
        orthopedic clinic. When I find a problem worth solving, I learn the
        technology it needs and build a working version.
      </p>
      <HeroActions />

      <dl className="animate-fade-up mt-16 grid gap-x-12 border-t border-border [animation-delay:160ms] md:mt-24 md:grid-cols-3">
        {ROLES.map(({ name, detail }) => (
          <div
            key={name}
            className="border-b border-border py-5 md:border-b-0 md:py-6"
          >
            <dt className="font-medium text-foreground">{name}</dt>
            <dd className="mt-1 leading-relaxed text-muted">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
