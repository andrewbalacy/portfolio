import { EDUCATION, EXPERIENCE, type BackgroundEntry } from "./background";
import { COMPANIONS } from "./companions";
import {
  CONTACT_LINKS,
  INTRO,
  LOCATION,
  PRINTR_LABS_HREF,
  RESUME_HREF,
  SITE_URL,
} from "./site";
import { CURRENT_WORK, WORK, type WorkItem } from "./work";

/**
 * Plain-text versions of the site, built from the same content the pages use.
 * Anything added to lib/work.ts, lib/background.ts or lib/site.ts is public.
 */

const absolute = (href: string) =>
  href.startsWith("/") ? `${SITE_URL}${href}` : href;

const link = (label: string, href: string) => `[${label}](${absolute(href)})`;

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

const join = (blocks: (string | false | undefined)[]) =>
  blocks.filter(Boolean).join("\n\n");

const CONTACT = list(CONTACT_LINKS.map(({ label, href }) => link(label, href)));

function projectSection(item: WorkItem) {
  const { name, slug, flow, code } = item;

  return join([
    `### ${name}`,
    `${item.tagline}. Status: ${item.stage.toLowerCase()}.`,
    item.summary,
    list([
      link("Project page", `/work/${slug}`),
      ...item.links.map(({ label, href }) => link(label, href)),
    ]),
    `#### Problem\n\n${item.problem}`,
    item.motivation && `#### Motivation\n\n${item.motivation}`,
    `#### Approach\n\n${item.approach}`,
    `#### ${item.headings?.architecture ?? "Architecture"}\n\n${item.architecture}`,
    `Built with ${item.stack.join(", ")}.`,
    flow &&
      `${flow.label}:\n\n${flow.steps
        .map((step, index) => `${index + 1}. ${step.name}: ${step.detail}`)
        .join("\n")}`,
    code && `${code.label}:\n\n\`\`\`python\n${code.source}\n\`\`\``,
    `#### My part\n\n${item.myPart.join("\n\n")}`,
    `#### AI’s part\n\n${item.aiPart}`,
    `#### ${item.headings?.results ?? "Results"}\n\n${list(item.results)}`,
    `#### Limits\n\n${list(item.limits)}`,
    item.futureResearch &&
      `#### Future research\n\n${list(item.futureResearch)}`,
    item.screenshots.length > 0 &&
      `#### Screenshots\n\n${list(
        item.screenshots.map(({ alt, src }) => link(alt, src)),
      )}`,
  ]);
}

function backgroundSection({ place, role, period, detail }: BackgroundEntry) {
  return join([`### ${place}`, `${role}, ${period}`, detail]);
}

/** The whole portfolio, served at /index.md. */
export function portfolioMarkdown() {
  return `${join([
    "# Andrew Balacy",
    INTRO,
    `Currently building ${link(CURRENT_WORK.name, PRINTR_LABS_HREF)}`,
    CONTACT,
    "## PROJECTS",
    ...WORK.map(projectSection),
    "## EXPERIENCE",
    ...EXPERIENCE.map(backgroundSection),
    "## EDUCATION & CERTIFICATIONS",
    ...EDUCATION.map(backgroundSection),
    "---",
    `${LOCATION}, with ${COMPANIONS.map(({ name, breed }) => `${name} (${breed})`).join(" and ")}.`,
  ])}\n`;
}

/** A short guide for AI systems, served at /llms.txt. See https://llmstxt.org. */
export function llmsText() {
  return `${join([
    "# Andrew Balacy",
    `> ${INTRO}`,
    "Each project states what Andrew did, what AI did, the results and the limits. Please keep those limits when summarizing.",
    `## Portfolio\n\n${list([
      `${link("Full portfolio in Markdown", "/index.md")}: projects, experience, education and certifications`,
      `${link("Homepage", "/")}: the same content as a web page`,
      `${link("Resume", RESUME_HREF)}: PDF`,
    ])}`,
    `## Projects\n\n${list(
      WORK.map(
        ({ name, slug, summary }) => `${link(name, `/work/${slug}`)}: ${summary}`,
      ),
    )}`,
    `## Project resources\n\n${list(
      WORK.flatMap(({ name, links }) =>
        links.map(({ label, href }) => link(`${name} ${label.toLowerCase()}`, href)),
      ),
    )}`,
  ])}\n`;
}

/** Served as plain text so browsers show it instead of downloading it. */
export function plainText(body: string) {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
