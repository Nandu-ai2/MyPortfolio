import { makeSurface } from "./Surface";
import React, { useRef, useEffect, useState } from "react";
const { cos, sin, PI, hypot } = Math,
  tau = PI * 2;
const forms = ["Signal knot", "Data orbit", "Wave field"];
const limit = (x, max = 1) => Math.max(-max, Math.min(max, x));

// Precompute three surfaces with matching topology, for continuous interpolation.
function surfaces(n, m) {
  const models = [[], [], []];
  for (let j = 0; j < n; j++) {
    for (let k = 0; k <= m; k++) {
      const t = (k / m) * tau,
        a = (j / n) * tau + t;
      const x = sin(t) + 2 * sin(2 * t),
        y = cos(t) - 2 * cos(2 * t),
        z = -sin(3 * t) * 1.15;
      const dx = cos(t) + 4 * cos(2 * t),
        dy = -sin(t) + 4 * sin(2 * t),
        dz = -3.45 * cos(3 * t),
        d = hypot(dx, dy),
        l = hypot(dx, dy, dz);
      const r = 0.75 + 0.105 * cos(3 * t) + 0.07 * cos(5 * a + 3 * t),
        u = r * cos(a),
        v = r * sin(a);
      models[0].push(
        x - (u * dy) / d - (v * dx * dz) / d / l,
        y + (u * dx) / d - (v * dy * dz) / d / l,
        z + (v * d) / l,
      );
      const radius = 2.46 + 0.78 * cos(a) + 0.21 * sin(6 * t + a);
      models[1].push(
        radius * cos(t),
        radius * sin(t),
        1.12 * sin(3 * t) + 0.85 * sin(a),
      );
      const b = j / (n - 1) - 0.5,
        f = sin(t / 2);
      models[2].push(
        6.7 * (k / m - 0.5),
        3.8 * b + 1.25 * f * sin(2 * t + b * 4),
        1.8 * f * cos(2 * t + b * 5),
      );
    }
  }
  return models.map((p) => Float32Array.from(p));
}
function sculpture(canvas, state) {
  const ctx = canvas.getContext("2d"),
    mobile = canvas.clientWidth < 500,
    n = mobile ? 36 : 48,
    m = mobile ? 96 : 120;
  const shapes = surfaces(n, m);
  const depthMap = new Float32Array((m + 1) * n);
  const bins = Array.from({ length: 128 }, () => []);
  const shades = Array.from(
    { length: 96 },
    (_, i) =>
      "hsl(" +
      (171 - i * 0.18) +
      ", " +
      (62 - i * 0.22) +
      "%, " +
      (5 + i * 0.93) +
      "%)",
  );
  const tones = new Uint8Array(depthMap.length);
  const xy = new Float32Array((m + 1) * n * 2);
  const size = canvas.width;
  ctx.setTransform(size / 600, 0, 0, size / 600, 0, 0);
  ctx.lineJoin = "round";
  return (time, p, weights) => {
    ctx.clearRect(0, 0, 600, 600);
    const roll = -0.36 + 0.19 * sin(time * 0.56) + p.x * 0.47 + p.scroll * 0.78;
    const pitch = 0.38 * sin(time * 0.62 + 0.9) - p.y * 0.91;
    const yaw = p.x * 0.87 + 0.19 * cos(time * 0.37);
    const c = cos(roll),
      s = sin(roll),
      ct = cos(pitch),
      st = sin(pitch),
      cy = cos(yaw),
      sy = sin(yaw);
    const [w0, w1, w2] = weights;
    const [A, B, C] = shapes;
    const pulse = time - state.tap;
    const stride = m + 1;
    for (let j = 0; j < n; j++) {
      for (let k = 0; k <= m; k++) {
        const index = j * stride + k,
          i = index * 3,
          h = index * 2,
          t = (k / m) * tau;
        const x = A[i] * w0 + B[i] * w1 + C[i] * w2;
        const y =
          A[i + 1] * w0 +
          B[i + 1] * w1 +
          C[i + 1] * w2 +
          0.48 * w2 * cos(3 * t + time * 2 + (j / n) * 4);
        const z =
          A[i + 2] * w0 +
          B[i + 2] * w1 +
          C[i + 2] * w2 +
          0.18 * sin(3 * t + time * 1.2);
        const X = x * cy - z * sy,
          Z = x * sy + z * cy,
          Y = y * ct - Z * st,
          depth = Z * ct + y * st;
        const scale =
          (64 + 2.6 * sin(time * 1.3) + p.speed * 3) *
          (1 + depth * 0.042) *
          (1 - 0.17 * p.scroll);
        let px = 300 + (X * c - Y * s) * scale,
          py = 276 + (Y * c + X * s) * scale;
        const dx = px - p.mx,
          dy = py - p.my,
          dist = dx * dx + dy * dy;
        const lens = (p.force * 15000) / (15000 + dist);
        px += lens * (dx * 0.48 - dy * 0.36);
        py += lens * (dy * 0.48 + dx * 0.36);
        if (pulse < 1.45) {
          const rx = px - state.tx,
            ry = py - state.ty,
            len = hypot(rx, ry);
          const bump =
            (38 *
              (1 - pulse / 1.45) *
              Math.exp(-(((len - pulse * 440) / 32) ** 2))) /
            (len + 1);
          px += rx * bump;
          py += ry * bump;
        }
        xy[h] = px;
        xy[h + 1] = py;
        depthMap[index] = depth + 0.46 * lens;
      }
    }
    // Sort quads by camera depth, then shade each from its projected normal.
    // Bucket sorting avoids allocating and sorting face objects every frame.
    const count = n * stride;
    for (let j = 0; j < n - (w2 > 0.5 ? 1 : 0); j++) {
      for (let k = 0; k < m; k++) {
        const a = j * stride + k,
          b = (a + stride) % count;
        const x = xy[2 * a],
          y = xy[2 * a + 1],
          z = depthMap[a];
        const ux = xy[2 * a + 2] - x,
          uy = xy[2 * a + 3] - y,
          uz = 64 * (depthMap[a + 1] - z);
        const vx = xy[2 * b] - x,
          vy = xy[2 * b + 1] - y,
          vz = 64 * (depthMap[b] - z);
        const nx = uy * vz - uz * vy,
          ny = uz * vx - ux * vz,
          nz = ux * vy - uy * vx;
        const inv =
          (nz < 0 ? -1 : 1) / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1);
        const shine = Math.max(0, (-0.34 * nx - 0.44 * ny + 0.83 * nz) * inv);
        const rim = (1 - nz * inv) ** 3;
        const lum =
          19 +
          6 * z +
          shine * 19 +
          shine ** 15 * 42 +
          rim * 38 +
          6 * cos(j * 1.2 + time);
        tones[a] = Math.min(95, Math.max(0, lum));
        const bin = Math.floor(
          64 + 3.8 * (z + depthMap[a + 1] + depthMap[b] + depthMap[b + 1]),
        );
        bins[Math.max(0, Math.min(127, bin))].push(a);
      }
    }
    ctx.lineWidth = 0.86;
    for (const bin of bins) {
      for (const i of bin) {
        const a = 2 * i,
          b = 2 * ((i + stride) % count);
        ctx.beginPath();
        ctx.moveTo(xy[a], xy[a + 1]);
        ctx.lineTo(xy[a + 2], xy[a + 3]);
        ctx.lineTo(xy[b + 2], xy[b + 3]);
        ctx.lineTo(xy[b], xy[b + 1]);
        ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle = shades[tones[i]];
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(xy[a], xy[a + 1]);
        ctx.lineTo(xy[a + 2], xy[a + 3]);
        ctx.strokeStyle = "rgba(198,255,236,.36)";
        ctx.stroke();
      }
      bin.length = 0;
    }
  };
}
export default function Flow() {
  const canvas = useRef(),
    [form, setForm] = useState(0);
  const [paused, pause] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const anim = useRef({ time: 0, tap: -10, form: 0, weights: [1, 0, 0] });
  function select(i) {
    anim.current.form = i;
    setForm(i);
  }
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => pause(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    const el = canvas.current,
      hero = el.closest(".hero"),
      state = anim.current;
    el.width = el.height = Math.min(
      1320,
      Math.max(820, el.clientWidth * devicePixelRatio),
    );
    const render = makeSurface(el, state, surfaces) || sculpture(el, state);
    const target = {
        x: 0,
        y: 0,
        mx: 300,
        my: 276,
        force: 0,
        speed: 0,
        scroll: 0,
      },
      p = { ...target };
    let id,
      last = 0;
    function move(e) {
      const rect = el.getBoundingClientRect(),
        x = ((e.clientX - rect.left) * 600) / rect.width,
        y = ((e.clientY - rect.top) * 600) / rect.height;
      target.x = limit((e.clientX / innerWidth - 0.5) * 2);
      target.y = limit((y - 276) / 300);
      target.mx = x;
      target.my = y;
      target.speed = limit(hypot(e.movementX, e.movementY) / 25);
      target.force = x > 0 && x < 600 && y > 0 && y < 560 ? 1 : 0;
    }
    function reset() {
      target.x = target.y = target.force = 0;
    }
    function ripple(e) {
      move(e);
      state.tap = state.time;
      state.tx = target.mx;
      state.ty = target.my;
    }
    function frame(now) {
      const dt = Math.min(50, now - last);
      last = now;
      state.time += dt / 1000;
      target.scroll = Math.max(0, limit(scrollY / hero.offsetHeight));
      for (const key in target)
        p[key] +=
          (target[key] - p[key]) *
          (1 - Math.exp(-dt / (key === "mx" || key === "my" ? 55 : 150)));
      target.speed *= 0.82;
      state.weights.forEach(
        (v, i) =>
          (state.weights[i] +=
            ((i === state.form ? 1 : 0) - v) * (1 - Math.exp(-dt / 205))),
      );
      render(state.time, p, state.weights);
      id = requestAnimationFrame(frame);
    }
    if (paused) state.weights = forms.map((_, i) => Number(i === state.form));
    render(state.time, p, state.weights);
    if (paused) return render.dispose;
    const obs = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(id);
      if (entry.isIntersecting) id = requestAnimationFrame(frame);
    });
    obs.observe(el);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    el.addEventListener("pointerdown", ripple);
    return () => {
      render.dispose?.();
      obs.disconnect();
      cancelAnimationFrame(id);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      el.removeEventListener("pointerdown", ripple);
    };
  }, [paused, paused ? form : null]);
  return (
    <div className="figure">
      <div className="grid" aria-hidden="true" />
      <div className="axes" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="caption mono">
        <span aria-live="polite">{forms[form]}</span>
        {forms.map((name, i) => (
          <button
            key={name}
            aria-label={"Show " + name}
            aria-pressed={i === form}
            onClick={() => select(i)}
          >
            0{i + 1}
          </button>
        ))}
        <button
          aria-label={
            paused ? "Play signal animation" : "Pause signal animation"
          }
          onClick={() => pause(!paused)}
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
      </div>
    </div>
  );
}
