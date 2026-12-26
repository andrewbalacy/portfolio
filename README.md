# Portfolio

> A premium software product that showcases my work, engineering philosophy, and journey into Health Technology.

---

## Overview

This repository is not a traditional developer portfolio or online résumé.

It is intentionally designed to feel like a polished software product that happens to showcase my work. Every interaction, transition, animation, and design decision should communicate craftsmanship, systems thinking, engineering quality, and product intuition before a visitor even reads my résumé.

The portfolio serves as the professional hub for everything I build.

```text
Resume
   ↓
Portfolio
   ↓
Slate
   ↓
GitHub
```

Each layer reinforces the next, creating a cohesive narrative rather than a collection of unrelated projects.

---

# Vision

Build a portfolio that immediately communicates:

- Engineering quality
- Product thinking
- Design craftsmanship
- Systems thinking
- Attention to detail
- Premium execution

The goal is for recruiters, hiring managers, and engineers to think:

> "This feels like a product—not just another portfolio."

before they ever click on a project.

---

# Purpose

The portfolio exists to tell a story.

Instead of listing technologies or projects, it demonstrates how my background in healthcare evolved into software engineering and AI.

Everything on this website should reinforce that narrative.

```text
Medical Assistant
        ↓
Health Informatics
        ↓
Software Engineering
        ↓
AI + Healthcare Technology
```

Slate was the first product born from that journey. Newer work now leads the portfolio.

---

# Project Philosophy

Quality over quantity.

I intentionally maintain a small ecosystem of meaningful projects rather than creating numerous unrelated applications simply to fill a portfolio.

Current development ecosystem:

```text
Developer/

├── portfolio
└── slate
```

Future repositories will only be created if they meaningfully contribute to my growth in:

- Health Technology
- Artificial Intelligence
- Health Informatics
- Software Engineering
- Healthcare Analytics

Every project should have a purpose.

---

# Design Principles

The portfolio should feel:

- Minimal
- Premium
- Cinematic
- Intentional
- Fast
- Modern

Inspired by product experiences rather than traditional portfolio websites.

Every animation should have a reason.

Every transition should feel smooth.

Every section should feel handcrafted.

Avoid unnecessary visual noise or generic templates.

---

# Technology Stack

## Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

## Deployment

- Vercel

## Version Control

- Git
- GitHub

---

# Selected Projects

The homepage lists five projects in this order: printr labs., Advisor Brief, OrthoIntake, Glacier and Slate.

Each opens in a centered modal with its own address, `/work/<slug>`. The same address loads a full page on a direct visit. Both show the overview, screenshots, problem, approach, architecture, my part, the AI's part, results and limits.

Project copy lives in `lib/work.ts`. Every number there needs a source in the resume or in the repository it describes. Link a demo or repository only after checking that a visitor can open it.

---

# Repository Documentation

This repository is documented similarly to a production software project.

| File | Purpose |
|------|----------|
| `README.md` | Project overview and vision |
| `ARCHITECTURE.md` | Overall application structure |
| `DECISIONS.md` | Important product and engineering decisions |
| `TODO.md` | Active roadmap and future work |

---

# Development Workflow

Every feature follows the same workflow.

```bash
git status
git add .
git commit -m "Describe work"
git push
```

GitHub serves as the permanent source of truth for the project.

---

# Custom Domain

The site stays on Vercel. These steps use `balacy.dev` as the example.

1. In the Vercel project, open **Settings > Domains**, choose **Add Existing** and enter `balacy.dev`. Accept the offer to add `www.balacy.dev`.
2. At the domain registrar, add the DNS records Vercel shows: an A record for `balacy.dev` and a CNAME record for `www`. Copy the values from Vercel, because the CNAME is unique to this project.
3. Back in **Domains**, wait until both show a valid configuration. Vercel issues the HTTPS certificate, which every `.dev` domain needs.
4. **Edit** `www.balacy.dev` and set **Redirect to** `balacy.dev`, so there is one main address.
5. In `lib/site.ts`, change `SITE_URL` to `https://balacy.dev`, then merge. Canonical URLs, social metadata, `index.md` and `llms.txt` all read that value.
6. Check that the site loads at the new address and that `/llms.txt` lists it. Then set `abalacy.vercel.app` to redirect to `balacy.dev` the same way as step 4, if Vercel offers it.

Change `SITE_URL` last, so the site never points to an address that does not work yet. Update the address on the resume and LinkedIn afterward.

---

# New Machine Setup

When moving to a new computer:

```bash
mkdir Developer
cd Developer

git clone <portfolio-repository>
git clone <slate-repository>

cd portfolio
npm install
npm run dev
```

Repeat for the Slate repository.

The entire development environment can be restored from GitHub.

---

# Long-Term Vision

This repository is only the beginning.

The long-term ecosystem looks like:

```text
Portfolio
      │
      ▼
Slate
      │
      ▼
Healthcare Products
      │
      ▼
MSHI Capstone
      │
      ▼
Career in Health Technology & AI
```

Every project should reinforce the same narrative rather than exist as disconnected work.

---

# Guiding Principle

The portfolio should communicate who I am before someone ever speaks to me.

If visitors leave thinking:

> "This person clearly cares about building exceptional products."

then the portfolio has accomplished its purpose.
