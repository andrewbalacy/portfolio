export interface WorkItem {
  id: string;
  name: string;
  status: string;
  problem: string;
  built: string;
  limits: string;
  details: { label: string; text: string }[];
  links: { label: string; href: string }[];
}

/** Homepage projects, most relevant first. Every number here needs a source in the repo it describes. */
export const WORK: WorkItem[] = [
  {
    id: "printr-labs",
    name: "printr labs.",
    status: "Founder, since December 2026",
    problem:
      "Local service businesses lose work when a request arrives while the owner is busy with a job.",
    built:
      "A one-person agency, its website, and an inquiry pipeline that turns a form submission into a CRM record, an owner alert and a confirmation email.",
    limits:
      "Early stage, with no client results to report. The brands on its Work page are fictional concepts.",
    details: [
      {
        label: "Architecture",
        text: "A Next.js site on Cloudflare, a Worker with a D1 database for intake, and Apps Script writing to the CRM.",
      },
      {
        label: "My part",
        text: "I set the requirements, run acceptance tests, approve every merge and deploy to production myself.",
      },
      {
        label: "AI assistance",
        text: "Claude Code writes most of the code. Claude, ChatGPT and Grok agents have separate roles, and nothing is sent, spent or deployed without my approval.",
      },
      {
        label: "Checked",
        text: "243 automated tests passed in December 2026, and the inquiry path was tested live from form to inbox.",
      },
    ],
    links: [{ label: "Website", href: "https://printrlabs.io" }],
  },
  {
    id: "advisor-brief",
    name: "Advisor Brief",
    status: "Prototype",
    problem:
      "Preparing for a client meeting means turning scattered profile details into a few useful talking points.",
    built:
      "A short Python script that uses the Claude API to draft a pre-meeting brief and three follow-up questions.",
    limits:
      "It uses one made-up client profile. It has no tool use, output checks or automated tests yet.",
    details: [
      {
        label: "Architecture",
        text: "One Python file makes two Claude API calls, one for the brief and one for the questions.",
      },
      {
        label: "My part",
        text: "I chose the use case, the profile fields and the prompts.",
      },
      {
        label: "AI assistance",
        text: "Claude writes the brief and the questions each time the script runs.",
      },
    ],
    links: [
      { label: "Source", href: "https://github.com/andrewbalacy/advisor-brief" },
    ],
  },
  {
    id: "orthointake-summary",
    name: "OrthoIntake",
    status: "Educational prototype, synthetic patients",
    problem:
      "Before an orthopedic visit, the useful history is in the chart but spread across many records.",
    built:
      "A pre-visit summary that reads standard FHIR health records and brings the relevant history to the front.",
    limits:
      "It is not a medical device and has never been used with real patients. It reads a public test server without a sign-in.",
    details: [
      {
        label: "Architecture",
        text: "Next.js server components read Patient, Encounter, Condition and AllergyIntolerance records from a FHIR R4 sandbox.",
      },
      {
        label: "My part",
        text: "I defined the intake workflow from my work as a medical assistant and decided what the summary should show.",
      },
      { label: "AI assistance", text: "Built with Claude Code." },
      {
        label: "Checked",
        text: "Regression tests cover documented, missing and failed allergy records, so missing data is never shown as “no known allergies”.",
      },
    ],
    links: [
      { label: "Demo", href: "https://ortho-intake.vercel.app/" },
      { label: "Source", href: "https://github.com/andrewbalacy/ortho-intake" },
    ],
  },
  {
    id: "glacier",
    name: "Glacier",
    status: "In development",
    problem:
      "Market dashboards rarely show how fresh or complete the data behind them is.",
    built:
      "A pipeline and dashboard for Bitcoin, Ethereum and Solana prices that also reports its own gaps and delays.",
    limits:
      "The code is private. I will link the public site once its live data is verified. It does not trade or give investment advice.",
    details: [
      {
        label: "Architecture",
        text: "A FastAPI service collects public Kraken data into PostgreSQL. A Next.js site reads it through signed requests.",
      },
      {
        label: "My part",
        text: "I set the scope, the data rules and the release checks.",
      },
      { label: "AI assistance", text: "Built with Claude Code." },
      {
        label: "Checked",
        text: "58 API tests passed in December 2026. A local run loaded 720 days of prices per asset with no gaps.",
      },
    ],
    links: [],
  },
  {
    id: "slate-summary",
    name: "Slate",
    status: "Working demo, sample data",
    problem: "Task lists track what to do but ignore how much energy is left to do it.",
    built:
      "A daily planner that turns energy, workload and time limits into a plan and explains each decision.",
    limits:
      "The recommendations come from fixed rules, not an AI model. Data stays in the browser, and there are no automated tests.",
    details: [
      {
        label: "Architecture",
        text: "A Next.js and TypeScript app with the rules kept separate from the interface.",
      },
      {
        label: "My part",
        text: "I designed the capacity model, the rules and the product direction.",
      },
      { label: "AI assistance", text: "Built with Claude Code." },
    ],
    links: [
      { label: "Demo", href: "https://slate-xi-vert.vercel.app/?demo=true" },
      { label: "Source", href: "https://github.com/andrewbalacy/slate" },
    ],
  },
];
