import { PRINTR_LABS_HREF } from "./site";

export type ProjectId =
  | "printr-labs"
  | "advisor-brief"
  | "orthointake"
  | "glacier"
  | "slate";

export interface FlowStep {
  name: string;
  detail: string;
}

export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
  height: number;
}

/** Every screenshot is laid out at this width. Its file can be larger, for sharper screens. */
export const SCREENSHOT_WIDTH = 1264;

export interface WorkItem {
  slug: ProjectId;
  name: string;
  tagline: string;
  /** One or two words for the project list. */
  stage: string;
  summary: string;
  screenshots: Screenshot[];
  problem: string;
  approach: string;
  architecture: string;
  flow?: { label: string; steps: FlowStep[] };
  code?: { label: string; source: string };
  stack: string[];
  /** One entry per paragraph. */
  myPart: string[];
  aiPart: string;
  results: string[];
  limits: string[];
  links: { label: string; href: string }[];
}

/** Display order. Every number here needs a source in the resume or the repo it describes. */
export const WORK: WorkItem[] = [
  {
    slug: "printr-labs",
    name: "printr labs.",
    tagline: "Digital experiences and business automation",
    stage: "Live",
    summary:
      "A one-person digital agency for local service businesses, built on AI-assisted development and operational workflows. I founded it in December 2026.",
    screenshots: [
      {
        src: "/projects/printr-labs/home.webp",
        alt: "printr labs. home page with the headline “Turn more inquiries into booked jobs.” above an inquiry demo with made-up sample customers.",
        caption: "The agency’s website. The inquiry demo uses sample customers.",
        height: 790,
      },
      {
        src: "/projects/printr-labs/evervorn.webp",
        alt: "Concept page for Evervorn Heating & Cooling, labeled as an in-house concept for a fictional business.",
        caption: "One of three concept projects. Evervorn is a fictional business, and its images are AI-generated.",
        height: 790,
      },
    ],
    problem:
      "Local service businesses lose work when a request arrives while the owner is busy with a job.",
    approach:
      "I started with the agency’s own inquiries. The website form creates a CRM record, alerts the owner and confirms to the sender. Three concept projects then show how the same thinking fits a heating company, a barber shop and a gym.",
    architecture:
      "A Next.js site runs on Cloudflare. A Worker with a D1 database handles intake, and Apps Script writes to the CRM.",
    flow: {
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
    stack: [
      "TypeScript",
      "Next.js",
      "Cloudflare Workers",
      "D1",
      "Apps Script",
    ],
    myPart: [
      "I set the requirements, run acceptance tests, approve every merge and deploy to production myself. I also define each agent’s role and what it can reach.",
    ],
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
    links: [{ label: "Website", href: PRINTR_LABS_HREF }],
  },
  {
    slug: "orthointake",
    name: "OrthoIntake",
    tagline: "FHIR-powered clinical intake prototype",
    stage: "Prototype",
    summary:
      "A pre-visit summary for a walk-in orthopedic clinic, modeled on the intake work I do as a medical assistant. It is an educational prototype with synthetic patients.",
    screenshots: [
      {
        src: "/projects/orthointake/intake.webp",
        alt: "Intake view for a synthetic patient. The briefing says allergy status is unknown because the chart holds no allergy information.",
        caption: "The intake view for a synthetic patient. Missing allergy data reads as unknown.",
        height: 800,
      },
      {
        src: "/projects/orthointake/fhir-explorer.webp",
        alt: "FHIR Explorer listing Patient, Condition, AllergyIntolerance and Encounter resources beside the values the app extracted.",
        caption: "The FHIR Explorer shows the source records beside what the app took from them.",
        height: 800,
      },
    ],
    problem:
      "Before an orthopedic visit, the useful history is in the chart but spread across many screens.",
    approach:
      "The app follows the order of a walk-in front desk: a waiting-room list, one chart per patient and a short briefing. A separate view shows the raw FHIR data beside what the app took from it.",
    architecture:
      "Next.js server components read Patient, Encounter, Condition and AllergyIntolerance records from the public SMART Health IT sandbox. Relevance is a list of weighted terms: a fracture counts for 3, arthritis for 2 and a mention of a knee for 1.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "FHIR R4"],
    myPart: [
      "I defined OrthoIntake’s workflow based on my experience working in a high-volume orthopedic walk-in clinic, where patient intake can become a bottleneck, particularly when patients have an existing relationship with a specialist.",
      "I wanted the briefing to surface the reason for the visit and relevant patient history, including prior encounters, so staff could identify information requiring clinical review without replacing clinical judgment.",
      "I directed development with Claude Code and reviewed the application against my firsthand clinical experience. During manual production testing, I identified unreliable patient switching, requested remediation, and verified that displayed records matched the selected patients during regression testing.",
    ],
    aiPart: "Built with Claude Code.",
    results: [
      "Switching patients on the live app now takes about 0.3 seconds, down from about 1.7. That is a small sample from one computer.",
      "Missing allergy data is never shown as “no known allergies”. A documented negative, an empty record and a failed request each read differently.",
      "15 unit tests cover those allergy rules and failed requests, and 21 browser tests cover patient switching. All pass.",
      "Two views disagreed about a patient’s most recent encounter. I traced it to different record sets and fixed it with shared logic.",
    ],
    limits: [
      "It is not a medical device, does not support clinical decisions and has never been used with real patients.",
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
    tagline: "Market intelligence and data infrastructure",
    stage: "Live",
    summary:
      "A data pipeline and dashboard for Bitcoin, Ethereum and Solana prices that also reports its own gaps and delays.",
    screenshots: [
      {
        src: "/projects/glacier/terminal.webp",
        alt: "Glacier terminal for BTC/USD with a 180-day candlestick chart, a market intelligence panel, order book depth, technical indicators and market performance.",
        caption: "The production terminal for Bitcoin, captured on December 26, 2026. The figures are a snapshot, not a live feed.",
        height: 779,
      },
      {
        src: "/projects/glacier/home.webp",
        alt: "Glacier home page with the headline “See beyond price. Understand the market.”",
        caption: "The home page.",
        height: 630,
      },
    ],
    problem:
      "Market dashboards rarely show how fresh or complete the data behind them is.",
    approach:
      "I treated the data as the product. The pipeline loads history, keeps it current and records its own gaps and delays, and the analytics sit on top of that.",
    architecture:
      "A FastAPI service collects public Kraken data into PostgreSQL. A Next.js site reads it through signed requests.",
    flow: {
      label: "How a price reaches the dashboard",
      steps: [
        { name: "Public Kraken data", detail: "Polled every 60 seconds" },
        { name: "FastAPI service", detail: "Backfills history and collects updates" },
        { name: "PostgreSQL", detail: "No duplicate candles on repeat runs" },
        { name: "REST API", detail: "10 analytics through 8 endpoints" },
        { name: "Next.js dashboard", detail: "Reads through signed requests" },
      ],
    },
    stack: ["Python", "FastAPI", "PostgreSQL", "Next.js", "TypeScript"],
    myPart: [
      "Drawing on my experience with digital asset markets, I defined Glacier’s analytical scope to consolidate market context, support and resistance, momentum, volatility and liquidity into a single terminal.",
      "I wanted to understand how financial data is collected, processed and validated beneath the interface. I directed development with Claude Code, requested historical data coverage checks, and reviewed the terminal for inaccurate data and potentially misleading visualizations. I prioritized data integrity and responsible presentation because misleading market data can influence real financial decisions.",
    ],
    aiPart: "Built with Claude Code.",
    results: [
      "A local run loaded 720 days of daily prices for each of three assets with no gaps, and repeat runs created no duplicates.",
      "58 API tests passed in December 2026, with 98% to 100% coverage of the core analytics modules. That figure does not cover the whole codebase.",
      "95th-percentile response time was under 350 ms on the seven endpoints benchmarked, measured locally.",
    ],
    limits: [
      "The benchmarks come from my machine, not from production traffic.",
      "It does not trade or give investment advice.",
    ],
    links: [
      { label: "Demo", href: "https://glacier-markets.vercel.app/" },
      { label: "Source", href: "https://github.com/andrewbalacy/glacier" },
    ],
  },
  {
    slug: "slate",
    name: "Slate",
    tagline: "Personal execution and planning system",
    stage: "Demo",
    summary:
      "A daily planner that turns energy, workload and work schedule into a plan and explains each decision.",
    screenshots: [
      {
        src: "/projects/slate/dashboard.webp",
        alt: "Slate dashboard in demo mode, recommending Deep Work with energy at 9 and capacity high.",
        caption: "The dashboard in demo mode, with sample data.",
        height: 800,
      },
    ],
    problem:
      "Task lists track what to do but ignore how much energy is left to do it. After ten-hour clinic shifts, I had a long list and no clear place to start.",
    approach:
      "I first ran this as a prompt I pasted into ChatGPT every evening. The advice was useful and the copying was not, so I turned the routine into an app with explicit rules.",
    architecture:
      "A Next.js and TypeScript app keeps the rules separate from the interface. Energy, cognitive load, work, training and other limits go in. A short plan and the reasons for it come out.",
    flow: {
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
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    myPart: [
      "I designed Slate around a problem I experienced while working four ten-hour clinical shifts each week: deciding which personal, academic and professional goals to prioritize with the time and energy I had remaining.",
      "I initially explored the concept through a ChatGPT project before developing it into a rule-based application. I selected energy, workload and work schedule as inputs because my capacity varied considerably depending on the demands of each workday. I evaluated the original concept through practical scenarios drawn from my own routine, prioritizing straightforward, actionable plans rather than generic productivity advice.",
    ],
    aiPart:
      "Built with Claude Code. The recommendations themselves come from fixed rules, not an AI model.",
    results: [
      "A public demo runs on sample data with no sign-up.",
      "It taught me to turn a workflow into a tool once I catch myself repeating it.",
    ],
    limits: [
      "The plan blocks are written around my own schedule.",
      "The confidence figures it displays are set by fixed rules, not measured predictions.",
      "Data stays in the browser, and there are no automated tests. OrthoIntake and Glacier, which came later, have them.",
    ],
    links: [
      { label: "Demo", href: "https://slate-xi-vert.vercel.app/?demo=true" },
      { label: "Source", href: "https://github.com/andrewbalacy/slate" },
    ],
  },
  {
    slug: "advisor-brief",
    name: "Advisor Brief",
    tagline: "Claude API-powered meeting preparation",
    stage: "Prototype",
    summary:
      "A small Python tool that calls the Claude API to turn a client profile into a pre-meeting brief and three follow-up questions.",
    screenshots: [],
    problem:
      "Preparing for a client meeting means turning scattered profile details into a few useful talking points.",
    approach:
      "The script takes structured client details: age, risk tolerance, goals and portfolio value. One prompt asks for a short brief with talking points. A second asks for three questions the advisor should raise.",
    architecture:
      "One Python file makes two Claude API calls, one for the brief and one for the questions, and prints both.",
    code: {
      label: "From advisor_brief.py",
      source: `message = client.messages.create(
    model="claude-sonnet-4-6",
    max_tokens=512,
    messages=[{"role": "user", "content": prompt}]
)

return message.content[0].text`,
    },
    stack: ["Python", "Anthropic API"],
    myPart: [
      "I created Advisor Brief as a hands-on experiment to understand how the Claude API could be integrated into a Python application. I selected a client briefing as a practical use case for exploring structured inputs and prompt-driven outputs, and I chose the profile fields and prompts. I read the generated follow-up questions to judge how relevant they were to the supplied client profile.",
    ],
    aiPart:
      "Claude has two separate roles here. As a coding assistant, it helped me write the Python code. Inside the application, the Claude API generates the brief and the questions each time the script runs.",
    results: [
      "A feasibility experiment. I have not measured the quality of its output.",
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
];

/** The project named under “Currently building”. */
export const CURRENT_WORK = WORK[0];

export function findWork(slug: string) {
  return WORK.find((item) => item.slug === slug);
}
