# Engineering Decisions

This document records important architectural, design, and product decisions made throughout the development of the portfolio.

The goal is to document **why** decisions were made rather than simply documenting **what** was built.

Future contributors—or future me—should be able to understand the reasoning behind major choices without digging through commit history.

---

# Decision 001

## Treat the Portfolio as a Product

**Status**

Accepted

**Decision**

The portfolio will be built as a premium software product rather than a traditional developer portfolio.

**Reasoning**

A portfolio should demonstrate engineering ability through the experience itself.

Instead of telling visitors I care about product quality, the website should immediately communicate it through execution.

---

# Decision 002

## Slate is the Flagship Project

**Status**

Superseded by Decision 011

**Decision**

Slate will receive significantly more attention than every other project.

**Reasoning**

Slate best represents my engineering ability, product thinking, and long-term vision.

Rather than treating it as one project among many, the portfolio exists largely to tell its story.

---

# Decision 003

## Quality Over Quantity

**Status**

Accepted

**Decision**

Maintain a small ecosystem of meaningful projects.

Current repositories:

```
Developer/

├── portfolio
└── slate
```

**Reasoning**

A few exceptional projects demonstrate far more than numerous unfinished or generic applications.

Every repository should contribute to my long-term direction.

---

# Decision 004

## Story Before Technologies

**Status**

Accepted

**Decision**

The portfolio should tell a story rather than present a list of technologies.

**Reasoning**

Technology stacks change.

Problem solving, systems thinking, and product intuition are much more valuable signals to recruiters and engineers.

The visitor should understand my journey before reading my skills section.

---

# Decision 005

## Minimal Design

**Status**

Accepted

**Decision**

Use restraint throughout the interface.

**Reasoning**

Premium products remove unnecessary elements instead of adding them.

Whitespace, typography, hierarchy, and animation should carry the experience.

---

# Decision 006

## Animation With Purpose

**Status**

Accepted

**Decision**

Every animation must improve the experience.

**Reasoning**

Motion should provide clarity, guide attention, or improve perceived quality.

Animations should never exist purely because they look impressive.

---

# Decision 007

## Modular Architecture

**Status**

Accepted

**Decision**

Favor many focused components over large monolithic files.

**Reasoning**

Smaller components are easier to:

- Understand
- Maintain
- Reuse
- Test
- Refactor

This philosophy keeps the codebase scalable as the project grows.

---

# Decision 008

## Documentation First

**Status**

Accepted

**Decision**

Maintain documentation alongside development.

Repository documentation includes:

- README.md
- ARCHITECTURE.md
- DECISIONS.md
- TODO.md

**Reasoning**

Documentation preserves context.

It allows future work to begin with understanding rather than rediscovering previous decisions.

---

# Decision 009

## GitHub as the Source of Truth

**Status**

Accepted

**Decision**

GitHub serves as the permanent backup for all development work.

Development workflow:

```
Edit

↓

git status

↓

git add .

↓

git commit

↓

git push
```

**Reasoning**

A new development machine should be restorable with only:

```
git clone
npm install
npm run dev
```

No important work should exist only on a local machine.

---

# Decision 010

## Long-Term Vision

**Status**

Accepted

**Decision**

Every project should reinforce the same professional narrative.

```
Portfolio

↓

Slate

↓

Healthcare Products

↓

MSHI Capstone

↓

Career in Health Technology & AI
```

**Reasoning**

Rather than building unrelated projects, each product should strengthen the same story and demonstrate continuous growth.

---

# Decision 011

## A Compact Collection, Not a Landing Page

**Status**

Accepted

**Decision**

The homepage is one narrow column: a short introduction, five projects, experience and education. Section labels sit in the margin. Slate is no longer the centerpiece.

Each project opens in a side panel that has its own URL. Dark is the default theme, with a light theme one click away. The full-screen hero, navigation bar, gradients, glow, film grain, glass and scroll reveals are gone.

**Reasoning**

A recruiter should understand the work in about 30 seconds, then choose where to go deeper. The panel keeps the list in place, and the URL means a single project can be shared.

Every project states what I did, what AI did and where it falls short, because a technical reader asks that first.

**Tradeoff**

The site is less cinematic than before. In return the projects are on or near the first screen, the content works without JavaScript, and the text meets WCAG AA contrast.

---

# Decision 012

## One Column, With Bruno and Jasmine

**Status**

Accepted. Replaces the margin labels and the side panel in Decision 011.

**Decision**

The homepage is a 600px column with every section label above its content, on desktop and mobile. Body text is 15px and secondary text is 14px. The footer has a Chicago clock and two pixel-art dogs, Bruno and Jasmine, who react to hover, focus and taps.

Projects open in a centered modal, at most 740px wide and 85% of the screen height, instead of a side panel. Each project keeps its own URL.

**Reasoning**

One reading order at every width is easier to scan. The site should also feel like mine, not like a job application, and my dogs do that better than another effect would.

**Tradeoff**

The dogs are decoration, which this project usually avoids. They stay in the footer, use plain CSS with no library, weigh under 2 KB together and hold still for visitors who prefer reduced motion.

---

# Future Decisions

As the portfolio evolves, significant architectural or product decisions should be recorded here.

Examples include:

- Major UI redesigns
- New technologies
- Animation framework changes
- Routing architecture
- State management
- Design system revisions
- Performance optimizations
- Accessibility improvements

The purpose of this document is to preserve the reasoning behind the evolution of the project.