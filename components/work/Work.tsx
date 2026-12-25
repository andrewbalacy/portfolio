import { WORK } from "@/lib/work";
import WorkEntry from "./WorkEntry";

export default function Work() {
  return (
    <section id="work" aria-label="Work" className="relative snap-section">
      <div className="container-portfolio py-20 md:py-28">
        <h2 className="text-[13px] font-medium uppercase tracking-[0.24em] text-muted">
          Work
        </h2>
        <p className="mt-8 max-w-2xl text-xl leading-snug text-muted">
          What each project does, who did what, and where it falls short.
        </p>
        <div className="mt-10 border-b border-border md:mt-14">
          {WORK.map((item) => (
            <WorkEntry key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
