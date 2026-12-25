import type { BackgroundEntry } from "@/lib/background";

export default function BackgroundList({ entries }: { entries: BackgroundEntry[] }) {
  return (
    <ul className="space-y-6">
      {entries.map(({ title, place, period, detail }) => (
        <li key={`${title} ${place}`}>
          <div className="flex flex-wrap justify-between gap-x-6">
            <h3 className="font-medium text-foreground">{title}</h3>
            <p className="text-sm leading-6 text-muted">{period}</p>
          </div>
          <p className="text-muted">{place}</p>
          {detail && (
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
              {detail}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
