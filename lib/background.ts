export type OrganizationId =
  | "printr-labs"
  | "ibji"
  | "athletico"
  | "clearbrook"
  | "uic"
  | "anthropic";

export interface BackgroundEntry {
  organization: OrganizationId;
  place: string;
  role: string;
  period: string;
  detail?: string;
}

/** Facts come from the approved resume. Newest first. */
export const EXPERIENCE: BackgroundEntry[] = [
  {
    organization: "printr-labs",
    place: "printr labs.",
    role: "Founder",
    period: "Dec 2026 – present",
    detail:
      "I run a one-person digital agency focused on helping local service businesses improve their digital presence and customer workflows. My responsibilities span requirements gathering, AI-assisted development, testing, deployment and business development.",
  },
  {
    organization: "ibji",
    place: "Illinois Bone & Joint Institute",
    role: "Medical Assistant",
    period: "Feb 2025 – present",
    detail:
      "In a walk-in orthopedic clinic, I manage provider queues of 35 to 40 encounters on a typical day. I have trained at least three medical assistants in Epic and clinic workflows, and I started a workflow assessment that led management to make some of the changes I recommended.",
  },
  {
    organization: "athletico",
    place: "Athletico",
    role: "Rehabilitation Aide",
    period: "Mar 2023 – Feb 2025",
  },
  {
    organization: "clearbrook",
    place: "Clearbrook",
    role: "Direct Support Professional",
    period: "Dec 2020 – Feb 2023",
  },
];

export const EDUCATION: BackgroundEntry[] = [
  {
    organization: "uic",
    place: "University of Illinois Chicago",
    role: "M.S. Health Informatics",
    period: "Expected May 2028",
    detail: "Health Data Science concentration. GPA 4.0/4.0.",
  },
  {
    organization: "uic",
    place: "University of Illinois Chicago",
    role: "B.S. Kinesiology",
    period: "Dec 2024",
  },
  {
    organization: "anthropic",
    place: "Anthropic",
    role: "Course certifications",
    period: "Jun 2026",
    detail:
      "Claude Code in Action, AI Fluency: Framework & Foundations, Claude Code 101 and Claude 101.",
  },
];
