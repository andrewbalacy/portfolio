export interface BackgroundEntry {
  period: string;
  title: string;
  place: string;
  points: string[];
}

/** Oldest first, so the section reads as a progression. Facts come from the resume. */
export const BACKGROUND: BackgroundEntry[] = [
  {
    period: "Dec 2020 – Feb 2023",
    title: "Direct Support Professional",
    place: "Clearbrook",
    points: [],
  },
  {
    period: "Mar 2023 – Feb 2025",
    title: "Rehabilitation Aide",
    place: "Athletico",
    points: [],
  },
  {
    period: "Dec 2024",
    title: "B.S. Kinesiology",
    place: "University of Illinois Chicago",
    points: [],
  },
  {
    period: "Feb 2025 – present",
    title: "Medical Assistant, OrthoAccess Walk-In Clinic",
    place: "Illinois Bone & Joint Institute",
    points: [
      "I manage multiple provider queues, typically 35 to 40 encounters a day, with Epic documentation, orders and imaging.",
      "I have trained at least three medical assistants and built standardized Epic documentation templates.",
      "I started a workflow assessment using process mapping and root-cause analysis. Management put some of the recommendations in place.",
    ],
  },
  {
    period: "Expected May 2028",
    title: "M.S. Health Informatics, part-time",
    place: "University of Illinois Chicago",
    points: ["Health Data Science concentration. Current GPA 4.0/4.0."],
  },
  {
    period: "Dec 2026 – present",
    title: "Founder",
    place: "printr labs.",
    points: [
      "I run a one-person digital agency, from requirements and testing to production deploys and calls to local shops.",
    ],
  },
];

export const CERTIFICATIONS = [
  "Claude Code in Action",
  "AI Fluency: Framework & Foundations",
  "Claude Code 101",
  "Claude 101",
];
