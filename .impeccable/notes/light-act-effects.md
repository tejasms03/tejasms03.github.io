# Mortal Kombat light act — effect catalogue

Source: the two videos in `tejasms03/light-sound-syncro-act`, round 1 is `light.mp4` (95 s),
round 2 is `lighter.mp4` (177 s). Timestamps are from those files. Effects detected by lit area
and colour per frame at 5 fps (scene detection finds nothing: the frames are almost all black).
84 lighting changes in round 1, 204 in round 2.

Three fighters: **Joker**, **Raiden**, **Scorpion**. Round 1 is Raiden against Joker. Round 2 is
Scorpion, played by Tejas, with Rudra in the double suit.

## How the props were made

A Mime Club member who also worked with **ADP** — the club that builds the structures and
displays for the fest theme — shaped the props in papier-mache. Mime Club then fitted the LEDs,
the wiring and the triggers. Joker's crowbar and Scorpion's flame sword both came from that.

## Why two kinds of light

The act uses EL wire and addressable LEDs for different jobs, not interchangeably.

- **EL wire where a shape has to be drawn.** It bends, so it models form: the body outlines of
  each fighter, and the rib cage on Joker. Bones are curved, and EL wire takes a curve.
- **Addressable LEDs where the light has to change.** Anything that has to open, travel, pulse
  or be written: the smile forming from its centre, the lightning bolt and its chevron
  aftershocks, Scorpion's mask taking Joker's smile.

## The electronics

Every prop carrying addressable LEDs, and every suit, had **its own ESP32 or Arduino Uno** —
mixed, by whatever could be scrounged within the budget. Each prop is an independent node with
its own board and its own trigger, not a device wired back to a central controller. That is what
lets a handler carry one through the dark and fire it alone, and it is why a failure in one suit
does not take the act down with it.

## Explained

| When | What is on stage | What it is |
|---|---|---|
| r1 8.8 / 12.0 / 16.0 / 22.4 / 45.8 s, r2 163.2 s | a lit bar, sometimes reading as a curved blade or a scythe, moving through the dark with no body attached | **Joker's weapon — one prop throughout.** A crowbar shaped as a scythe, because Joker is the Grim Reaper of everyone. Papier-mache from the ADP member, lit by the club. |
| Joker's entrance | the scythe alone, then the smile opening from its centre outward, then his voice | **A reveal in three steps, each on its own button.** The smile is addressable LEDs and lights from the middle out, so it does not switch on, it forms. Then the voice fires: *"Hey, hey, I'm here."* First you are given the weapon, then the face, then the sound. |
| r1 49.6 / 54.4 / 60.2 s, r2 38.8 / 159.6 / 168.2 s | cones, fans and sweeps in white and magenta that look like different shapes | **All the same scythe, motion-blurred.** The blade smears across the exposure as it swings, so one prop reads as half a dozen effects on video. |
| r1, when the bolt lands on Joker | white EL wire flashing a skeleton across his body | **The zap.** **A rib cage modelled in white EL wire** on Joker's suit, fired when the lightning hits him: a skeletal X-ray — the cartoon version of being electrocuted, where you see the bones through the body. It is the only moment in the whole act where Joker has a body at all. |
| r1 45.8 s | the scythe, with a small red glow directly above it | **The smile and the weapon, and nothing in between.** The rest of Joker's suit never turned on, so he exists only as those two marks. You are shown where the weapon is; you are never shown where he is. |
| r1 69.2 / 72.4 s | a red smile alone in the dark, red haze at floor level | **Joker.** The soldering went hours before and most of his suit would not light, so the character was rewritten around the part that did. |
| r2 45.8 / 53.0 / 59.8 / 86.4 / 95.0 / 98.4 s | an amber blade, held, raised vertically, swung low | **Scorpion's flame sword.** Same papier-mache and LED build. |
| r1 28.6 / 36.2 s | a blue lightning bolt, with the stage flooding blue at the same moment | **A cloth panel of addressable LEDs**, not anything on the suit. A central zigzag runs from the upper bound to the lower bound, up down up down, sharp. Above and below it sit a greater-than and a less-than chevron, also addressable, which fire the aftershocks around the main strike. A handler presses a button on the panel to land it exactly. The bolt pulses on and off through roughly 28 to 37 s rather than being held. |
| r1 whole round | full body outline in blue EL wire: hat, torso, arms, legs, boots | **Raiden.** |
| r2 whole round | full body outline in red | **Scorpion.** |
| r2 25.8 s | a red glove shape on a vertical pole, a lit box just below it | **The box and the boxing glove — a mid-round move, not the fatality.** The jack-in-the-box from the Mortal Kombat games: you are left holding it because there is nothing you can do, then the glove springs out on its PVC pipe and hits under the chin. The handler sits right behind the box, under the performer's chin, so the punch fires from inside the frame and the performer can react on the beat. A gag and a prank, which is a register Mortal Kombat is genuinely in. |
| r1 ~77.4-82.0 s, the round 1 fatality | the box blows; Raiden drops to his knees, his head goes dark, and a lit head with the hat travels away from the body | **A head swap.** Raiden's own head light turns off and a replica head mounted behind him turns on, this time with a spine built from the same LEDs and EL wire. Raiden's own head light turns off as he falls to his knees, and the replica head carries off in a different direction entirely. The body comes apart in a single cut, with no animation: one light out, another in. The brutality is carried entirely by the medium. |
| r2 122.6 / 128.0 s | a bright magenta and white object out on its own, nobody visibly holding it | **A machine gun, pulled from thin air by Joker**, because why not. He fires into Scorpion, and that starts Scorpion's fatality. Joker is in round 2 as well, present only through his props. |
| r2 3.8 / 53.0 s | a pale bar with a magenta end and a small green point above it, across the stage from Scorpion | **Joker again: the scythe, and the smile with a green tint added.** His face could not be shown, so the green of Joker's hair was put into the smile instead. The character is rebuilt out of whatever still lights. |
| the finale | a smile appearing on Scorpion's face | **Scorpion's mask is addressable too**, so Joker can scratch his own smile onto it. The signature mark transfers from the killer to the victim as the finisher. |
| r2, the teleport | one suit goes dark as an identical-looking one lights | **Two suits.** Tejas's is wired per part; Rudra's has one trigger for the whole suit, because he only has to exist as a silhouette. Rehearsed to the music so the two triggers land inside one beat. |

## Still to be explained

| When | What is on stage |
|---|---|
| r1 49.6 / 60.2 s | a white cone with a magenta tip, swung overhead as a slash |
| r2 25.8 s | a vertical red mark standing above Scorpion, like a struck exclamation, red haze below |

## The round 2 fatality, in order

1. **The fake win.** The audio fires the word "fatality" as though Scorpion has won it — but in a
   squeaky voice, not the game's. Scorpion believes he has taken the round.
2. **The bait** (r2 115.8 s). The lit box appears in front of him and he goes over to inspect it.
3. **The tap.** The scythe appears and taps him on the shoulder — and only the scythe. The smile
   is withheld. He turns.
4. **The ambush** (r2 122.6 / 128.0 s). Joker pulls a machine gun out of thin air and fires.
5. **The signature.** Joker scratches his own smile onto Scorpion's addressable mask.

## The visual reference

Joker is **Mr. Game and Watch, but Joker** — a flat figure drawn in lit segments on black, the
way the old LCD handhelds drew a character out of fixed bars rather than a picture.

**This was not the plan.** It is how he was reimagined after the soldering failed on certain
sections of his suit. What still lit was the smile, the rib cage and the scythe, and the
character was rebuilt from exactly that. And not only from what survived: parts that still
worked but **looked odd without the rest of the context around them were stripped out too**,
until what was left was the bare minimum that still read as Joker. A face that forms from its
centre, a weapon with no hand on it, and a skeleton that only appears when he is hit.

## How an effect becomes a transition

This is the thing worth taking away from the act. The vocabulary is tiny — a smile, a weapon, a
voice line — and the meaning comes from the **order they are fired in and what is held back**.

- **Entrance:** scythe, then the smile opening from its centre, then the voice. Weapon, face, sound.
- **The tap:** scythe alone, smile deliberately withheld. The same weapon now reads as a hand on
  the shoulder, because the face that would explain it is missing.

Nothing animates and nothing is programmed. Two people agree on exactly when one light goes out
and another comes on, and rehearse it to the music until it lands without counting.

## Not effects

The stage is **wooden**. The soft orange-red mass low in frame at r1 65.8 s, and the other
shapeless glows near the floor, are reflections off the boards, not lights of their own. The
same almost certainly explains the blue wash across the stage at r1 28.6 s: the lightning panel
spilling onto the floor rather than any stage lighting.

## Sound

The act takes **no audio in** — no microphone, nothing listening. But it does **fire sound out**:
Joker's voice line is on a button like any other effect, triggered by hand on the beat. Lights
and sound are the same kind of cue here.

## What the video cannot show

The skeleton flash is in the footage window but I cannot resolve it from the video. The source
is 720p, Joker is small and far from the camera, and the flash is shorter than the steps I
swept at. White structure does appear beside the smile between 35.5 and 37.5 s, which is
consistent, but the frames are not evidence of it either way. It is in this file on Tejas's
account, which is the right basis for it.

## Open readings of mine, possibly wrong

Everything Tejas has given about this act is fact. He phrases it loosely because he is
recalling it while speaking; that is not uncertainty. What follows is uncertainty of mine only.



## Not for the page without a decision

- The repo sketches are a later reconstruction from the video against a Tinkercad file, not what ran on stage.
- On the video the camera's exposure lifts the black-clad handlers into view. Live, nobody saw them.
