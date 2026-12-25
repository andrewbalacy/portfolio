export interface FlowStep {
  name: string;
  detail: string;
}

export type Exhibit =
  | { kind: "flow"; label: string; steps: FlowStep[] }
  | { kind: "code"; label: string; code: string }
  | {
      kind: "image";
      label: string;
      src: string;
      alt: string;
      width: number;
      height: number;
    };

export interface WorkItem {
  slug: string;
  name: string;
  field: string;
  status: string;
  summary: string;
  /** Two or three facts for the homepage. */
  proof: string[];
  exhibit: Exhibit;
  problem: string;
  approach: string;
  architecture: string;
  stack: string[];
  myPart: string;
  aiPart: string;
  results: string[];
  limits: string[];
  links: { label: string; href: string }[];
}

/** Homepage order. Every number here needs a source in the resume or the repo it describes. */
export const WORK: WorkItem[] = [
  {
    slug: "printr-labs",
    name: "printr labs.",
    field: "Applied AI and business systems",
    status: "Founder, since December 2026",
    summary:
      "A one-person digital agency for local service businesses. I run it with a team of AI agents and built the inquiry system behind it.",
    proof: [
      "Live inquiry pipeline, tested from form to inbox",
      "37 merged pull requests and 243 passing automated tests",
      "Early stage, with no client results to report yet",
    ],
    exhibit: {
      kind: "flow",
      label: "What happens to an inquiry",
      steps: [
        { name: "Website form", detail: "Next.js on Cloudflare" },
        { name: "Intake", detail: "A Worker with a D1 database" },
        { name: "Sync", detail: "Apps Script writes to the CRM" },
        {
          name: "Follow-up",
          detail: "CRM record, owner alert and confirmation email",
        },
      ],
    },
    problem:
      "Local service businesses lose work when a request arrives while the owner is busy with a job.",
    approach:
      "I started with the agency’s own inquiries. The website form creates a CRM record, alerts the owner and confirms to the sender. Three concept projects then show how the same thinking fits a heating company, a barber shop and a gym.",
    architecture:
      "A Next.js site runs on Cloudflare. A Worker with a D1 database handles intake, and Apps Script writes to the CRM.",
    stack: [
      "TypeScript",
      "Next.js",
      "Cloudflare Workers",
      "D1",
      "Apps Script",
    ],
    myPart:
      "I set the requirements, run acceptance tests, approve every merge and deploy to production myself. I also define each agent’s role and what it can reach.",
    aiPart:
      "Claude Code writes most of the code. Claude, ChatGPT and Grok agents have separate roles and written handoffs. Nothing is sent, spent or deployed without my approval.",
    results: [
      "The inquiry path was tested live, end to end.",
      "37 pull requests merged, and 243 automated tests passing across the code audited in December 2026.",
      "I gave an outside agent view-only access to one folder and confirmed the limit with five live checks. I then revoked the access and verified it was gone.",
    ],
    limits: [
      "The agency is new and has no client results to report.",
      "Evervorn, FORME and STRIDE, the brands on its Work page, are fictional concepts.",
      "The code is private, so the pull request and test counts can’t be checked from outside.",
    ],
    links: [{ label: "Website", href: "https://printrlabs.io" }],
  },
  {
    slug: "advisor-brief",
    name: "Advisor Brief",
    field: "Claude API integration",
    status: "Prototype",
    summary:
      "A small Python tool that turns a client profile into a pre-meeting brief and three follow-up questions.",
    proof: [
      "Two focused Claude API calls, one per document",
      "The full source is one short, public file",
    ],
    exhibit: {
      kind: "code",
      label: "From advisor_brief.py",
      code: `message = client.messages.create(
    model="claude-sonnet-4-6",
    max_tokens=512,
    messages=[{"role": "user", "content": prompt}]
)

return message.content[0].text`,
    },
    problem:
      "Preparing for a client meeting means turning scattered profile details into a few useful talking points.",
    approach:
      "The script takes structured client details: age, risk tolerance, goals and portfolio value. One prompt asks for a short brief with talking points. A second asks for three questions the advisor should raise.",
    architecture:
      "One Python file makes two Claude API calls, one for the brief and one for the questions, and prints both.",
    stack: ["Python", "Anthropic API"],
    myPart: "I chose the use case, the profile fields and the prompts.",
    aiPart:
      "Claude writes the brief and the questions each time the script runs.",
    results: [
      "A working feasibility test. I have not measured the quality of its output.",
    ],
    limits: [
      "It uses one made-up client profile.",
      "It has no tool use, output checks or automated tests.",
      "It drafts preparation notes for an advisor. It does not give financial advice.",
    ],
    links: [
      { label: "Source", href: "https://github.com/andrewbalacy/advisor-brief" },
    ],
  },
  {
    slug: "orthointake",
    name: "OrthoIntake",
    field: "Health informatics and FHIR",
    status: "Educational prototype, synthetic patients",
    summary:
      "A pre-visit summary for a walk-in orthopedic clinic, modeled on the intake work I do as a medical assistant.",
    proof: [
      "Reads a live FHIR R4 API with synthetic patients",
      "Flags orthopedic history with a scoring rule you can read",
      "Educational only, not for clinical decisions",
    ],
    exhibit: {
      kind: "image",
      label: "Intake briefing for a synthetic patient",
      src: "/projects/orthointake/intake-briefing.png",
      alt: "OrthoIntake showing a synthetic patient’s visit type, active conditions and a three-line pre-intake briefing. Patients with orthopedic history are tagged in the list.",
      width: 1880,
      height: 1085,
    },
    problem:
      "Before an orthopedic visit, the useful history is in the chart but spread across many screens.",
    approach:
      "The app follows the order of a walk-in front desk: a waiting-room list, one chart per patient and a short briefing. A separate view shows the raw FHIR data beside what the app took from it.",
    architecture:
      "Next.js server components read Patient, Encounter, Condition and AllergyIntolerance records from the public SMART Health IT sandbox. Relevance is a list of weighted terms: a fracture counts for 3, arthritis for 2 and a mention of a knee for 1.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "FHIR R4"],
    myPart:
      "I defined the intake workflow from my clinic work and decided what the summary should show.",
    aiPart: "Built with Claude Code.",
    results: [
      "Missing allergy data is never shown as “no known allergies”. A documented negative, an empty record and a failed request each read differently.",
      "13 regression tests cover those allergy rules, and all pass.",
      "Two views disagreed about a patient’s most recent encounter. I traced it to different record sets and fixed it with shared logic.",
    ],
    limits: [
      "It is not a medical device, does not support clinical decisions and has never been used with real patients.",
      "Conditions and encounters do not yet separate missing data from a failed request.",
      "The encounter count in the briefing can differ from the count on the summary card.",
    ],
    links: [
      { label: "Demo", href: "https://ortho-intake.vercel.app/" },
      { label: "Source", href: "https://github.com/andrewbalacy/ortho-intake" },
    ],
  },
  {
    slug: "glacier",
    name: "Glacier",
    field: "Financial data engineering",
    status: "In development, private code",
    summary:
      "A data pipeline and dashboard for Bitcoin, Ethereum and Solana prices that also reports its own gaps and delays.",
    proof: [
      "720 days of gap-free daily prices for each of three assets",
      "8 REST endpoints, with 58 passing API tests",
      "98% to 100% test coverage of the core analytics modules",
    ],
    exhibit: {
      kind: "flow",
      label: "How a price reaches the dashboard",
      steps: [
        { name: "Public Kraken data", detail: "Polled every 60 seconds" },
        { name: "FastAPI service", detail: "Backfills history and collects updates" },
        { name: "PostgreSQL", detail: "No duplicate candles on repeat runs" },
        { name: "REST API", detail: "10 analytics through 8 endpoints" },
        { name: "Next.js dashboard", detail: "Reads through signed requests" },
      ],
    },
    problem:
      "Market dashboards rarely show how fresh or complete the data behind them is.",
    approach:
      "I treated the data as the product. The pipeline loads history, keeps it current and records its own gaps and delays, and the analytics sit on top of that.",
    architecture:
      "A FastAPI service collects public Kraken data into PostgreSQL. A Next.js site reads it through signed requests.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Next.js", "TypeScript"],
    myPart: "I set the scope, the data rules and the release checks.",
    aiPart: "Built with Claude Code.",
    results: [
      "A local run loaded 720 days of daily prices for each of three assets with no gaps, and repeat runs created no duplicates.",
      "58 API tests passed in December 2026, with 98% to 100% coverage of the core analytics modules. That figure does not cover the whole codebase.",
      "95th-percentile response time was under 350 ms on the seven endpoints benchmarked, measured locally.",
    ],
    limits: [
      "It is still in development. I will link the site once its live data is verified.",
      "The benchmarks come from my machine, not from production traffic.",
      "It does not trade or give investment advice.",
    ],
    links: [],
  },
  {
    slug: "slate",
    name: "Slate",
    field: "Explainable rule-based planning",
    status: "Working demo, sample data",
    summary:
      "A daily planner that turns energy, workload and time limits into a plan and explains each decision.",
    proof: [
      "Fixed rules, so the same inputs give the same plan",
      "Every plan lists the rules that shaped it",
    ],
    exhibit: {
      kind: "flow",
      label: "The rules Slate listed for one sample day, and the plan they made",
      steps: [
        { name: "Energy 8 out of 10", detail: "High capacity unlocked" },
        { name: "Work day", detail: "Execution mode active" },
        { name: "Medium cognitive load", detail: "Standard plan applies" },
        { name: "Training enabled", detail: "Movement block included" },
        {
          name: "Plan",
          detail: "25 minutes of Python, then a short aerobic session",
        },
      ],
    },
    problem:
      "Task lists track what to do but ignore how much energy is left to do it. After ten-hour clinic shifts, I had a long list and no clear place to start.",
    approach:
      "I first ran this as a prompt I pasted into ChatGPT every evening. The advice was useful and the copying was not, so I turned the routine into an app with explicit rules.",
    architecture:
      "A Next.js and TypeScript app keeps the rules separate from the interface. Energy, cognitive load, work, training and other limits go in. A short plan and the reasons for it come out.",
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    myPart: "I designed the capacity model, the rules and the product direction.",
    aiPart:
      "Built with Claude Code. The recommendations themselves come from fixed rules, not an AI model.",
    results: [
      "A public demo runs on sample data with no sign-up.",
      "It taught me to turn a workflow into a tool once I catch myself repeating it.",
    ],
    limits: [
      "The plan blocks are written around my own schedule.",
      "The confidence figures it displays are fixed values, not measured predictions.",
      "Data stays in the browser, and there are no automated tests. OrthoIntake and Glacier, which came later, have them.",
    ],
    links: [
      { label: "Demo", href: "https://slate-xi-vert.vercel.app/?demo=true" },
      { label: "Source", href: "https://github.com/andrewbalacy/slate" },
    ],
  },
];
