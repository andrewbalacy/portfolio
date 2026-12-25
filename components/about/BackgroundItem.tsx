import type { BackgroundEntry } from "@/lib/background";

export default function BackgroundItem({ entry }: { entry: BackgroundEntry }) {
  return (
    <li className="grid gap-x-16 gap-y-2 border-t border-border py-6 md:grid-cols-[1fr_2fr]">
      <p className="tabular-nums text-muted">{entry.period}</p>
      <div className="max-w-2xl">
        <h3 className="font-medium text-foreground">{entry.title}</h3>
        <p className="text-muted">{entry.place}</p>
        {entry.points.length > 0 && (
          <ul className="mt-3 space-y-2 leading-relaxed text-muted">
            {entry.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
