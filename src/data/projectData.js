import spheroSwarm from "../assets/img-projects/sphero-swarm.gif";
import ukfMaze from "../assets/img-projects/ukf-maze.gif";
import xwingTrench from "../assets/img-projects/xwing-trench.png";
import xwingShip from "../assets/img-projects/xwing-ship.png";
import xwingAsteroids from "../assets/img-projects/xwing-asteroids.png";
import xwingMaze from "../assets/img-projects/xwing-maze.png";
import xwingTube from "../assets/img-projects/xwing-tube.png";
import xwingCancellation from "../assets/img-projects/xwing-cancellation.png";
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

export const proyectos = [
  {
    slug: "sphero-swarm",
    titulo: "Sphero Swarm Lab",
    subtitulo: "A fleet of rolling robots that a language model can drive",
    acento: "#5dcaa5",
    imagen: spheroSwarm.src,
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
          "Most of the real work happens on a bench app I can stand in front of with the robots on the floor. It drives one ball or the whole fleet, draws paths, and runs the measurement routines.",
          "A sphero can be driven forwards and backwards on the same command, with a sign. When a ball has to go somewhere it is facing almost directly away from, the usual answer is to swing the whole drive assembly round, which costs over two seconds of travelling the wrong way. The other answer is to leave it pointing where it is and drive it in reverse — the ball is already near the heading it needs, so there is no swing to pay for.",
          "Whether the firmware honours that, or quietly yaws anyway, is not something anyone can settle by reading code. So the bench has two modes and a button, and the experiment lives in a separate file that subclasses the original. The bench I have been running stays byte for byte the bench I was running. Delete the new file and the experiment vanishes without a trace.",
        ],
      },
      {
        h: "Formations, and roads instead of lines",
        p: [
          "The fleet holds named formations and rotates them about their own centre, either through a given angle or continuously at a set rate. Task assignment is the Hungarian algorithm, so the ball nearest a slot is the one that goes to it.",
          "Path following holds about 2.5 cm RMS error on the physical robots. The idea I keep coming back to is representing a trajectory as a road rather than a line — a band a little wider than the ball — so staying inside becomes a condition you can satisfy, instead of an error you are forever failing to drive to zero.",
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
    subtitulo: "Teaching a fixed camera to use something it alone can know",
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
    slug: "xwing-mppi",
    titulo: "X-Wing MPPI",
    subtitulo: "Flying a trench run with sampling control and no aerodynamics",
    acento: "#f0997b",
    imagen: xwingTrench.src,
    galeria: [
      { src: xwingShip.src, cap: "10,000 kg rigid body, thrust along the nose" },
      { src: xwingAsteroids.src, cap: "An asteroid field, with no pre-built map" },
      { src: xwingMaze.src, cap: "A 3D labyrinth, found by raycast" },
      { src: xwingTube.src, cap: "A corridor under a gravity field that shifts" },
      { src: xwingCancellation.src, cap: "The observer working out what gravity is doing" },
    ],
    resumen:
      "A simulated X-wing down a procedural Death Star trench at 100 m/s, flown by guessing a thousand futures every tick and blending them.",
    tecnologias: ["Python", "MuJoCo", "MPPI", "Control Systems"],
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
        h: "State",
        p: [
          "14 commits, 38 automated tests. The repository is private at the moment, so there is no code link here yet.",
        ],
      },
    ],
  },
  {
    slug: "football-rl",
    titulo: "Football RL — the Manager",
    subtitulo: "Can a coach who changes the plan mid-match beat the best fixed plan?",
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
    subtitulo: "Who has the ball, every frame, with no video at all",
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
    subtitulo: "Making a small movement count as a whole one",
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
    subtitulo: "A white cane that only speaks when you get it wrong",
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
    subtitulo: "Teaching a hexapod to walk, then getting it off the laptop",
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
    subtitulo: "Dividing the sky so that nobody wastes a battery",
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
    subtitulo: "TurtleBots, an overhead camera, and some honest shortcuts",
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
    subtitulo: "Finding everyone when all you have is rough distances",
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
    subtitulo: "My finger moves, its finger moves",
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
    subtitulo: "Learning manipulator control where mistakes are free",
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
    slug: "robarm-sim",
    titulo: "2D Arm Playground",
    subtitulo: "Inverse kinematics you can poke with a mouse",
    acento: "#9fe1cb",
    imagen: robarmSim.src,
    resumen:
      "A two-link arm you drive with a virtual joystick, or by clicking points on the floor to draw a path for it to follow.",
    tecnologias: ["Python", "Pygame", "Inverse Kinematics", "Splines"],
    demo: "https://github.com/tejasms03/robarm-sim/blob/main/robarm-sim_demo.mov",
    codigo: "https://github.com/tejasms03/robarm-sim",
    categoria: ["software", "mechanical"],
    historia: [
      {
        h: "What it is",
        p: [
          "A two-link planar arm in Pygame with its reachable workspace drawn, a joystick for driving the joints by hand, and three ways to hand it a path: a straight line between two clicks, a quadratic Bézier arc through three, or a Catmull-Rom spline through as many as you like.",
          "It is the simplest thing on this page, and it is here because being able to see the workspace and watch the end effector trace a spline through it taught me more about inverse kinematics than reading about it did.",
        ],
      },
    ],
  },
  {
    slug: "sound-reactive-lights",
    titulo: "Sound-Reactive Lights",
    subtitulo: "Microcontrollers, LEDs, and no particular justification",
    acento: "#fac775",
    imagen: iotLight.src,
    resumen:
      "Lighting effects driven by sound on Arduino boards. Built because it looks good in a dark room, which is a reason.",
    tecnologias: ["C++", "Arduino", "Embedded"],
    demo: "https://github.com/tejasms03/light-sound-syncro-act",
    codigo: "https://github.com/tejasms03/light-sound-syncro-act",
    categoria: ["embedded"],
    historia: [
      {
        h: "Honestly, it is just fun",
        p: [
          "Audio in, light patterns out, several boards each with its own character of effect. There is real signal processing in it, and real timing work to keep the response tight enough that it looks locked to the sound rather than chasing it.",
          "But I am not going to dress it up. I built it because a room full of lights reacting to music is a good thing to have made.",
        ],
      },
    ],
  },
];
