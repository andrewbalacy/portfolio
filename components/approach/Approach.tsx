const PARTS = [
  {
    title: "What I decide",
    body: "I set the requirements and the acceptance tests. I choose what gets merged and what goes live.",
  },
  {
    title: "What AI does",
    body: "Claude Code does most of the implementation. In my agency, other agents have defined roles and hand work over in writing.",
  },
  {
    title: "Where it stops",
    body: "I limit what an outside agent can reach. Nothing is sent, spent or deployed without my approval.",
  },
];

export default function Approach() {
  return (
    <section
      aria-labelledby="approach"
      className="container-portfolio border-t border-border py-20 md:py-28"
    >
      <h2
        id="approach"
        className="text-3xl font-semibold tracking-heading text-foreground sm:text-4xl"
      >
        How I work with AI
      </h2>
      <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-3">
        {PARTS.map(({ title, body }) => (
          <div key={title}>
            <h3 className="font-medium text-foreground">{title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-muted">This site was built the same way.</p>
    </section>
  );
}
