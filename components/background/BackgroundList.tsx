import type { BackgroundEntry } from "@/lib/background";
import OrganizationIcon from "./OrganizationIcon";

export default function BackgroundList({ entries }: { entries: BackgroundEntry[] }) {
  return (
    <ul className="space-y-6">
      {entries.map(({ organization, place, role, period, detail }) => (
        <li key={`${place} ${role}`} className="flex gap-4">
          {/* Centers the icon on the first two lines, as in the project list. */}
          <div className="mt-0.5 shrink-0">
            <OrganizationIcon id={organization} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap justify-between gap-x-6">
              <h3 className="font-medium text-foreground">{place}</h3>
              <p className="text-sm leading-6 text-muted">{period}</p>
            </div>
            <p className="text-sm text-muted">{role}</p>
            {detail && (
              <p className="mt-1.5 text-pretty text-sm leading-relaxed text-muted">
                {detail}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
