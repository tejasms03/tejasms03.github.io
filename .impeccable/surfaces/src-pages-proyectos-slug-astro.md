---
version: 1
slug: "src-pages-proyectos-slug-astro"
primary_target: "src/pages/proyectos/[slug].astro"
related_targets: []
---

# Project page

**Scope:** `src/pages/proyectos/[slug].astro` — one page per project, sixteen of them.
**Mode:** Read. The visitor is here to understand one machine. Structure for comprehension first.
**Inherits:** the home page's world — water column ground, depth colour scale, type, tabular figures. It does **not** inherit the 3D map; a rotating canvas around long prose fights the reading.

## Structure — the four depths are the sections

Every project page is the same four bands, in order, and the page descends through them exactly as the map does. A reader stops at whatever depth answers their question and leaves without penalty.

1. **5 m · what it is** — one paragraph and one image or clip. What the machine does, who it was for, when. Readable in fifteen seconds.
2. **15 m · the number** — the measured result and how it was measured. Tabular figures. If there is no number yet, this section says so plainly and says what state the work is in. It is never padded and never skipped.
3. **30 m · what broke** — mandatory. What failed, what the failure cost, what was changed because of it. No softening, no framing a failure as a learning, no burying it. This section outranks any visual consideration on the page.
4. **45 m · the whole log** — the diary. Rewrites, dead ends, the order things actually happened in. Long-form, for the reader who wants all of it.

A depth rail pinned at the side shows which band the reader is in and lets them jump. The rail is the same four labels and the same colours as the map, so arriving from a node feels continuous.

## Rules

- A project never displays what it lacks. No "no number yet", no greyed depth markers, no
  completeness ranking. Where there is no metric, the page states what came out of the work.
  Owner's decision 2026-12-20: printing absence discredits output that genuinely exists, and the
  work is finished and in the past — the gap cannot be closed.
- Failure means a failure inside the story of the work. A thin record is not a failure and is
  never presented as one.
- Measured figures only, each traceable to a sentence in `src/data/projectData.js`: 99.8% of 450
  frames (La Pulga), +0.81 ± 0.19 goal difference over 16 matches (football-rl), 2.5 cm formation
  hold and 12.60 cm / 18.95 rpm (Sphero), 11 cm goal reached at ~25 Hz (depth-gated-ukf), 92%
  gravity-model error cut (xwing-mppi). No figure appears on the site that is not in the records.
- TUM internship results stay out; they are the lab's. He did not attend IRC 2024 — the team fielded the rover. Competition match assets are not shareable; the possession work uses synthetic frames and says so.
- No ornamental telemetry. Every mark carries a readable value or is deleted.
- Body measure 65–75ch. The reading column is never sacrificed to the world.
