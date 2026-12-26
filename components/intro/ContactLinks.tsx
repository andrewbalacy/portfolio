import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import Tooltip from "@/components/shared/Tooltip";
import { linkProps } from "@/lib/links";
import { CONTACT_LINKS } from "@/lib/site";

/** Links listed here show only their icon. Any other link shows its label. */
const ICONS: Record<string, React.ComponentType<{ size: number }>> = {
  Email: Mail,
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
};

export default function ContactLinks() {
  return (
    // The offset lines the first icon up with the name, not its press area.
    <ul className="-ml-1.75 flex items-center text-caption text-muted">
      {CONTACT_LINKS.map(({ label, href }) => {
        const Icon = ICONS[label];

        return (
          <li key={label}>
            <a
              {...linkProps(href, label)}
              className="focus-ring group relative flex h-6 items-center gap-1 whitespace-nowrap px-1.75 transition-colors hover:text-foreground"
            >
              {Icon ? (
                <>
                  <Icon size={15} />
                  <Tooltip className="top-full mt-1">{label}</Tooltip>
                </>
              ) : (
                <>
                  {label}
                  <ArrowUpRight aria-hidden="true" size={14} />
                </>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
