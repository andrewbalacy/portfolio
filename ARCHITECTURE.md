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
/                 Introduction, projects, experience, education, certifications
/work/[slug]      One project: a centered modal from the homepage, a full page otherwise
/index.md         The whole portfolio as Markdown
/llms.txt         A short guide to it for AI systems
```

Every route is prerendered. `app/@modal/(.)work/[slug]` intercepts clicks from the homepage and shows the project in a dialog. A refresh, a shared link or a browser without JavaScript gets `app/work/[slug]` instead. Both render `ProjectDetail`.

There are five client components. `ThemeToggle` switches between the dark default and the light theme, and a small script in the document head applies a saved choice before the first paint. `ProjectDialog` wraps the native `<dialog>`, which handles focus, Escape and the inert page behind it. `ProjectHoverCard` shows a preview while its link is hovered or has keyboard focus. Touch skips it and opens the project. `ChicagoClock` shows the time in the footer once the browser takes over, because the page itself is static. `Companion` is one of the two footer dogs.

Project icons live at `public/projects/<slug>/`. OrthoIntake's is an SVG on a 100-unit square, and the Glacier, Advisor Brief and Slate icons are 160px WebP exports of supplied artwork. The printr labs. monogram is drawn in `ProjectIcon`.

Each dog is a sprite sheet at `public/companions/<id>.png`: five frames of 32 by 32 pixels in a row. `styles/companions.css` lists the frames and holds the idle, hover and play animations. The component only records that a dog was pressed.

The browser icons are in `public/`. `icon.svg` is the source, and the PNG, ICO and Apple touch icons are exports of it.

Security headers are set in `next.config.ts`. The content security policy allows only the site's own origin, so any outside script, font, image or API has to be added there first.

---

# Directory Structure

```
app/
├── page.tsx
├── layout.tsx
├── globals.css
├── @modal/(.)work/[slug]/page.tsx
└── work/[slug]/page.tsx

components/
├── icons/         GitHub and LinkedIn marks
├── intro/
├── projects/      List, icons, hover card, detail view and dialog
├── background/
├── companions/    Bruno and Jasmine
└── shared/

lib/
├── work.ts        Project copy
├── background.ts  Experience, education and certifications
├── companions.ts  Names and breeds of the footer dogs
├── markdown.ts    Builds index.md and llms.txt from the files above
├── theme.ts       Saved theme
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