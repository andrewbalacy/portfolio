# Architecture

## Purpose

The portfolio is engineered as a premium software product—not a traditional portfolio website.

Every design decision, component, animation, and interaction should reinforce the same experience:

- Product thinking
- Engineering quality
- Simplicity
- Intentionality
- Premium execution

The codebase should remain scalable, maintainable, and easy to extend as additional projects are added over time.

---

# High-Level Architecture

```
/                 Hero, Work, How I work with AI, About
/work/[slug]      One static case study per project
```

Every page is prerendered and built from Server Components. The site ships no client components of its own.

---

# Directory Structure

```
app/
├── page.tsx
├── layout.tsx
├── globals.css
└── work/[slug]/page.tsx

components/
├── hero/
├── work/          Homepage entries, exhibits and the case study layout
├── approach/
├── about/
├── navigation/
└── shared/

lib/
├── work.ts        Project copy
├── background.ts  Experience, education and certificates
└── site.ts        Shared links
```

Content lives in `lib/` and layout in `components/`, so a fact changes in one place.

---

# Component Philosophy

Components should have a single responsibility.

Good example:

```
Hero
├── Background
├── Headline
├── CTA
└── Scroll Indicator
```

Instead of:

```
Hero.tsx
(700+ lines)
```

If a component becomes difficult to understand, it should be decomposed into smaller components.

---

# Design System

The visual language should communicate:

- Confidence
- Simplicity
- Precision
- Premium quality

Core design characteristics:

- Dark aesthetic
- Large typography
- Generous spacing
- Minimal interface chrome
- High contrast
- Smooth animations

Avoid visual clutter.

---

# Animation Philosophy

Animations exist to improve the experience—not distract from it.

Acceptable animation categories:

- Fade
- Blur
- Scale
- Slide
- Scroll reveal
- Page transitions
- Cursor interactions
- Mouse lighting
- Micro-interactions

Animation goals:

- Smooth
- Fast
- Intentional
- Consistent

Every animation should feel natural.

---

# Project Architecture

Each project has one exhibit (a data flow, a code excerpt or a screenshot) and one case study. All five share the same layout, so adding a project means adding an entry to `lib/work.ts`.

---

# Performance Goals

The website should prioritize:

- Fast page loads
- Optimized assets
- Minimal re-renders
- Accessible interactions
- Responsive layouts
- Smooth 60 FPS animations

Performance should never be sacrificed purely for visual effects.

---

# Documentation

Repository documentation serves distinct purposes:

| File | Responsibility |
|------|----------------|
| README.md | Vision and project overview |
| ARCHITECTURE.md | Technical organization |
| DECISIONS.md | Important engineering decisions |
| TODO.md | Current roadmap |

Keeping these documents current is part of the development process.

---

# Long-Term Scalability

The portfolio should be built so future projects can be introduced naturally without redesigning the website.

Potential future additions include:

- Healthcare Analytics Dashboard
- AI Experiments
- Health Informatics Tools
- MSHI Capstone
- Additional Product Case Studies

Every new project should fit into the existing architecture while maintaining a consistent user experience.

---

# Guiding Principle

Build the portfolio the same way a startup would build its flagship product.

Every component, interaction, and design decision should reinforce craftsmanship, engineering quality, and product thinking.