import { WORK } from "@/lib/work";
import WorkEntry from "./WorkEntry";

export default function Work() {
  return (
    <section id="work" aria-label="Work" className="container-portfolio">
      <h2 className="sr-only">Work</h2>
      {WORK.map((item) => (
        <WorkEntry key={item.slug} item={item} />
      ))}
    </section>
  );
}
