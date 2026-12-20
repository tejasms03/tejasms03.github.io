---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Home surface

**Scope:** `src/pages/index.astro`. Project pages inherit the world.
**Mode:** Experience.
**Audience:** hiring engineers first, roboticists second. Not general readers.
**Job:** hold one machine at a time and let the visitor choose how deep to go.

## Direction contract

**THESIS:** One frozen event you can turn in your hands. Fifteen machines hang at the depth of
knowledge each one actually took, in the near-black of deep water. It refuses the category's grid
of equal project cards, which flatters thin work by making everything the same size.

**OWN-WORLD:** Near-black vacuum ground, read as the deep ocean — the dark is the depth of
knowledge the work reached. Detector rings become depth bands in muted steel blue. Tracks run in
signal yellow and cyan by the kind of problem. Red is reserved for deposited energy and appears
nowhere else. Spare technical grotesk labels pinned to tracks and wedges, figures in tabular
digits. The concentric ring section is the compositional law.

**STORY:** The visitor holds one project at a time and moves outward through its layers, because
fifteen at once overwhelms. Colour says what kind of problem it is; line weight says how firm the
evidence is. Neither says a project is lesser. They believe it because every figure is measured
and traceable to a sentence in the records.

**FIRST VIEWPORT:** One event held at centre, beamline at the middle, rings outward. The other
fourteen reachable without competing for attention. Figures in tabular digits pinned to their
tracks.

**FORM:** Collider event display, `scientific-notation-particle-detector-event-display`, bolder
register, challenger 4 of 6. seed:05ba0db939b342cd

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the
verdict, DESIGN.md, and every shipping raster carrying its provenance

## Dealt system grammar, verbatim

- Palette/material: near-black vacuum ground, detector rings in muted steel blue, tracks in signal
  yellow and cyan by particle type, red calorimeter bars for deposited energy
- Type/composition: spare technical grotesk labels pinned to tracks and wedges, momentum figures in
  tabular digits; the concentric ring section is the compositional law
- Topology/navigation: space is concentric, beamline at center; you move outward through detector
  layers and along individual tracks, one event held at a time
- Controls/state: select a track to isolate it and dim the rest; competing reconstruction
  hypotheses overlay as ghost tracks, confidence written as line weight
- Responsive/motion: the ring section stays whole on phones while wedges and figures move to
  drawers; rotation is inertial 3D
- Web leverage: WebGL renders thousands of curved tracks in one 3D scene, with drag rotation, zoom
  into detector layers, and picked tracks reporting momentum

## The owner's calls, marked so they cannot drift into mine

1. Near-black vacuum is the deep ocean. The pinned ocean direction survives as depth and dark, not
   as blue water. "I'm not designing for this pretty sake. If I can have metaphors in my designs,
   I'd like it."
2. Depth means the depth of knowledge derived from the work, not how much is written about it.
3. One project held at a time. Fifteen at once overwhelms.
4. Nothing on the site displays what a project lacks. No "no number yet", no greyed-out markers,
   no completeness ranking. A project without a metric states what came out of it instead.
5. Failure means a failure inside the story of the work — a hypothesis that died, a controller
   that tore apart. It never means a thin record.
6. 2D Arm Playground is removed from the site.
7. Copy is never written by hand. It comes from the skill's `clarify` command, sourced to the
   records. No jokes at the work's expense, no self-deprecation.

## Constraints

PRODUCT.md governs. Measured figures only, each traceable to a sentence in `src/data/projectData.js`.
TUM results confidential. He did not attend IRC 2024. Competition match assets not shareable.
No ornamental telemetry: every mark carries a readable value or is deleted.
