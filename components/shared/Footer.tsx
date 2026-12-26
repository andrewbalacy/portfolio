import Companion from "@/components/companions/Companion";
import { COMPANIONS } from "@/lib/companions";
import { SIGNATURE } from "@/lib/site";
import ChicagoClock from "./ChicagoClock";

/** The rule at the top draws itself the way the signature describes. */
export default function Footer() {
  return (
    <footer className="mt-16 text-sm text-muted">
      <div aria-hidden="true" className="slow-rule h-px bg-subtle" />
      <div className="mt-8 flex items-center gap-2.5">
        <ChicagoClock />
        <div className="flex gap-1">
          {COMPANIONS.map(({ id, name }) => (
            <Companion key={id} id={id} name={name} />
          ))}
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between gap-6">
        <p>{SIGNATURE}</p>
        {/* A generated text file, so a plain link rather than client navigation. */}
        <a
          href="/index.md"
          className="focus-ring py-1.5 underline decoration-subtle underline-offset-4 transition-colors hover:text-foreground"
        >
          index.md
        </a>
      </div>
    </footer>
  );
}
