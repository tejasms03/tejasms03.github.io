// Small, self-contained demos that sit in the empty margin of a project page.
// Each one is a working miniature of that page's method, not decoration.

const W = 360;
const clamp = (v, pad = 12) => Math.max(pad, Math.min(W - pad, v));
const rnd = (a, b) => a + Math.random() * (b - a);
const gauss = () => (Math.random() * 2 - 1 + (Math.random() * 2 - 1)) / 2;

/* ---------------------------------------------------------------- voronoi */
// Drones split the floor between them and slide to the middle of their own
// share. That is the coverage rule from the paper, running live.
function voronoi(api) {
  const S = 6; // grid step for the partition
  let sites = [
    { x: 110, y: 120 },
    { x: 240, y: 150 },
    { x: 170, y: 250 },
  ];
  const hue = ["#6fd3c7", "#e0a85f", "#8aa6f0", "#e07f9a", "#9ad36f", "#c79af0", "#f0d06f"];
  let own = new Int8Array((W / S) * (W / S));

  const partition = () => {
    let i = 0;
    for (let gy = 0; gy < W / S; gy++) {
      for (let gx = 0; gx < W / S; gx++, i++) {
        const x = gx * S + S / 2,
          y = gy * S + S / 2;
        let bi = 0,
          bd = Infinity;
        for (let s = 0; s < sites.length; s++) {
          const d = (sites[s].x - x) ** 2 + (sites[s].y - y) ** 2;
          if (d < bd) (bd = d), (bi = s);
        }
        own[i] = bi;
      }
    }
  };

  return {
    label: "Split the floor",
    status: () => `${sites.length} drones · click to add`,
    onClick(x, y) {
      if (sites.length >= 7) sites = [];
      sites.push({ x, y });
      api.msg("");
    },
    update(dt) {
      partition();
      // each drone drifts to the middle of the patch it owns
      const sx = new Float64Array(sites.length),
        sy = new Float64Array(sites.length),
        n = new Float64Array(sites.length);
      let i = 0;
      for (let gy = 0; gy < W / S; gy++)
        for (let gx = 0; gx < W / S; gx++, i++) {
          const o = own[i];
          sx[o] += gx * S + S / 2;
          sy[o] += gy * S + S / 2;
          n[o]++;
        }
      for (let s = 0; s < sites.length; s++) {
        if (!n[s]) continue;
        sites[s].x += (sx[s] / n[s] - sites[s].x) * Math.min(1, dt * 1.7);
        sites[s].y += (sy[s] / n[s] - sites[s].y) * Math.min(1, dt * 1.7);
      }
    },
    draw(ctx) {
      let i = 0;
      for (let gy = 0; gy < W / S; gy++)
        for (let gx = 0; gx < W / S; gx++, i++) {
          ctx.fillStyle = hue[own[i] % hue.length] + "1f";
          ctx.fillRect(gx * S, gy * S, S, S);
        }
      // borders
      i = 0;
      ctx.fillStyle = "rgba(255,255,255,0.16)";
      for (let gy = 0; gy < W / S; gy++)
        for (let gx = 0; gx < W / S; gx++, i++) {
          const r = gx < W / S - 1 && own[i] !== own[i + 1];
          const d = gy < W / S - 1 && own[i] !== own[i + W / S];
          if (r) ctx.fillRect(gx * S + S - 1, gy * S, 1.4, S);
          if (d) ctx.fillRect(gx * S, gy * S + S - 1, S, 1.4);
        }
      sites.forEach((s, k) => {
        ctx.fillStyle = hue[k % hue.length];
        ctx.beginPath();
        ctx.arc(s.x, s.y, 5.5, 0, 7);
        ctx.fill();
        ctx.strokeStyle = "rgba(0,0,0,0.5)";
        ctx.stroke();
      });
    },
  };
}

/* ------------------------------------------------------------------- mppi */
// Throw a few hundred guessed control sequences forward, score them, and
// steer with the weighted average. That is the whole controller.
function mppi(api) {
  const K = 34,
    T = 18,
    DT = 0.09;
  let ship = { x: 60, y: 300, th: -Math.PI / 3, v: 72 };
  let goal = { x: 300, y: 70 };
  let rocks = [
    { x: 150, y: 190, r: 26 },
    { x: 245, y: 150, r: 20 },
    { x: 120, y: 90, r: 18 },
  ];
  let rolls = [],
    pick = [],
    nudge = 0;

  const plan = () => {
    rolls = [];
    const costs = [];
    for (let k = 0; k < K; k++) {
      const seq = [];
      let x = ship.x,
        y = ship.y,
        th = ship.th,
        c = 0;
      const path = [{ x, y }];
      for (let t = 0; t < T; t++) {
        const u = gauss() * 3.4 + (t === 0 ? nudge : 0);
        seq.push(u);
        th += u * DT;
        x += Math.cos(th) * ship.v * DT;
        y += Math.sin(th) * ship.v * DT;
        path.push({ x, y });
        for (const r of rocks) {
          const d = Math.hypot(x - r.x, y - r.y);
          if (d < r.r + 7) c += 900 * (r.r + 7 - d);
        }
        if (x < 8 || x > W - 8 || y < 8 || y > W - 8) c += 2200;
      }
      c += Math.hypot(x - goal.x, y - goal.y) * 9;
      rolls.push({ path, seq });
      costs.push(c);
    }
    const lo = Math.min(...costs);
    const ws = costs.map((c) => Math.exp(-(c - lo) / 900));
    const Z = ws.reduce((a, b) => a + b, 0) || 1;
    rolls.forEach((r, i) => (r.w = ws[i] / Z));
    // the control it actually takes is the weighted blend, not the best single guess
    let u0 = 0;
    rolls.forEach((r) => (u0 += r.w * r.seq[0]));
    pick = [];
    let x = ship.x,
      y = ship.y,
      th = ship.th;
    for (let t = 0; t < T; t++) {
      let u = 0;
      rolls.forEach((r) => (u += r.w * r.seq[t]));
      th += u * DT;
      x += Math.cos(th) * ship.v * DT;
      y += Math.sin(th) * ship.v * DT;
      pick.push({ x, y });
    }
    return u0;
  };

  return {
    label: "Guess, score, steer",
    status: () => `${K} rollouts · click to set a target`,
    onClick(x, y) {
      goal = { x, y };
    },
    update(dt) {
      const u0 = plan();
      ship.th += u0 * dt * 6;
      ship.x += Math.cos(ship.th) * ship.v * dt;
      ship.y += Math.sin(ship.th) * ship.v * dt;
      if (ship.x < 8 || ship.x > W - 8 || ship.y < 8 || ship.y > W - 8) {
        ship.x = clamp(ship.x);
        ship.y = clamp(ship.y);
        ship.th += Math.PI * 0.6;
      }
      if (Math.hypot(ship.x - goal.x, ship.y - goal.y) < 16) {
        goal = { x: rnd(40, W - 40), y: rnd(40, W - 40) };
        api.msg("Reached.");
      }
    },
    draw(ctx) {
      for (const r of rocks) {
        ctx.fillStyle = "rgba(255,255,255,0.07)";
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, 7);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.22)";
        ctx.stroke();
      }
      // every guess it threw forward
      for (const r of rolls) {
        ctx.strokeStyle = `rgba(255,255,255,${0.13 + r.w * 0.6})`;
        ctx.beginPath();
        r.path.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.stroke();
      }
      // the blend it is flying
      ctx.strokeStyle = api.accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      pick.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(ship.x, ship.y)));
      ctx.stroke();
      ctx.lineWidth = 1;

      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.beginPath();
      ctx.arc(goal.x, goal.y, 7, 0, 7);
      ctx.stroke();

      ctx.fillStyle = api.accent;
      ctx.save();
      ctx.translate(ship.x, ship.y);
      ctx.rotate(ship.th);
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.lineTo(-6, 5);
      ctx.lineTo(-6, -5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    },
  };
}

/* -------------------------------------------------------------- formation */
// Drag the slots into any shape. It works out which ball takes which slot,
// then tells you how fast that shape can spin before the outside ball is
// asked to go quicker than it can.
function formation(api) {
  const CURVE_CAP = 25; // cm/s on a curve, measured on the bench
  const CM_PER_PX = 0.1; // panel is 36 cm across, so the default bar is the real one
  // the measured bar: 12.60 cm outer radius, 18.95 rpm
  let slots = [
    { x: 54, y: 180 },
    { x: 117, y: 180 },
    { x: 180, y: 180 },
    { x: 243, y: 180 },
    { x: 306, y: 180 },
  ];
  let balls = [
    { x: 70, y: 300 },
    { x: 140, y: 310 },
    { x: 210, y: 305 },
    { x: 280, y: 300 },
    { x: 320, y: 250 },
  ];
  let map = [0, 1, 2, 3, 4];
  let drag = -1;

  // exact for five: every ordering, cheapest total distance wins
  const assign = () => {
    const idx = [0, 1, 2, 3, 4];
    let bestP = idx.slice(),
      bestC = Infinity;
    const perm = (arr, k) => {
      if (k === arr.length) {
        let c = 0;
        for (let i = 0; i < 5; i++) c += Math.hypot(balls[i].x - slots[arr[i]].x, balls[i].y - slots[arr[i]].y);
        if (c < bestC) (bestC = c), (bestP = arr.slice());
        return;
      }
      for (let i = k; i < arr.length; i++) {
        [arr[k], arr[i]] = [arr[i], arr[k]];
        perm(arr, k + 1);
        [arr[k], arr[i]] = [arr[i], arr[k]];
      }
    };
    perm(idx, 0);
    map = bestP;
  };

  const metrics = () => {
    const cx = slots.reduce((a, s) => a + s.x, 0) / 5;
    const cy = slots.reduce((a, s) => a + s.y, 0) / 5;
    const rPx = Math.max(...slots.map((s) => Math.hypot(s.x - cx, s.y - cy)));
    const rCm = rPx * CM_PER_PX;
    const rpm = rCm > 0.5 ? (CURVE_CAP / rCm) * (60 / (2 * Math.PI)) : 0;
    return { cx, cy, rCm, rpm };
  };

  assign();
  return {
    label: "Build a formation",
    status: () => {
      const m = metrics();
      return `r ${m.rCm.toFixed(1)} cm · max ${m.rpm.toFixed(1)} rpm`;
    },
    onDown(x, y) {
      let bi = -1,
        bd = 18;
      slots.forEach((s, i) => {
        const d = Math.hypot(s.x - x, s.y - y);
        if (d < bd) (bd = d), (bi = i);
      });
      drag = bi;
    },
    onMove(x, y) {
      if (drag < 0) return;
      slots[drag].x = clamp(x, 18);
      slots[drag].y = clamp(y, 18);
      assign();
    },
    onUp() {
      drag = -1;
      const m = metrics();
      api.msg(`Wider shape, slower spin: ${m.rpm.toFixed(1)} rpm.`);
    },
    update(dt) {
      for (let i = 0; i < 5; i++) {
        const t = slots[map[i]];
        balls[i].x += (t.x - balls[i].x) * Math.min(1, dt * 2.2);
        balls[i].y += (t.y - balls[i].y) * Math.min(1, dt * 2.2);
      }
    },
    draw(ctx) {
      const m = metrics();
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.arc(m.cx, m.cy, m.rCm / CM_PER_PX, 0, 7);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 0; i < 5; i++) {
        const t = slots[map[i]];
        ctx.strokeStyle = "rgba(255,255,255,0.2)";
        ctx.beginPath();
        ctx.moveTo(balls[i].x, balls[i].y);
        ctx.lineTo(t.x, t.y);
        ctx.stroke();
      }
      slots.forEach((s) => {
        ctx.strokeStyle = "rgba(255,255,255,0.45)";
        ctx.setLineDash([2, 3]);
        ctx.beginPath();
        ctx.arc(s.x, s.y, 10, 0, 7);
        ctx.stroke();
        ctx.setLineDash([]);
      });
      balls.forEach((b) => {
        ctx.fillStyle = api.accent;
        ctx.beginPath();
        ctx.arc(b.x, b.y, 7, 0, 7);
        ctx.fill();
      });
    },
  };
}

/* ------------------------------------------------------------------ blind */
// No map, no target, no colours. Only a pulse that quickens as you get
// closer. That is the whole of the cane.
function blind(api) {
  let me = { x: 180, y: 300 };
  let aim = { x: 180, y: 300 };
  let target = { x: rnd(50, 310), y: rnd(50, 250) };
  let found = 0,
    beat = 0,
    flash = 0;

  const dist = () => Math.hypot(me.x - target.x, me.y - target.y);
  return {
    label: "Find it blind",
    status: () => `${found} found · no map, only the pulse`,
    onClick(x, y) {
      aim = { x, y };
    },
    update(dt) {
      const dx = aim.x - me.x,
        dy = aim.y - me.y,
        d = Math.hypot(dx, dy);
      if (d > 1) {
        const v = 78;
        me.x += (dx / d) * v * dt;
        me.y += (dy / d) * v * dt;
      }
      const near = Math.max(0, 1 - dist() / 260);
      beat += dt * (1.1 + near * 7.5); // quicker the warmer you are
      if (beat > 1) {
        beat = 0;
        flash = 1;
      }
      flash = Math.max(0, flash - dt * 4.5);
      if (dist() < 16) {
        found++;
        api.msg("Found it.");
        target = { x: rnd(40, 320), y: rnd(40, 260) };
      }
    },
    draw(ctx) {
      // the pulse, and nothing else that would give it away
      const r = 26 + flash * 52;
      ctx.strokeStyle = `rgba(255,255,255,${0.1 + flash * 0.5})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(me.x, me.y, r, 0, 7);
      ctx.stroke();
      ctx.lineWidth = 1;

      ctx.fillStyle = api.accent;
      ctx.beginPath();
      ctx.arc(me.x, me.y, 8, 0, 7);
      ctx.fill();

      ctx.fillStyle = `rgba(255,255,255,${0.1 + flash * 0.65})`;
      ctx.fillRect(14, W - 20, (W - 28) * (0.06 + flash * 0.94), 5);
    },
  };
}

/* ------------------------------------------------------------- possession */
// Positions only, no video. You call it, then the simple rule calls it, then
// the answer. Shapes are made up here: the match data is licensed and stays
// off this site.
function possession(api) {
  let you = 0,
    rule = 0,
    asked = 0;
  let frame = null,
    phase = "ask",
    picked = null;

  const make = () => {
    const truth = ["H", "A", "X"][Math.floor(Math.random() * 3)];
    const home = [],
      away = [];
    for (let i = 0; i < 9; i++) {
      home.push({ x: rnd(25, 335), y: rnd(25, 300) });
      away.push({ x: rnd(25, 335), y: rnd(25, 300) });
    }
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const mine = truth === "H" ? home : away;
    const theirs = truth === "H" ? away : home;
    let ball;
    // These are the shapes that make the job hard, not the easy ones.
    const kind = Math.random();
    if (truth === "X") {
      if (kind < 0.45) {
        // dead, but somebody is standing over it waiting to take it
        const p = pick(Math.random() < 0.5 ? home : away);
        ball = { x: p.x + rnd(-14, 14), y: p.y + rnd(-14, 14) };
      } else {
        for (let t = 0; t < 60; t++) {
          ball = { x: rnd(30, 330), y: rnd(30, 295) };
          const near = [...home, ...away].reduce((m, q) => Math.min(m, Math.hypot(q.x - ball.x, q.y - ball.y)), 1e9);
          if (near > 55) break;
        }
      }
    } else if (kind < 0.5) {
      const p = pick(mine);
      ball = { x: p.x + rnd(-10, 10), y: p.y + rnd(-10, 10) };
    } else if (kind < 0.8) {
      // contested: an opponent is actually the closer body
      const p = pick(mine);
      const o = pick(theirs);
      o.x = p.x + rnd(-20, 20);
      o.y = p.y + rnd(-20, 20);
      ball = { x: (p.x + o.x) / 2 + rnd(-5, 5), y: (p.y + o.y) / 2 + rnd(-5, 5) };
      o.x = ball.x + rnd(-11, 11);
      o.y = ball.y + rnd(-11, 11);
      p.x = ball.x + rnd(-19, 19);
      p.y = ball.y + rnd(-19, 19);
    } else {
      // in flight: it belongs to whoever played it, and it is near nobody
      const p = pick(mine);
      const ang = rnd(0, 6.28);
      ball = { x: clamp(p.x + Math.cos(ang) * rnd(62, 95)), y: clamp(p.y + Math.sin(ang) * rnd(62, 95)) };
    }
    // the baseline everyone reaches for first: whoever is nearest owns it
    let bd = 1e9,
      side = "H";
    home.forEach((p) => {
      const d = Math.hypot(p.x - ball.x, p.y - ball.y);
      if (d < bd) (bd = d), (side = "H");
    });
    away.forEach((p) => {
      const d = Math.hypot(p.x - ball.x, p.y - ball.y);
      if (d < bd) (bd = d), (side = "A");
    });
    const guess = bd > 46 ? "X" : side;
    return { truth, home, away, ball, guess };
  };
  frame = make();

  const NAME = { H: "home", A: "away", X: "dead" };
  return {
    label: "Who has the ball?",
    status: () => (asked ? `you ${you}/${asked} · nearest-player rule ${rule}/${asked}` : "click home / away / dead"),
    buttons: ["H", "A", "X"],
    onButton(k) {
      if (phase === "ask") {
        picked = k;
        asked++;
        if (k === frame.truth) you++;
        if (frame.guess === frame.truth) rule++;
        phase = "show";
        api.msg(
          `${NAME[frame.truth]} · you said ${NAME[k]} · rule said ${NAME[frame.guess]}`,
        );
      } else {
        frame = make();
        picked = null;
        phase = "ask";
        api.msg("");
      }
    },
    update() {},
    draw(ctx) {
      ctx.fillStyle = "rgba(255,255,255,0.04)";
      ctx.fillRect(10, 10, W - 20, W - 56);
      frame.home.forEach((p) => {
        ctx.fillStyle = "#5c9cf0";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 6, 0, 7);
        ctx.fill();
      });
      frame.away.forEach((p) => {
        ctx.fillStyle = "#e07f7f";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 6, 0, 7);
        ctx.fill();
      });
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(frame.ball.x, frame.ball.y, 4.2, 0, 7);
      ctx.fill();
      if (phase === "show") {
        ctx.strokeStyle = picked === frame.truth ? "#8ddc8d" : "#e86078";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(frame.ball.x, frame.ball.y, 15, 0, 7);
        ctx.stroke();
        ctx.lineWidth = 1;
      }
    },
  };
}

/* --------------------------------------------------------- trilateration */
// It knows how far it is from each anchor and nothing else. Drag an anchor
// and watch where it thinks it is move.
function ranges(api) {
  let anchors = [
    { x: 70, y: 80 },
    { x: 290, y: 95 },
    { x: 175, y: 300 },
  ];
  let truth = { x: 175, y: 165 };
  let est = { x: 120, y: 120 };
  let drag = -1;
  const NOISE = 7;
  let rs = anchors.map((a) => Math.hypot(a.x - truth.x, a.y - truth.y));

  const measure = () => {
    rs = anchors.map((a) => Math.hypot(a.x - truth.x, a.y - truth.y) + gauss() * NOISE);
  };
  measure();

  return {
    label: "Where am I?",
    status: () => `3 ranges, no bearing · off by ${Math.hypot(est.x - truth.x, est.y - truth.y).toFixed(0)} px`,
    onDown(x, y) {
      let bi = -1,
        bd = 20;
      anchors.forEach((a, i) => {
        const d = Math.hypot(a.x - x, a.y - y);
        if (d < bd) (bd = d), (bi = i);
      });
      if (bi < 0) {
        truth = { x: clamp(x), y: clamp(y) };
        measure();
      }
      drag = bi;
    },
    onMove(x, y) {
      if (drag < 0) return;
      anchors[drag] = { x: clamp(x, 20), y: clamp(y, 20) };
      measure();
    },
    onUp() {
      drag = -1;
    },
    update(dt) {
      measure();
      // walk the estimate downhill on the range errors: Gauss-Newton, by hand
      for (let it = 0; it < 6; it++) {
        let gx = 0,
          gy = 0;
        anchors.forEach((a, i) => {
          const d = Math.hypot(est.x - a.x, est.y - a.y) || 1e-6;
          const e = d - rs[i];
          gx += (e * (est.x - a.x)) / d;
          gy += (e * (est.y - a.y)) / d;
        });
        est.x -= gx * 0.22;
        est.y -= gy * 0.22;
      }
      est.x = clamp(est.x, 4);
      est.y = clamp(est.y, 4);
    },
    draw(ctx) {
      anchors.forEach((a, i) => {
        ctx.strokeStyle = "rgba(255,255,255,0.17)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, Math.max(2, rs[i]), 0, 7);
        ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        ctx.fillRect(a.x - 4, a.y - 4, 8, 8);
      });
      ctx.fillStyle = "rgba(255,255,255,0.3)";
      ctx.beginPath();
      ctx.arc(truth.x, truth.y, 5, 0, 7);
      ctx.fill();
      ctx.fillStyle = api.accent;
      ctx.beginPath();
      ctx.arc(est.x, est.y, 7, 0, 7);
      ctx.fill();
    },
  };
}

const GAMES = { voronoi, mppi, formation, blind, possession, ranges };

export function mount(name, host) {
  const make = GAMES[name];
  if (!make || !host) return;
  const cv = host.querySelector("canvas");
  const ctx = cv.getContext("2d");
  const msgEl = host.querySelector("[data-msg]");
  const statusEl = host.querySelector("[data-status]");
  const labelEl = host.querySelector("[data-label]");
  const btnWrap = host.querySelector("[data-buttons]");
  const accent = host.dataset.accent || "#9aa0ff";

  const api = { accent, msg: (t) => (msgEl.textContent = t) };
  const game = make(api);
  if (labelEl) labelEl.textContent = game.label;

  if (game.buttons && btnWrap) {
    btnWrap.classList.remove("hidden");
    const NAMES = { H: "home", A: "away", X: "dead" };
    game.buttons.forEach((k) => {
      const b = document.createElement("button");
      b.textContent = NAMES[k] || k;
      b.className =
        "rounded-md bg-white/[0.07] px-2 py-1 text-[11px] font-medium text-[#c2c2cc] transition-colors hover:bg-white/15";
      b.addEventListener("click", () => game.onButton(k));
      btnWrap.appendChild(b);
    });
  }

  const at = (e) => {
    const r = cv.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * W];
  };
  if (game.onClick) cv.addEventListener("click", (e) => game.onClick(...at(e)));
  if (game.onDown) {
    cv.addEventListener("pointerdown", (e) => {
      cv.setPointerCapture(e.pointerId);
      game.onDown(...at(e));
    });
    cv.addEventListener("pointermove", (e) => game.onMove && game.onMove(...at(e)));
    cv.addEventListener("pointerup", () => game.onUp && game.onUp());
  }

  let last = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    game.update(dt);
    ctx.clearRect(0, 0, W, W);
    game.draw(ctx);
    if (statusEl) statusEl.textContent = game.status();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  return host;
}

// Only show it beside the narrow story column: the header is a wider column
// and there is no room next to it.
export function revealBeside(host, selector) {
  const anchor = document.querySelector(selector);
  if (!anchor || !host) return;
  new IntersectionObserver(
    ([e]) => {
      host.style.opacity = e.isIntersecting ? "1" : "0";
      host.style.pointerEvents = e.isIntersecting ? "auto" : "none";
    },
    { rootMargin: "-90px 0px -15% 0px" },
  ).observe(anchor);
}
