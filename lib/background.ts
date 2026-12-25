export interface BackgroundEntry {
  title: string;
  place: string;
  period: string;
  detail?: string;
}

/** Facts come from the approved resume. Newest first. */
export const EXPERIENCE: BackgroundEntry[] = [
  {
    title: "Founder",
    place: "printr labs.",
    period: "Dec 2026 – present",
    detail:
      "I run a one-person agency, from requirements and testing to production deploys and calls to local shops.",
  },
  {
    title: "Medical Assistant",
    place: "Illinois Bone & Joint Institute",
    period: "Feb 2025 – present",
    detail:
      "In a walk-in orthopedic clinic, I manage provider queues of 35 to 40 encounters on a typical day. I have trained at least three medical assistants in Epic and clinic workflows, and I started a workflow assessment that led management to make some of the changes I recommended.",
  },
  {
    title: "Rehabilitation Aide",
    place: "Athletico",
    period: "Mar 2023 – Feb 2025",
  },
  {
    title: "Direct Support Professional",
    place: "Clearbrook",
    period: "Dec 2020 – Feb 2023",
  },
];

export const EDUCATION: BackgroundEntry[] = [
  {
    title: "M.S. Health Informatics",
    place: "University of Illinois Chicago",
    period: "Expected May 2028",
    detail: "Part-time, Health Data Science concentration. GPA 4.0/4.0.",
  },
  {
    title: "B.S. Kinesiology",
    place: "University of Illinois Chicago",
    period: "Dec 2024",
  },
];

export const CERTIFICATIONS = [
  "Claude Code in Action",
  "AI Fluency: Framework & Foundations",
  "Claude Code 101",
  "Claude 101",
];
