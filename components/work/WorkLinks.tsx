import type { WorkItem } from "@/lib/work";
import TextLink from "@/components/shared/TextLink";

export default function WorkLinks({ item }: { item: WorkItem }) {
  return item.links.map(({ label, href }) => (
    <TextLink key={href} href={href} label={`${item.name} ${label.toLowerCase()}`}>
      {label}
    </TextLink>
  ));
}
