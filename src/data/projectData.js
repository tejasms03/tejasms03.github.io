import spheroShapeMorph from "../assets/img-projects/sphero-shape-morph.gif";
import spheroCircle from "../assets/img-projects/sphero-circle.gif";
import spheroFourOrbits from "../assets/img-projects/sphero-four-orbits.gif";
import spheroShapeMorphPlot from "../assets/img-projects/sphero-shape-morph-plot.png";
import spheroCirclePlot from "../assets/img-projects/sphero-circle-plot.png";
import ukfMaze from "../assets/img-projects/ukf-maze.gif";
import xwingTrench from "../assets/img-projects/xwing-trench.png";
import xwingShip from "../assets/img-projects/xwing-ship.png";
import xwingAsteroids from "../assets/img-projects/xwing-asteroids.png";
import xwingMaze from "../assets/img-projects/xwing-maze.png";
import xwingTube from "../assets/img-projects/xwing-tube.png";
import xwingCancellation from "../assets/img-projects/xwing-cancellation.png";
import xwingKick from "../assets/img-projects/xwing-kick.gif";
import xwingRate from "../assets/img-projects/xwing-rate.gif";
import xwingThruster from "../assets/img-projects/xwing-thruster.gif";
import rlFootball from "../assets/img-projects/rl-football.gif";
import mtahPossession from "../assets/img-projects/mtah-possession.png";
import motionBridge from "../assets/img-projects/motionbridge.gif";
import guidePlay from "../assets/img-projects/guideplay.gif";
import quadruped from "../assets/img-projects/quadruped.gif";
import mujocoArm from "../assets/img-projects/mujoco-arm.gif";
import mapper from "../assets/img-projects/mapper.gif";
import gestureFinger from "../assets/img-projects/gesture-finger.gif";
import multiRobot from "../assets/img-projects/multi-robot.jpeg";
import iotLight from "../assets/img-projects/iot-light.gif";
import droneSwarm from "../assets/img-projects/drone-swarm.gif";
import robarmSim from "../assets/img-projects/robarm-sim.gif";
import lapulga from "../assets/img-projects/lapulga.gif";
import lapulgaHero from "../assets/img-projects/lapulga-hero.png";
import lapulgaSigns from "../assets/img-projects/lapulga-signs.jpg";
import lapulgaCaddy from "../assets/img-projects/lapulga-caddy.png";

export const proyectos = [
  {
    slug: "sphero-swarm",
    titulo: "Sphero Swarm Lab",
    subtitulo: "Five Spheros, simulated and real behind one interface, holding formation to 2.5 cm while a language model issues the orders.",
    acento: "#5dcaa5",
    imagen: spheroShapeMorph.src,
    galeria: [
      { src: spheroCircle.src, cap: "Three balls sharing one circle of radius 60 cm, at 6x speed" },
      { src: spheroCirclePlot.src, cap: "The same run as the camera measured it: median positional error 1.7 cm" },
      { src: spheroFourOrbits.src, cap: "Four balls, each on its own 30 cm orbit, at 4x speed" },
      { src: spheroShapeMorphPlot.src, cap: "The shape morph, formation by formation: 22 moves, largest positional error 1.9 cm" },
    ],
    resumen:
      "Five Spheros on a lab floor, simulated and real behind one interface, holding formation to 2.5 cm while a language model gives the orders.",
    tecnologias: ["Python", "Reinforcement Learning", "Swarm Robotics", "LLM Agents", "Computer Vision", "BLE"],
    demo: "#",
    codigo: "https://github.com/tejasms03/spheroswarm",
    categoria: ["reinforcement", "multiagent", "software"],
    historia: [
      {
        h: "What I wanted",
        p: [
          "I wanted to see whether you could hand a swarm of cheap toy robots to a language model and still trust the floor. Not a demo where the model prints a plan and a human drives it — the model issues the actual commands, and the robots move.",
          "Everything else followed from that. If a model is going to drive, the fleet has to behave identically whether a robot is a simulation or a real ball on Bluetooth, because the model should never have to know which it is talking to.",
        ],
      },
      {
        h: "One interface, two kinds of robot",
        p: [
          "Every robot in the fleet is either simulated or driven over Bluetooth, in the same workspace, behind a single handle. Nothing above the fleet layer branches on which it is. I can run eight robots at my desk, bring three real ones in, and the code above does not change.",
          "An overhead camera recovers pose by colour and publishes it into the robot framework over RPC, so the fleet shows up as an agent with its own tool schemas. The model commands real robots through the same calls the test bench uses.",
          "The safety layer sits outside the model. Collision checking is not something I ask the model to remember — if it orders something that would put two balls in the same place, the layer below refuses. Safety that depends on a model behaving well is not safety.",
        ],
      },
      {
        h: "Learning to spread out without being told to",
        p: [
          "The coverage policies are trained in simulation with deliberate randomisation — command latency, motor lag, per-robot gain and heading bias all redrawn every episode. A policy trained at zero latency looks beautiful in simulation and oscillates the moment it meets a real radio.",
          "The reward says nothing about flocking or spacing. It only scores coverage. Spreading out is something the robots have to find, not something I wrote down for them.",
        ],
      },
      {
        h: "The bench, the taillight, and driving backwards",
        p: [
          "Most of the real work happens on a bench app I can stand in front of with the robots on the floor. It drives one ball or the whole fleet, draws paths, runs the measurement routines, and shows every result as it comes.",
          "A sphero can be driven forwards and backwards on the same command, with a sign. When a ball has to go somewhere it is facing almost directly away from, the usual answer is to swing the whole drive assembly round — at the measured corner rate that is over two seconds of travelling the wrong way, and it is what was ending the slalom runs. The other answer is to leave it pointing where it is and send the heading plus 180 with a negative speed. The ball is already near the bearing it needs, so there is no swing to pay for, and the negative speed carries it along.",
          "Whether the firmware honours that or quietly yaws anyway is not something anyone can settle by reading code, so the bench has two modes and a button that draws a path needing the manoeuvre. One mode sends the negative speed untouched; the other converts it the way the library would, into an ordinary forward command. Same path, same follower, one difference — run both and time the direction change.",
          "The experiment lives in a file that subclasses the app and swaps the one method every drive goes through. The bench I had been running stays byte for byte the bench I was running; delete the new file and the experiment is gone without a trace. There is a catch worth knowing: both status lights sit on the drive assembly, so a reversal that does yaw looks exactly like the spurious 180-degree flip the tracker throws away. The app is told the moment one is commanded and drops the flip check for a few frames, so the manoeuvre is not mistaken for the fault it resembles.",
          "The followability battery is 28 trials over 4,853 cm, driven against a simulated ball first and then the real one.",
        ],
      },
      {
        h: "Formations, and roads instead of lines",
        p: [
          "The fleet holds named formations and moves them as one shape: rotation about the formation's own centre through a given angle, continuous rotation at a set rate, and rotary translation — the whole structure turning while it travels. Which ball goes to which slot is settled by the Hungarian algorithm, so the assignment is the cheapest overall rather than the greedy one.",
          "The geometry is what limits it. The bar formation has an outer radius of 12.60 cm and so tops out at 18.95 rpm; the play formation is wider at 14.55 cm and tops out at 16.41 rpm. Both limits come from the same 25 cm/s cap on curved speed — spin a shape faster and the outermost ball is simply being asked to go quicker than it can. The tightest pair I can call is 25.20 cm apart, against a 25.1 cm floor, so the formations that look tightest are the ones closest to being impossible.",
          "Path following holds about 2.5 cm RMS error on the physical robots, 2.4 on a good run. The idea I keep coming back to is representing a trajectory as a road rather than a line — a band about 8.9 cm either side, a little wider than the ball — so staying inside becomes a condition you can satisfy instead of an error you are forever failing to drive to zero.",
          "The geometry has 34 tests of its own, and 72 pass across the formation, rotation and command layers together. This was demonstrated in the Motion Lab on 11 December 2026.",
        ],
      },
      {
        h: "One typed request, six robots",
        p: [
          "On 17 December 2026 the fleet ran a set of demos in which each one is a single typed request. The request gives the floor as 304.8 cm by 182.9 cm and every target as an x and y coordinate. The model turns that into tool calls and the balls move. The clip at the top of this page is one of them, at 24 times real speed.",
          "That one is a shape morph. Six balls form an equilateral triangle, a square, a rectangle, a pentagon and a hexagon in turn, moving one at a time while the others hold still. Over the 22 moves the median positional error where a ball stopped was 1.1 cm and the largest was 1.9 cm, measured by the overhead camera.",
          "Moving together is harder than stopping in place. Three balls sharing one circle of radius 60 cm held a median positional error of 1.7 cm, with a largest of 6.6 cm, and stayed within 0.01 of a lap of each other over 47 seconds. Four balls each circling its own 30 cm orbit held a median of 1.7 cm, with one excursion of 11.0 cm.",
        ],
      },
      {
        h: "What the robots actually are",
        p: [
          "Five balls, known by their Bluetooth names: SK-1FF3, SK-4C2C, SK-5640, SK-67D7 and SK-914A. They are not identical, and pretending they are is how you get a controller that works on one and not the next. Each has its own measured speed map and its own stopping distance.",
          "They are also toys. The batteries are mediocre, the IMU drifts, and one shell is scratched and gone cloudy, which the colour tracker notices even when I would rather it did not. A good part of this project is finding out how much you can ask of hardware that was never meant for any of it.",
        ],
      },
      {
        h: "What is not done",
        p: [
          "A sampling controller that plans three seconds ahead on every tick is written and has its arithmetic tests, but it has not been run on a ball yet. Until it has, it is maths, not a result.",
          "The repository, as measured on 12 December 2026: 159 commits, about 139,000 lines of Python, 106 test files.",
        ],
      },
    ],
  },
  {
    slug: "depth-gated-ukf",
    titulo: "Depth-Gated UKF",
    subtitulo: "A ceiling-mounted camera is shown the empty room once, so depth gating discards 307,200 pixels a frame and tracks on the few hundred that remain.",
    acento: "#85b7eb",
    imagen: ukfMaze.src,
    resumen:
      "A camera bolted to the ceiling knows what the room looks like empty. I used that to throw away 307,200 pixels and keep a few hundred.",
    tecnologias: ["Python", "UKF", "RealSense D435", "OpenCV", "A*", "ESP32"],
    demo: "https://github.com/tejasms03/depth-gated-ukf/blob/main/demo/ukf_maze_demo.mp4",
    codigo: "https://github.com/tejasms03/depth-gated-ukf",
    categoria: ["software", "embedded"],
    historia: [
      {
        h: "The idea",
        p: [
          "A camera mounted on a robot has to work out what is background and what is not, every frame, forever. A camera bolted to the ceiling does not. It can be shown the empty room once, and remember.",
          "That asymmetry is the whole project. I recorded a depth baseline of the workspace with nothing in it, and used it as a prior that a robot-mounted camera could never build.",
        ],
      },
      {
        h: "Throwing most of the frame away",
        p: [
          "Every frame, the depth baseline gates out anything matching the empty room. What survives is ray-cast against a cylinder sitting at the filter's current best guess of where the robot is, and each remaining pixel is weighted by how well it agrees on both depth and colour.",
          "A 307,200-pixel frame comes down to a few hundred pixels that actually say something. That is what makes it cheap enough to run the estimator and the planner together, at roughly 25 Hz, on one CPU.",
        ],
      },
      {
        h: "The maze on top",
        p: [
          "Once you know where the robot is, you can ask it to go somewhere. A grid is overlaid on the workspace through the camera homography, A* plans across the cells, and a rotate-then-translate controller executes the waypoints. The robot reaches its goals within about 11 cm.",
          "I also ran the obvious ablation — the same loop with colour only, no depth gating — to see how much of the behaviour really came from the depth prior. Those findings are qualitative; it is a comparison you watch rather than a number I would quote at you.",
        ],
      },
    ],
  },
  {
    slug: "la-pulga",
    titulo: "La Pulga",
    subtitulo: "A $350 PVC submarine with no cable and no radio, taking its commands through the camera in standard diver sign language.",
    acento: "#4cc9e8",
    imagen: lapulga.src,
    galeria: [
      { src: lapulgaHero.src, cap: "PVC frame, 4-inch hull, four thrusters" },
      { src: lapulgaSigns.src, cap: "The command vocabulary, in diver signs" },
      { src: lapulgaCaddy.src, cap: "CADDY hand crops: what the classifier actually sees" },
    ],
    resumen:
      "A free-swimming underwater robot built from hardware-store PVC, with no cable and no radio. The camera is the command channel, because divers already have a sign language.",
    tecnologias: ["Python", "Computer Vision", "Raspberry Pi 5", "ONNX", "Visual Servoing", "PVC"],
    demo: "#",
    codigo: "#",
    categoria: ["software", "embedded", "mechanical"],
    historia: [
      {
        h: "The vehicle",
        p: [
          "A roughly $350 underwater robot made out of hardware-store PVC: a four-inch hull about 114 mm across and 305 mm long, a half-inch pipe frame, four thrusters. A Raspberry Pi 5 inside with a Pi Pico handling the motor timing, one forward camera behind a flat acrylic window, a depth sensor and an IMU.",
          "She has three controlled axes — forward, turn and up-down. No sideways, no roll, no pitch. She is a differential-drive robot with a depth channel, and she self-rights because the ballast hangs below the hull, so she always floats level whatever you do to her.",
          "She is free-swimming. No cable to the surface, which means no radio either, because radio does not travel through water.",
        ],
      },
      {
        h: "The camera is the command channel",
        p: [
          "That constraint is also the idea. Divers already have a standardised sign language, worked out long before robots, designed to be read by a human at a couple of metres in murk. So the robot watches the diver's hands. Zero bandwidth, no comms link, nothing to fail.",
          "There is no absolute positioning of any kind — no GPS, no acoustics, nothing. Every behaviour has to come out of the camera, the depth sensor and the IMU. That rules out a whole category of answers before you start.",
        ],
      },
      {
        h: "Two rules I will not bend",
        p: [
          "Nothing executes unless the wake gesture was seen first, within about ten seconds. Two divers signalling each other throw gestures constantly, and the robot must not act on a conversation it is merely overhearing. It is the wake-word problem, underwater, with the safety consequences of a propeller.",
          "And the robot's vocabulary is its own. Thumb-up means end the dive and ascend in real diving — it does not mean go up a bit. Overloading a safety signal to save inventing a gesture would be the kind of shortcut that gets somebody hurt.",
          "There is also a hard minimum standoff the controller refuses to close, whatever a gesture said.",
        ],
      },
      {
        h: "Telling the diver you heard them",
        p: [
          "One RGB LED behind the bow window, three states: amber pulsing means listening, a green double flash means understood, red means say it again. No blink-counting — in murky water you cannot count flashes.",
          "This is functional, not decoration. Without an acknowledgement the diver repeats the gesture and the robot executes it twice.",
        ],
      },
      {
        h: "Measuring instead of assuming",
        p: [
          "The gesture work is built on CADDY, a public dataset of real underwater diver signals: 9,239 stereo pairs across eight dive sites with different water and light. The rule I care most about is splitting by site, never at random — consecutive frames are near-duplicates, so a random split leaks and hands you 95% accuracy that means nothing. Leave one site out, and report the spread across folds, because a model that scores 90% on seven sites and 55% on the eighth is telling you something about new water.",
          "I tested whether simple markers on the gloves would be a shortcut. Clean, they are detected 94 to 100% of the time. Sensor noise barely touches them, low contrast barely touches them, heavy JPEG barely touches them — but blur destroys them. At moderate blur a small marker drops to 4%. The lesson was that the enemy is motion and focus, not the water being dim.",
          "The classifier also has to be able to say \"that was not a command\". A six-way softmax will confidently label a diver adjusting their mask.",
        ],
      },
      {
        h: "Following, so far in simulation",
        p: [
          "The following controller keeps the diver centred by turning and holds range by driving forward, since it cannot move sideways at all. Over a 90-second simulated run with the diver circling at 2.6 m, bobbing, and swimming at up to half a metre per second, vision at 5 Hz: the target stayed in view for 99.8% of 450 frames, was lost once, and the mean horizontal offset was 0.11 where 1.0 is the frame edge.",
          "Range is estimated from apparent size, off by 0.08 m on average and 0.22 m at worst. It never came closer than the 1 m hard minimum, in 0% of frames.",
          "Those are simulation numbers and I would not present them as anything else. The first pool test is still ahead, and it runs on a USB tether even though the vehicle does not need one, because the first time you find out what the water does to your assumptions you want to be able to pull her back.",
        ],
      },
      {
        h: "What it has to run on",
        p: [
          "Three to five frames a second, end to end, on a Pi 5 with no GPU anywhere in the pipeline, leaving headroom for the control loop. Gestures are held for a second or two, so that is enough — but it does mean every model gets judged on milliseconds per frame on the actual board, not on accuracy alone.",
        ],
      },
    ],
  },
  {
    slug: "xwing-mppi",
    titulo: "X-Wing MPPI",
    subtitulo: "Sampling-based control learned properly: a thousand futures guessed and blended every tick, flying a procedural trench at 100 m/s.",
    acento: "#f0997b",
    imagen: xwingKick.src,
    galeria: [
      { src: xwingKick.src, cap: "A 120 m/s debris hit, same seed twice. Left: no learning, into the wall. Right: the ship learns the gravity its map is missing and gets through" },
      { src: xwingRate.src, cap: "Gravity changing three times faster. Red is the real pull, grey is the ship's wrong map, blue is map plus what it has learned" },
      { src: xwingThruster.src, cap: "A side thruster drops to half power mid-flight. The estimate shifts away from gravity to cover the missing thrust" },
      { src: xwingTrench.src, cap: "The procedural Death Star trench at 100 m/s" },
      { src: xwingShip.src, cap: "10,000 kg rigid body, thrust along the nose" },
      { src: xwingAsteroids.src, cap: "An asteroid field, with no pre-built map" },
      { src: xwingMaze.src, cap: "A 3D labyrinth, found by raycast" },
      { src: xwingTube.src, cap: "A corridor under a gravity field that shifts" },
      { src: xwingCancellation.src, cap: "The observer working out what gravity is doing" },
    ],
    resumen:
      "A simulated X-wing down a procedural Death Star trench at 100 m/s, flown by guessing a thousand futures every tick and blending them.",
    tecnologias: ["Python", "MuJoCo", "MPPI", "LQR", "Adaptive Control", "Control Systems"],
    demo: "#",
    codigo: "#",
    categoria: ["software"],
    historia: [
      {
        h: "Why this one exists",
        p: [
          "I wanted to learn sampling-based control properly, and I did not want to learn it on a cart-pole. So I built the trench run.",
          "It is a joke on the surface and completely serious underneath. The trench is procedural, it runs at 100 m/s, and nothing about it is forgiving.",
        ],
      },
      {
        h: "How it flies",
        p: [
          "Control is Model Predictive Path Integral. Every tick it samples 1,024 possible ways to fly for the next 70 steps, scores each one, blends them by how good they were, sends the first command of the blend and throws the rest away. It runs at 33 Hz.",
          "There is no aerodynamic model anywhere in it. Pure vacuum physics — a 10,000 kg rigid body with thrust along its nose and a reaction control system cancelling sideslip. The ship goes roughly where it is pointing because the RCS makes it, which is how a real free-flyer would have to do it.",
        ],
      },
      {
        h: "The part I am most pleased with",
        p: [
          "Flying corridors under a gravity field that changes strength and direction as you move through it. A disturbance observer works out what the field is doing purely from how the ship is failing to go where it was told, and cuts the gravity-model error by 92%.",
          "It also crosses asteroid fields, flies 3D labyrinths, and lands itself on surfaces it finds by raycast rather than surfaces it was told about.",
        ],
      },
      {
        h: "Flying a gravity field nobody mapped properly",
        p: [
          "The follow-on is a team project at NYU with Kamalam Sai Sivakumar, and the adaptive controller is hers. The ship starts with a wrong asteroid map: one of seven rocks missing, the rest off by about 20% in mass and 25 m in position. That leaves an average gravity error of 22 m/s2, enough to put the ship into the corridor wall in about two seconds.",
          "It learns the leftover pull while flying. Three numbers, re-estimated every 30 ms by least squares on the gap between where the ship predicted it would be and where it actually is, then cancelled by the thrusters along with the map. The tracking controller underneath never sees gravity at all.",
          "Across 18 seeds the gravity error drops from about 23 to 3.2 m/s2, and 16 of 18 runs survive an 80 m/s debris hit against 11 without learning. The honest part: a better estimate does not always mean more runs get through, because on some tests the failures come from speed and thrust limits rather than from the gravity error.",
        ],
      },
      {
        h: "State",
        p: [
          "49 automated tests, 11 of them on the gravity field alone — Newton check, free-fall against an independent integration, and the cancellation limit. The repository is private at the moment, so there is no code link here yet.",
        ],
      },
    ],
  },
  {
    slug: "football-rl",
    titulo: "Football RL — the Manager",
    subtitulo: "A coach policy that re-reads the match every ten seconds and re-instructs eleven players, tested against the best fixed plan.",
    acento: "#97c459",
    imagen: rlFootball.src,
    resumen:
      "A coach AI that re-reads the match every ten seconds and re-instructs eleven players. So far it keeps deciding the best instruction is the one it started with.",
    tecnologias: ["Python", "C++", "PPO", "Multi-Agent RL", "Google Research Football"],
    demo: "#",
    codigo: "https://github.com/tejasms03/rl_proj",
    categoria: ["reinforcement", "multiagent", "software"],
    historia: [
      {
        h: "The question",
        p: [
          "This is a team project at NYU and it has one headline question: does a manager that changes its instructions during a match beat the best single tactic played all the way through? I lead the manager group; a keeper, an outfield group and a scout are other people's work.",
          "The manager is a coach. Every ten seconds or so, and at every restart, it reads the score, the clock, how the opponent is playing and whether our plan is working, and writes an instruction block: three duties for each of the eleven players, their targets, and six team dials. The players carry it out. It is trained with the players frozen, so what is being learned is the instructions, not the football.",
        ],
      },
      {
        h: "Fixing the engine first",
        p: [
          "Google Research Football is a good environment and a slightly unrealistic game. If the mechanics are wrong then whatever the agents learn is a fact about the game, not about football. My changes touch 15 of its C++ files, rebuilt from source: ball flight, first touch, pass types, what the pitch does when it is wet.",
          "Reading the engine also settles arguments you would otherwise have in circles. Its pressing dial only changes how far the two nearest players chase, nothing else. Its keeper only comes out for one-on-ones — the code that would make it run to the ball is switched off. Two afternoons of reading source saved a lot of theorising about results that were really facts about the simulator.",
        ],
      },
      {
        h: "Proving the players can even follow an order",
        p: [
          "Before a manager can be judged, you have to know its instructions are executable. So there is a duty lab: the same match replayed from the same seed, once with the game's AI deciding and once with one instruction in force, measuring how often the duty was actually being met.",
          "18 of 21 duties work when scripted. Holding a defensive line went from being met 36% of the time to 96%, and the back four from 7.2 m off the line to half a metre. The ones that fail are the timing-dependent ones — third-man runs, crosses — and pinning an opponent's full-back is obeyed but doesn't actually keep him deeper.",
          "The most useful negative result: one player closing the ball down alone almost never reaches it. Winning the ball back is a team job, not an instruction you give to an individual. One duty was cut from the shortlist entirely for losing to the game's own AI.",
        ],
      },
      {
        h: "What actually happened",
        p: [
          "The manager collapses to compact. Trained with PPO, it learns to pick our compact shape and then stop changing anything — at entropy 0.05 as well, so it is not simply under-exploring.",
          "The pre-registered gate test asked whether switching styles beats just playing compact. It failed. The strength-gap test, sweeping both teams from 0.65 to 1.0, failed at every gap: compact was best each time. A teammate's wider sweep from 0.5 to 0.95 failed too, though it did show deep block drawing level when we are the weaker side.",
          "What compact does do is beat the game's hard AI: +0.81 ± 0.19 goal difference over 16 matches, and +0.32 ± 0.08 over 128 matches against mixed opponent styles. Both figures are means over matches, with the pass marks written down and dated before the runs started.",
        ],
      },
      {
        h: "What that changed",
        p: [
          "Switching the whole team's style is not worth training. That is now a decision rather than an open question, and it was bought with runs that failed.",
          "So the manager's room to move is per-player levers instead — telling one player to do one different thing — which is where the work went next. A runner lever works; marking was tried and dropped.",
          "The scout, which tries to read what style the opponent is playing, failed at 61% across seven classes. Collapsing three of those classes into a single label and reading continuously across the match instead of at one instant took it to 93% — 83% within the first thirty seconds, 95% by two and a half minutes.",
        ],
      },
      {
        h: "How it is kept honest",
        p: [
          "Pass marks are written down and dated before a run, and not changed afterwards. Results are reported as a mean plus or minus standard error over matches, with paired seeds. Every rung of the evaluation ladder that fails gets reported as failed.",
          "160 pytest tests in the main repository; a related marking repository has 178 test definitions.",
        ],
      },
    ],
  },
  {
    slug: "possession-labels",
    titulo: "Possession from Tracking Data",
    subtitulo: "199,319 frames of a match labelled home, away or dead from player and ball positions alone, with no video and no hand labels.",
    acento: "#4f9ae8",
    imagen: mtahPossession.src,
    resumen:
      "199,319 frames of a football match labelled home, away or dead — from positions alone, with no video and nothing labelled by hand.",
    tecnologias: ["Python", "Time Series", "Sequence Models", "NumPy"],
    demo: "#",
    codigo: "https://github.com/tejasms03/mtah-possession",
    categoria: ["software"],
    historia: [
      {
        h: "The task",
        p: [
          "A competition problem: given only the positions of the players and the ball, say who is in possession at every single frame of a match. No video to look at, no hand labels to learn from.",
          "The picture on the card is the actual submitted output for Barcelona against Athletic — blue for home, orange for away, grey for dead ball. The dark band across the middle is half time. You can read the shape of the match off it.",
        ],
      },
      {
        h: "What I built",
        p: [
          "Features from the geometry — who is nearest, how the ball is moving relative to each team, how those things have been trending — then a model over them, then a sequence model that treats the match as a run of states rather than a bag of independent frames. Possession is sticky, and a classifier that forgets that produces a flickering mess.",
          "The trained sequence model's weights are committed and run with plain NumPy, so reproducing the submission needs no deep-learning framework installed at all.",
        ],
      },
      {
        h: "Reproducibility, because I wanted to prove it",
        p: [
          "The whole pipeline rebuilds from scratch and produces a file byte-identical to what was submitted, checked against a recorded SHA-256. One command regenerates it, another verifies the hash.",
          "That mattered to me more than squeezing out another point of accuracy. A result you cannot regenerate is a result someone has to take your word for.",
        ],
      },
    ],
  },
  {
    slug: "motionbridge",
    titulo: "MotionBridge",
    subtitulo: "A webcam estimates a stroke survivor's partial arm movement and amplifies it into a complete gesture on screen, needing no controller and no grip.",
    acento: "#ed93b1",
    imagen: motionBridge.src,
    resumen:
      "A camera watches a stroke survivor's partial arm movement and turns it into a complete gesture on screen. No controller, no grip needed.",
    tecnologias: ["Python", "MediaPipe", "Kalman Filter", "PyOpenGL", "ESP32", "EMG"],
    demo: "https://github.com/tejasms03/MotionBridge/tree/main/demo",
    codigo: "https://github.com/tejasms03/MotionBridge",
    categoria: ["software", "embedded"],
    historia: [
      {
        h: "The idea",
        p: [
          "Rehabilitation after a stroke needs enormous numbers of repetitions, and the equipment that makes that bearable is usually expensive and usually needs a working grip — which is the thing that is missing.",
          "So: a webcam, and an amplification step. The system estimates the pose of the arm and scales a reduced range of motion up into a full gesture that drives a game. The patient moves as far as they can; the screen shows the movement completed.",
        ],
      },
      {
        h: "Keeping it steady",
        p: [
          "Monocular pose estimation is jittery, and jitter that gets amplified becomes unusable. Each joint runs through a constant-velocity Kalman filter with outlier gating, so a single bad frame is rejected rather than multiplied.",
          "An ESP32 streams two IMUs and surface EMG at 100 Hz alongside it, which gives a live movement-quality signal and lets muscle activation act as a trigger — all on commodity hardware.",
        ],
      },
      {
        h: "Credit",
        p: [
          "A team project, built with Bao Do and Anudamodaran Kumarakurup. Four therapeutic games sit on top of it.",
        ],
      },
    ],
  },
  {
    slug: "guideplay",
    titulo: "GuidePlay",
    subtitulo: "An instrumented cane that turns orientation and mobility drills — sweep width, tap rhythm, ground contact — into a game played entirely through vibration.",
    acento: "#efb264",
    imagen: guidePlay.src,
    resumen:
      "An instrumented cane that turns orientation and mobility practice into a game played entirely through vibration — no screen, no sound.",
    tecnologias: ["C", "Parallax Propeller", "MPU-6050", "Ultrasonic Sensing"],
    demo: "https://github.com/tejasms03/GuidePlay/blob/main/demo/guideplay_demo.mp4",
    codigo: "https://github.com/tejasms03/GuidePlay",
    categoria: ["embedded", "mechanical", "software"],
    historia: [
      {
        h: "The constraint that shaped everything",
        p: [
          "Learning to use a white cane well means drilling technique — sweep width, tap rhythm, keeping clear of the wall, actually touching the ground on both sides. It is repetitive, and feedback usually means an instructor standing there saying so.",
          "The obvious move is to add beeps. That is exactly the wrong move: a blind user's hearing is doing the spatial work, and filling it with a game's noise takes away the sense they are navigating with. So all the feedback is vibration, and nothing else.",
        ],
      },
      {
        h: "How it grades you",
        p: [
          "An IMU and three ultrasonic rangefinders on a Parallax Propeller board watch the sweep arc, the tap rhythm, the clearance from the wall and whether the tip is reaching the ground. The board drives three vibration motors in patterns.",
          "Modes are chosen by twisting the wrist rather than by pressing anything, because finding a small button on a cane you are already holding is its own problem.",
          "The part I like best: correct technique is silence. The motors only speak when you drift. You learn to feel the absence.",
        ],
      },
      {
        h: "Credit",
        p: ["A team project, built with Bao Do and Anudamodaran Kumarakurup."],
      },
    ],
  },
  {
    slug: "legged-locomotion",
    titulo: "Legged Locomotion at TUM",
    subtitulo: "Six months at TUM's robotics institute: SAC gaits trained in simulation over Bézier-curve primitives, a quadruped designed and printed, policies moved onto real legs.",
    acento: "#7f77dd",
    imagen: quadruped.src,
    resumen:
      "Six months at a robotics institute in Munich: gaits learned in simulation, a quadruped designed and printed from scratch, and policies moved onto real legs.",
    tecnologias: ["Python", "Reinforcement Learning", "SAC", "PyBullet", "Fusion 360", "Dynamixel"],
    demo: "https://github.com/tejasms03/TUM_ri/blob/main/hexapod-movement-project.mp4",
    codigo: "https://github.com/tejasms03/TUM_ri",
    categoria: ["reinforcement", "mechanical", "software"],
    historia: [
      {
        h: "What I worked on",
        p: [
          "A research internship at the Technical University of Munich's robotics institute, from July to December 2024. I trained walking gaits for legged robots with reinforcement learning — Soft Actor-Critic, built on Stable-Baselines3, with Bézier-curve gaits underneath — and then moved the trained policies out of PyBullet and onto a physical hexapod.",
          "Alongside that I designed and 3D-printed a quadruped in Fusion 360, derived its inverse kinematics, and built the DC power system for both robots.",
        ],
      },
      {
        h: "The motor stack, and admitting a detour",
        p: [
          "First I wrote a plain Python library that could command each motor's angle. Then I tried to do it properly and prototyped ROS 2 motor nodes, working from notes I had written during an earlier multi-robot project where I had documented how the existing nodes on the TurtleBots talked to each other, and reverse-engineered the equivalents for Dynamixel servos.",
          "I was developing on a Mac. ROS 2 kept throwing dependency problems there and the work was slipping. So I dropped it and went back to the direct Python library that maps simulated joint angles onto servo commands.",
          "It worked just as well for porting the policies. The lesson I took was that the tool everyone uses is not automatically the tool that gets your robot walking this month.",
        ],
      },
      {
        h: "A note on results",
        p: [
          "The lab's results are confidential and I cannot share performance figures from it. The course report in the repository is public, but it is deliberately light on numbers.",
        ],
      },
    ],
  },
  {
    slug: "drone-swarm-voronoi",
    titulo: "Drone Swarm Target Tracking",
    subtitulo: "Voronoi partitioning gives each drone its own region, so the swarm tracks targets longer on less battery. Published in IEEE TVT.",
    acento: "#5dcaa5",
    imagen: droneSwarm.src,
    resumen:
      "Drones splitting the area between themselves by Voronoi partitioning, to follow targets for longer on less battery. Published in IEEE TVT.",
    tecnologias: ["Swarm Robotics", "Multi-Agent Systems", "Voronoi Partitioning", "Computer Vision"],
    demo: "https://github.com/tejasms03/drone_swarm/tree/main/demo",
    codigo: "https://github.com/tejasms03/drone_swarm",
    categoria: ["multiagent", "software"],
    enlaces: [{ label: "Read it on IEEE Xplore", href: "https://ieeexplore.ieee.org/document/11205986" }],
    historia: [
      {
        h: "The idea",
        p: [
          "A swarm of aerial vehicles following moving targets will happily waste itself: several drones chasing the same target, nobody watching an empty quarter, batteries draining on duplicated work.",
          "Voronoi partitioning gives each drone its own region, worked out from where everyone currently is, and the regions update as the targets move. Coverage becomes a consequence of the geometry rather than something a central planner has to keep arranging.",
        ],
      },
      {
        h: "Published",
        p: [
          "A. Elhence, T. Sriganesh, V. Chamola, “Energy-Efficient Collaborative Target Tracking in AAV Swarms via Enhanced Voronoi Partitioning”, IEEE Transactions on Vehicular Technology, vol. 75, no. 4, pp. 6830–6845, April 2026.",
          "The reported results are 4.7 times longer tracking time and 57% less battery use per drone.",
        ],
      },
    ],
  },
  {
    slug: "multi-robot-task-allocation",
    titulo: "Multi-Robot Task Allocation",
    subtitulo: "One set of ROS 1 nodes per robot, ArUco markers overhead, and TurtleBot2s handing tasks between them across a gridded floor.",
    acento: "#b4b2a9",
    imagen: multiRobot.src,
    resumen:
      "Real TurtleBots handing tasks to each other across a gridded floor, located by markers on their heads. Not the cleverest thing I have built — but it ran.",
    tecnologias: ["ROS 1", "C++", "Python", "OpenCV", "ArUco", "A*"],
    demo: "https://github.com/tejasms03/Multi_robot_task_transfer/blob/main/End-Semester%20Report.pdf",
    codigo: "https://github.com/tejasms03/Multi_robot_task_transfer",
    categoria: ["multiagent", "software"],
    historia: [
      {
        h: "How it started, and how it changed",
        p: [
          "This was at BITS Pilani through the autonomous mobile robotics course, on real TurtleBot2 robots, one set of ROS 1 nodes per robot. I ran the whole ROS 1 setup from my Mac inside a virtual machine, which is its own small adventure.",
          "I was not deep into controls then, so the first version just used wheel odometry: turn, then drive, passing through the centre of each grid block as an anchor. It was not good enough. Odometry drifts, and nothing tells you that it has.",
          "So I put a camera on the ceiling and stuck an ArUco marker on each robot. The controller became turn-then-drive using the marker — its orientation says whether the robot is inside an aim band pointing at the next anchor, its position says how far is left. Anchors needed an acceptance radius, so that close enough counted as arrived.",
        ],
      },
      {
        h: "The shortcut I felt guilty about",
        p: [
          "I precomputed every A* path in the grid and stored them in a pickle file, so a lookup at run time is instant. At the time this felt like cheating.",
          "It is not, really — the grid is fixed and the paths cannot change — but it took me a while to be comfortable that choosing not to compute something is a legitimate engineering decision.",
          "Task transfers worked the same honest way: a robot drives to the border of its neighbour's cell, hands the task over, turns around and leaves. Which robot takes what is settled by a binary optimisation over the robots' remaining capacity.",
        ],
      },
      {
        h: "What it could not do",
        p: [
          "The robots did not roam freely, and there was no motion model anywhere in it. The paths were not repeatable; only the waypoints were.",
          "It was not the most technically advanced thing I have built. It worked, on real robots, in a real room, which at that point in my life was the thing I most needed to prove to myself.",
        ],
      },
    ],
  },
  {
    slug: "range-only-localization",
    titulo: "Localization from Noisy Ranges",
    subtitulo: "Nonlinear optimisation recovers where a group of agents are from noisy inter-agent distances alone: no GPS, no camera, no map.",
    acento: "#afa9ec",
    imagen: mapper.src,
    resumen:
      "Several agents work out where they all are using only noisy distance measurements between them — the kind an ultra-wideband radio gives you.",
    tecnologias: ["Python", "Multi-Agent Systems", "Nonlinear Optimization"],
    demo: "https://github.com/tejasms03/mapper/blob/main/mapper_demo.mov",
    codigo: "https://github.com/tejasms03/mapper",
    categoria: ["multiagent", "software"],
    historia: [
      {
        h: "The problem",
        p: [
          "Give a group of agents nothing but noisy measurements of how far apart they are — no GPS, no camera, no map — and ask them where they are. The geometry is in there, buried in the inconsistencies between measurements.",
          "I set it up as a nonlinear optimisation: find the arrangement of positions that best explains all the distances at once. What interested me is how gracefully it degrades. The estimate does not fail suddenly as the noise rises; it goes soft, and you can watch it go soft.",
        ],
      },
    ],
  },
  {
    slug: "gesture-finger",
    titulo: "Gesture-Controlled Finger",
    subtitulo: "MediaPipe reads the hand from a webcam, joint angles go to an Arduino, and a tendon-driven finger closes by the same percentage as mine.",
    acento: "#f5c4b3",
    imagen: gestureFinger.src,
    resumen:
      "A webcam watches my hand and a humanoid finger copies it. Small, direct, and the first time I made vision drive hardware in real time.",
    tecnologias: ["Python", "MediaPipe", "Arduino", "Computer Vision"],
    demo: "https://github.com/tejasms03/mediapipe_finger/blob/main/mediapipe_finger_demo.mp4",
    codigo: "https://github.com/tejasms03/mediapipe_finger",
    categoria: ["embedded", "software", "mechanical"],
    historia: [
      {
        h: "Why",
        p: [
          "There is a particular kind of satisfaction in the moment a camera first makes a motor move. This project mostly exists for that moment.",
          "Hand landmarks come from MediaPipe in Python, get turned into joint angles, and go to an Arduino that drives the finger's motors. The loop is short enough that it feels like the hardware is attached to you.",
        ],
      },
    ],
  },
  {
    slug: "mujoco-ur10e",
    titulo: "UR10e in MuJoCo",
    subtitulo: "A UR10e in MuJoCo, used to work through joint-space against task-space control as dynamics rather than as recipes.",
    acento: "#85b7eb",
    imagen: mujocoArm.src,
    resumen:
      "A UR10e simulated in MuJoCo, used to work through joint-space and task-space control properly rather than by analogy.",
    tecnologias: ["Python", "MuJoCo", "Control Systems"],
    demo: "https://github.com/tejasms03/mujoco_arm/tree/main/outputs",
    codigo: "https://github.com/tejasms03/mujoco_arm",
    categoria: ["software"],
    historia: [
      {
        h: "What it was for",
        p: [
          "I wanted to understand manipulator control as dynamics rather than as a set of recipes — joint space against task space, and what trajectory tracking actually costs when the arm has mass and the physics engine is not lying to you.",
          "A simulated UR10e is the right place to be wrong repeatedly. The experiments are small and the point is the understanding rather than any one result.",
        ],
      },
    ],
  },
  {
  "slug": "sound-reactive-lights",
  "titulo": "Mortal Kombat in EL Wire",
  "subtitulo": "Mime Club's inauguration act for Oasis, done in LEDs instead of shadow or UV: two Mortal Kombat rounds fought in wearable light suits on a blacked-out stage, in front of about 2,000 people.",
  "acento": "#e0452f",
  "resumen": "A stage act, not an installation. Mime Club performs a special act at the Oasis inauguration every year and it is always a shadow act or a UV act; we did it in LEDs. Two rounds of Mortal Kombat fought in wearable suits of EL wire and addressable LED, on a stage blacked out so completely that the line of a suit is the whole of what the audience can see. Nothing in it is automated: every light and every sound is fired by a person on a hidden trigger, rehearsed to the music like choreography. The soldering failed hours before the show, and the character we rebuilt around what still lit is the best thing in the act.",
  "tecnologias": [
    "EL wire",
    "Addressable LEDs",
    "ESP32",
    "Arduino",
    "Relays",
    "C++"
  ],
  "demo": "https://github.com/tejasms03/light-sound-syncro-act",
  "codigo": "https://github.com/tejasms03/light-sound-syncro-act",
  "imagen": iotLight.src,
  "categoria": [
    "embedded"
  ],
  "historia": [
    {
      "h": "The act",
      "p": [
        "Mime Club at BITS Pilani performs a special act at the Oasis inauguration every year, and it is always either a shadow act or a UV act. We decided to do it in LEDs instead. Mortal Kombat, two rounds, three fighters — Raiden, Joker and Scorpion — in front of roughly 2,000 people. You can hear the crowd on the recording."
      ]
    },
    {
      "h": "The stage is the dark",
      "p": [
        "Everything is blacked out. Nothing exists but the lit parts, so the outline of a suit is the entire image the audience gets of a character. There is no face and no costume, only a line in the dark, and that line has to carry the fighter on its own. The floor is wooden, so the brighter effects throw a reflection, and that is the only light the stage itself ever gives back."
      ]
    },
    {
      "h": "Two kinds of light, for two different jobs",
      "p": [
        "EL wire where a shape has to be drawn: it bends, so it models form — the body outlines, and later a rib cage, because bones are curved and EL wire takes a curve. Addressable LEDs where the light has to change: anything that opens, travels, pulses, or gets written onto something else."
      ]
    },
    {
      "h": "A board per prop",
      "p": [
        "Every suit and every addressable prop carried its own ESP32 or Arduino Uno, mixed by whatever the budget could cover. Each one is an independent node with its own trigger rather than a device wired back to a controller. That is what lets a handler carry a prop through the dark and fire it alone, and it is why losing one suit does not take the act down."
      ]
    },
    {
      "h": "Nothing is automated",
      "p": [
        "Triggers are hidden all over the suits and the performer fires them himself, following the rhythm. There is no microphone and nothing listening. Sound goes the other way — Joker's voice line sits on a button like any other cue. What reads as the lights tracking the music is a person hitting a switch on the beat, rehearsed until it lands without anyone counting."
      ]
    },
    {
      "h": "The props",
      "p": [
        "A club member who also worked with ADP, which builds the structures and displays for the fest theme, shaped the props in papier-mache; we fitted the LEDs, the wiring and the triggers. Joker's crowbar, cut to the shape of a scythe. Scorpion's flame sword. A jack-in-the-box. A boxing glove on a length of PVC pipe. And the lightning: a cloth panel with a zigzag running between an upper and a lower chevron, the chevrons firing the aftershocks around the main strike."
      ]
    },
    {
      "h": "Handlers in black",
      "p": [
        "People dressed head to foot in black move the props through the dark and switch them on and off. To the audience a weapon appears in the air where it should be and is gone when it should be gone. On the video the camera's exposure lifts the handlers into view; live, nobody saw them."
      ]
    },
    {
      "h": "The soldering went, hours before",
      "p": [
        "The joints gave out on certain sections of Joker's suit, and there was no time to rebuild them."
      ]
    },
    {
      "h": "Rebuilding Joker out of what was left",
      "p": [
        "We did not only keep what still lit. Parts that worked but looked odd without the rest of the context around them were stripped out as well, until only the pieces that read on their own were left: the smile, the rib cage, and the scythe. He became Mr. Game and Watch, but Joker — a flat figure drawn in lit segments, the way the old handhelds drew a character out of fixed bars instead of a picture. Green went into the smile to stand in for his hair. That was not the plan. It is what the failure left us, and it is better than the plan was."
      ]
    },
    {
      "h": "What an effect is, and what a transition is",
      "p": [
        "The vocabulary is tiny: a smile, a weapon, a voice. The meaning comes from the order they fire in and from what is held back. His entrance is the scythe, then the smile opening from its centre, then the voice — weapon, face, sound. Later the scythe appears alone with the smile deliberately withheld, and the same object now reads as a tap on the shoulder, because the face that would explain it is missing. Nothing animates and nothing is programmed. Two people agree on exactly when one light goes out and another comes on."
      ]
    },
    {
      "h": "The teleport",
      "p": [
        "In round two I was Scorpion. Rudra wore a suit that looked identical from the audience but was built differently: mine had a trigger for each separate part, his had one trigger for the whole suit, because his only job was to exist as a silhouette. Rewiring a full suit for that would have been wasted work. I turn off, he turns on. That is the entire mechanism, and it reads as teleportation because there is nothing else on stage to see."
      ]
    },
    {
      "h": "Round one ends with a head",
      "p": [
        "Raiden takes the box, and when it blows he drops to his knees and his head light goes out — while a replica head, hat and all, lights behind him with a spine built from the same wire, and travels off in another direction. The body comes apart in a single cut. One light out, another in, and the medium does the brutality."
      ]
    },
    {
      "h": "Round two ends with a signature",
      "p": [
        "The audio fires the word fatality as though Scorpion has won it, in a squeaky voice rather than the game's, and he believes he has taken the round. The lit box appears and he goes to inspect it. The scythe taps his shoulder — only the scythe. He turns, and Joker pulls a machine gun out of thin air and fires. Then the box, and the glove springing out of it on its pipe to catch him under the chin, with the handler right behind it so the punch comes from inside the frame and the performer can react on the beat. Last, Joker scratches his own smile onto Scorpion's mask, which is addressable for exactly that."
      ]
    },
    {
      "h": "The one time Joker has a body",
      "p": [
        "When the bolt lands on him, white EL wire fires a rib cage across his chest — the cartoon X-ray of electrocution, where you see the bones through the man. It is the only moment in the whole act where he is more than a mouth and a weapon, and it happens only because he is being hit."
      ]
    }
  ]
},
];
