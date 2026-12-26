import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import Tooltip from "@/components/shared/Tooltip";
import { linkProps } from "@/lib/links";
import { CONTACT_LINKS } from "@/lib/site";

/** Links listed here show only their icon. Any other link shows its label. */
const ICONS: Record<string, React.ComponentType<{ size: number; strokeWidth: number }>> = {
  Email: Mail,
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
};

const FADE = "transition-opacity group-hover:opacity-60";

export default function ContactLinks() {
  return (
    // The offset lines the first icon up with the column, not its press area.
    <ul className="-ml-2.5 mt-4 flex items-center text-foreground">
      {CONTACT_LINKS.map(({ label, href }) => {
        const Icon = ICONS[label];

        return (
          <li key={label}>
            <a
              {...linkProps(href, label)}
              className="focus-ring group relative flex h-9 items-center px-2.5"
            >
              {Icon ? (
                <>
                  <span className={FADE}>
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <Tooltip className="top-full">{label}</Tooltip>
                </>
              ) : (
                <span className={`flex items-center gap-1 ${FADE}`}>
                  {label}
                  <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.8} />
                </span>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
