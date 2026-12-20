---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Home surface

**Scope:** `src/pages/index.astro` — the front page and its depth map. Project pages inherit the world.
**Mode:** Experience.
**Audience:** hiring engineers first, roboticists second. No general reader.
**Job:** let a visitor see sixteen real machines at once and choose their own depth of reading.
**Proof:** measured figures only — 99.8% / 41.2% (La Pulga), 95.7% / 36.1% (RL marking), +0.81 ± 0.19 over 16 matches (RL football), 12.6 cm / 18.9 rpm (Sphero). Projects without a measured figure state their status instead.
**Constraints:** PRODUCT.md governs. Pinned ocean. Low-glare grounds, never pure white, never uniformly black. No AI-default neon-on-near-black. No ornamental telemetry — every mark readable or deleted. Failure talk mandatory. Tone: young and competent, never senior-austere, never childish.

## Direction contract

**THESIS:** One frozen dive you can turn in your hands, where sixteen machines hang at the depth of reading they can actually support. It refuses the category's grid of equal project cards, which flatters thin work by making everything look the same size.

**OWN-WORLD:** Water column as ground — muted green-grey at the surface falling to near-black, the colour draining with depth the way it does underwater. Detector rings become depth bands carrying metres and a plain-language label. Traces are the only drawn line; their colour is the one encoding, running from torchlight amber (full log, every rewrite) through warm orange to a cold grey (a note and a picture). Warm light is the single saturated accent and appears only where something is lit deliberately. One grotesque throughout, caps for labels, tabular figures. Recognisable with every word removed: a fan of amber traces hanging in draining water.

**STORY:** The visitor understands within seconds that there are sixteen machines, that they are not equal, and that brightness tells them where the substance is. They believe it because every node carries a measured figure or openly says it has none. They drag the map, pick a trace, and drop into that project at the depth they chose.

**FIRST VIEWPORT:** Left rail 196px: name, five nav items, the colour key, what is on the bench now, the count. Centre: the dive map filling the field, origin at mid-left, four labelled depth bands, sixteen traces fanning right to labelled nodes, measured figures under the four that have them. Right rail 258px: seven readouts running to the bottom edge. A sixteen-cell index strip closes the page. Primary action is the node itself — the whole map is the navigation.

**FORM:** Collider event display (`scientific-notation-particle-detector-event-display`), dealt in re-roll round 3 at the bolder register, materials translated into the owner's pinned ocean and that translation recorded here. Challenger position 4 of 6. seed:05ba0db939b342cd

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Focal interaction

The map is one 3D scene the visitor can turn. This is the world's own named web leverage: *"WebGL renders thousands of curved tracks in one 3D scene, with drag rotation, zoom into detector layers, and picked tracks reporting momentum."* It is the single authored moment on the surface; no other section gets its own effect.

Bindings, from the rules and the brief:
- Content legible with no motion at all. Under `prefers-reduced-motion` the map renders as the static fan and drag is disabled.
- Every node reachable and selectable by keyboard, with a visible focus ring.
- Nothing drawn that is not measured; picking a trace reports its real figure.
- Expensive drawing bounded: the scene idles when not interacted with.

## Open decisions

- Whether depth-band radius should encode anything beyond reading depth.
- Whether the index strip stays on project pages or is home-only.
