import type { BackgroundEntry } from "@/lib/background";

export default function BackgroundList({ entries }: { entries: BackgroundEntry[] }) {
  return (
    <ul className="space-y-6">
      {entries.map(({ place, role, period, detail }) => (
        <li key={`${place} ${role}`}>
          <div className="flex flex-wrap justify-between gap-x-6">
            <h3 className="font-medium text-foreground">{place}</h3>
            <p className="text-sm leading-6 text-muted">{period}</p>
          </div>
          <p className="text-muted">{role}</p>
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
