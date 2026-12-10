"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { m, useAnimationControls } from "motion/react";
import { useTroves, type TroveId } from "./troves";
import { StandingKid } from "./kids";

/**
 * The things in the hero picture that play back.
 *
 * Two rules carried over from the scene (see README, "Two SVG gotchas"):
 *  - a positioned <g> never animates; the motion lives on a child of it;
 *  - Motion pivots SVG transforms on the element's own bounding box, so
 *    anything that must turn about a fixed point (the swing's branch, the
 *    ball's floor) is driven by hand instead.
 */

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ shared */

/** A pokeable part of the picture: clickable, tappable and keyboard-operable. */
function Toy({
  id, label, onPoke, focusable = true, children,
}: {
  id: TroveId;
  label: string;
  onPoke: () => void;
  focusable?: boolean;
  children: ReactNode;
}) {
  const { available } = useTroves();
  return (
    <g
      role="button"
      aria-label={label}
      tabIndex={focusable && available.has(id) ? 0 : -1}
      className="toy"
      onClick={onPoke}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPoke();
        }
      }}
    >
      {children}
    </g>
  );
}

/* --------------------------------------------------------------------- sun */

/** Asleep until poked. Then it opens its eyes and puts its rays out. */
export function Sun({ x, y }: { x: number; y: number }) {
  const { find } = useTroves();
  const [awake, setAwake] = useState(false);
  const boing = useAnimationControls();

  const poke = () => {
    setAwake(true);
    find("sun");
    boing.start({ scale: [1, 1.14, 0.96, 1], transition: { duration: 0.6, ease: "easeOut" } });
  };

  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="190" fill="url(#sunGlow)" pointerEvents="none" />
      <Toy id="sun" label={awake ? "The sun, wide awake" : "The sun, fast asleep"} onPoke={poke}>
        <m.g animate={boing}>
          <m.g
            initial={false}
            animate={{ opacity: awake ? 1 : 0, scale: awake ? 1 : 0.7 }}
            transition={{ type: "spring", stiffness: 220, damping: 14 }}
          >
            <g className={awake ? "animate-spin-slow" : undefined}>
              {Array.from({ length: 12 }, (_, i) => (
                <path
                  key={i}
                  d="M0-68v-17"
                  transform={`rotate(${i * 30})`}
                  stroke="var(--color-yolk)"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              ))}
            </g>
          </m.g>

          <circle r="54" fill="#FFDE8A" />
          <circle r="54" fill="#FFF3CE" opacity="0.6" />

          <g stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" fill="none">
            {awake ? (
              <>
                <circle cx="-17" cy="-6" r="4" fill="var(--color-ink)" stroke="none" />
                <circle cx="17" cy="-6" r="4" fill="var(--color-ink)" stroke="none" />
                <path d="M-15 11q15 15 30 0" />
              </>
            ) : (
              <>
                <path d="M-24-6q7 6 14 0M10-6q7 6 14 0" />
                <path d="M-7 14q7 5 14 0" />
              </>
            )}
          </g>
          <circle cx="-31" cy="9" r="7" fill="var(--color-coral)" opacity={awake ? 0.45 : 0.25} />
          <circle cx="31" cy="9" r="7" fill="var(--color-coral)" opacity={awake ? 0.45 : 0.25} />
        </m.g>
      </Toy>
    </g>
  );
}

/* ------------------------------------------------------------------- cloud */

/** Drifts across the sky. Poke it and it rains for a moment. */
export function RainCloud({
  x, y, s, dur, delay, o = 1, focusable = false, onRain,
}: {
  x: number; y: number; s: number; dur: number; delay: number; o?: number;
  focusable?: boolean;
  onRain: () => void;
}) {
  const { find } = useTroves();
  const [shower, setShower] = useState(0); // 0 = dry, otherwise an id for the current shower
  const squish = useAnimationControls();
  const stop = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(stop.current), []);

  const poke = () => {
    find("cloud");
    onRain();
    setShower((n) => n + 1);
    squish.start({
      scaleX: [1, 1.1, 0.97, 1],
      scaleY: [1, 0.86, 1.04, 1],
      transition: { duration: 0.55, ease: "easeOut" },
    });
    clearTimeout(stop.current);
    stop.current = setTimeout(() => setShower(0), 2600);
  };

  return (
    <g style={{ animation: `drift-x ${dur}s linear ${delay}s infinite`, opacity: o }}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <Toy id="cloud" label="A cloud" onPoke={poke} focusable={focusable}>
          {shower > 0 && (
            <g key={shower} pointerEvents="none">
              {[-8, 6, 20, 34, 48, 60].map((dx, i) => (
                <g key={dx} transform={`translate(${dx} 36)`}>
                  <m.path
                    d="M0 0v9"
                    stroke="var(--color-sky-deep)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ y: 0, opacity: 0 }}
                    animate={{ y: 64, opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 0.7, delay: (i * 0.13) % 0.5, repeat: 2, ease: "easeIn" }}
                  />
                </g>
              ))}
            </g>
          )}
          <m.g animate={squish}>
            <path
              d="M0 26c-11 0-20-8-20-18S-11-10 0-10c3-11 13-19 25-19 13 0 24 9 26 21 12 1 21 10 21 21 0 12-10 21-22 21H0Z"
              fill="#fff"
              opacity="0.95"
            />
            <path
              d="M6 26c-9 0-16-6-16-14 0-3 1-6 2-8 4 6 11 10 19 10 4 0 8-1 11-3-1 8-8 15-16 15Z"
              fill="var(--color-sky-50)"
              opacity="0.7"
            />
          </m.g>
        </Toy>
      </g>
    </g>
  );
}

/** Arches over the school once it has rained. Drawn in the site's own colours. */
export function Rainbow({ show, cx, cy, r: outer }: { show: boolean; cx: number; cy: number; r: number }) {
  const bands = ["coral", "yolk", "sage", "sky", "lilac"];
  return (
    <g opacity="0.85" pointerEvents="none">
      {bands.map((c, i) => {
        const r = outer - i * 17;
        return (
          <m.path
            key={c}
            d={`M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}`}
            fill="none"
            stroke={`var(--color-${c})`}
            strokeWidth="17"
            initial={false}
            animate={{ pathLength: show ? 1 : 0, opacity: show ? 1 : 0 }}
            transition={{ duration: 1.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        );
      })}
    </g>
  );
}

/* -------------------------------------------------------------------- door */

const DOOR = "M132 290v-84a33 33 0 0 1 66 0v84Z";

/** Opens on a poke; a child comes to see who it is. Poke again to close. */
export function Door() {
  const { find } = useTroves();
  const [open, setOpen] = useState(false);

  const poke = () => {
    setOpen((o) => !o);
    find("door");
  };

  return (
    <Toy id="door" label={open ? "The school door, open" : "The school door"} onPoke={poke}>
      <clipPath id="doorway"><path d={DOOR} /></clipPath>
      <path d={DOOR} fill="url(#win)" />
      <g clipPath="url(#doorway)">
        <path d="M132 282h66v8h-66Z" fill="#E4C892" />
        <g transform="translate(165 292)">
          <m.g
            initial={false}
            animate={{ y: open ? 0 : 96 }}
            transition={{ type: "spring", stiffness: 240, damping: 17, delay: open ? 0.18 : 0 }}
          >
            <g className="animate-bob" style={{ animationDuration: "2.4s" }}>
              <StandingKid skin="#D9A579" hair="#3C2A24" cut="short" top="var(--color-lilac)" joy />
            </g>
          </m.g>
        </g>
      </g>
      {/* the leaf swings on its left edge */}
      <m.g
        initial={false}
        animate={{ scaleX: open ? 0.16 : 1 }}
        style={{ originX: 0 }}
        transition={{ type: "spring", stiffness: 170, damping: 19 }}
      >
        <path d={DOOR} fill="var(--color-sky)" />
        <path d="M132 290v-84a33 33 0 0 1 66 0v84" fill="none" stroke="var(--color-sky-deep)" strokeWidth="3.5" />
        <circle cx="185" cy="250" r="5" fill="var(--color-yolk-deep)" />
      </m.g>
      <path d="M132 290v-84a33 33 0 0 1 66 0v84" fill="none" stroke="var(--color-sky-deep)" strokeWidth="3.5" />
    </Toy>
  );
}

/* ------------------------------------------------------------------- swing */

/**
 * A real pendulum rather than a looped keyframe, so a poke can add a push and
 * the swing carries it, then settles back to its usual lazy arc on its own.
 */
export function Swing({ pivot, children }: { pivot: [number, number]; children: ReactNode }) {
  const [px, py] = pivot;
  const { find } = useTroves();
  const ref = useRef<SVGGElement>(null);
  const push = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const host = el.closest<HTMLElement>("[data-ambient]");

    const RAD = Math.PI / 180;
    const W = (2 * Math.PI) / 4.6;   // natural frequency: one swing every 4.6s
    const REST = 13 * RAD;           // the arc it settles to
    const MAX = 40 * RAD;
    let th = REST, om = 0, last = performance.now(), frame = 0;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      if (host?.dataset.ambient === "paused") return;

      if (push.current) {
        om += (om >= 0 ? 1 : -1) * push.current;
        om = Math.max(-MAX * W, Math.min(MAX * W, om));
        push.current = 0;
      }
      om -= W * W * th * dt;
      // Feed or bleed energy until the arc is back at REST.
      const energy = (th * th + (om / W) ** 2) / (REST * REST);
      om += om * 0.5 * Math.max(-1.6, 1 - energy) * dt;
      th += om * dt;
      el.setAttribute("transform", `rotate(${(th / RAD).toFixed(2)} ${px} ${py})`);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const poke = () => {
    push.current = 0.62;
    find("swing");
  };

  return (
    <g ref={ref} transform={`rotate(13 ${px} ${py})`}>
      <Toy id="swing" label="The swing" onPoke={poke}>
        <rect x={px - 36} y={py} width="72" height="140" fill="transparent" />
        {children}
      </Toy>
    </g>
  );
}

/* -------------------------------------------------------------------- tree */

type Leaf = { x: number; y: number; fall: number; drift: number; turn: number; fill: string; dur: number };

/** Shake the big tree and a few leaves come down. */
export function Canopy({ children }: { children: ReactNode }) {
  const { find } = useTroves();
  const shaker = useRef<SVGGElement>(null);
  const [gust, setGust] = useState<{ id: number; leaves: Leaf[] } | null>(null);
  const clear = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(clear.current), []);

  const poke = () => {
    find("tree");
    if (!reduced()) {
      shaker.current?.animate(
        [0, -6, 5, -3.5, 2, 0].map((d) => ({ transform: `rotate(${d}deg)` })),
        { duration: 800, easing: "ease-out" }
      );
    }
    const fills = ["var(--color-sage)", "#76C95F", "var(--color-sage-deep)", "#AEE596"];
    setGust((g) => ({
      id: (g?.id ?? 0) + 1,
      leaves: Array.from({ length: 7 }, (_, i) => ({
        x: -120 + Math.random() * 240,
        y: -350 + Math.random() * 150,
        fall: 150 + Math.random() * 110,
        drift: (Math.random() - 0.5) * 70,
        turn: (Math.random() < 0.5 ? -1 : 1) * (140 + Math.random() * 160),
        fill: fills[i % fills.length],
        dur: 1.3 + Math.random() * 0.9,
      })),
    }));
    clearTimeout(clear.current);
    clear.current = setTimeout(() => setGust(null), 2600);
  };

  return (
    <>
      <Toy id="tree" label="The big tree" onPoke={poke}>
        <g ref={shaker} style={{ transformOrigin: "0px -200px" }}>
          {children}
        </g>
      </Toy>
      {gust && (
        <g key={gust.id} pointerEvents="none">
          {gust.leaves.map((l, i) => (
            <g key={i} transform={`translate(${l.x} ${l.y})`}>
              <m.path
                d="M0-8q8 4 0 16q-8-12 0-16Z"
                fill={l.fill}
                initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                animate={{ x: l.drift, y: l.fall, rotate: l.turn, opacity: [1, 1, 0] }}
                transition={{ duration: l.dur, ease: "easeIn", opacity: { duration: l.dur, times: [0, 0.75, 1] } }}
              />
            </g>
          ))}
        </g>
      )}
    </>
  );
}

/* -------------------------------------------------------------------- book */

/** Letters, then numbers, float up out of the open book. */
export function Book({ held = false }: { held?: boolean }) {
  const { find } = useTroves();
  const [burst, setBurst] = useState(0);
  const flap = useAnimationControls();
  const clear = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(clear.current), []);

  const poke = () => {
    find("book");
    setBurst((n) => n + 1);
    flap.start({ scaleY: [1, 1.18, 0.96, 1], transition: { duration: 0.45, ease: "easeOut" } });
    clearTimeout(clear.current);
    clear.current = setTimeout(() => setBurst(0), 2400);
  };

  const chars = burst % 2 ? ["A", "B", "C"] : ["1", "2", "3"];
  const inks = ["var(--color-coral-deep)", "var(--color-sky-deep)", "var(--color-sage-deep)"];

  return (
    <Toy id="book" label={held ? "A child reading a picture book" : "A picture book"} onPoke={poke}>
      {/* when someone is holding it, the whole reader is the tap target */}
      {held
        ? <rect x="-70" y="-185" width="140" height="225" fill="transparent" />
        : <rect x="-54" y="-70" width="108" height="82" fill="transparent" />}
      <m.g animate={flap} style={{ originY: 1 }}>
        {held ? (
          <>
            {/* seen from the front: we get the covers, with a star on one */}
            <path d="M0 0-44-9v-30l44 8Z" fill="var(--color-sky)" stroke="var(--color-sky-deep)" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M0 0 44-9v-30l-44 8Z" fill="var(--color-sky)" stroke="var(--color-sky-deep)" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M22-33l3 6.4 7 .8-5.2 4.8 1.4 6.9-6.2-3.5-6.2 3.5 1.4-6.9-5.2-4.8 7-.8Z" fill="var(--color-yolk)" />
          </>
        ) : (
          <>
            <path d="M0 0-44-9v-30l44 8Z" fill="var(--color-cream)" stroke="var(--color-hairline)" strokeWidth="2" />
            <path d="M0 0 44-9v-30l-44 8Z" fill="#fff" stroke="var(--color-hairline)" strokeWidth="2" />
            <path d="M-34-24h20M-34-17h16M14-26h20M18-19h16" stroke="var(--color-ink-mute)" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
          </>
        )}
      </m.g>
      {burst > 0 && (
        <g key={burst} pointerEvents="none">
          {chars.map((ch, i) => (
            <g key={ch} transform={`translate(${-28 + i * 28} -34)`}>
              <m.text
                textAnchor="middle"
                fontSize="36"
                fontWeight="600"
                fill={inks[i]}
                style={{ fontFamily: "var(--font-display)" }}
                initial={{ y: 0, opacity: 0, scale: 0.5 }}
                animate={{
                  y: -130 - i * 16,
                  x: [0, 9, -7, 5],
                  rotate: [-10, 8, -5, 3],
                  scale: 1,
                  opacity: [0, 1, 1, 0],
                }}
                transition={{ duration: 1.9, delay: i * 0.15, ease: "easeOut" }}
              >
                {ch}
              </m.text>
            </g>
          ))}
        </g>
      )}
    </Toy>
  );
}

/* ------------------------------------------------------------------ blocks */

const BLOCKS = [
  { y: -22, c: "var(--color-coral)", fallen: { x: -5, y: 0, rotate: -7 } },
  { y: -44, c: "var(--color-yolk)",  fallen: { x: 31, y: 22, rotate: 96 } },
  { y: -66, c: "var(--color-sky)",   fallen: { x: 60, y: 44, rotate: 172 } },
];

/** Knock the tower over; it stacks itself again a moment later. */
export function Blocks() {
  const { find } = useTroves();
  const [down, setDown] = useState(false);
  const restack = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(restack.current), []);

  const poke = () => {
    find("blocks");
    if (down) return;
    setDown(true);
    restack.current = setTimeout(() => setDown(false), 1500);
  };

  return (
    <Toy id="blocks" label="A tower of blocks" onPoke={poke}>
      <rect x="-34" y="-78" width="68" height="84" fill="transparent" />
      {BLOCKS.map((b, i) => (
        <m.rect
          key={i}
          x="-11" y={b.y} width="22" height="21" rx="5" fill={b.c}
          initial={false}
          animate={down ? b.fallen : { x: 0, y: 0, rotate: 0 }}
          transition={
            down
              ? { type: "spring", stiffness: 210, damping: 13, delay: (2 - i) * 0.04 }
              : { type: "spring", stiffness: 300, damping: 17, delay: i * 0.13 }
          }
        />
      ))}
    </Toy>
  );
}

/* ----------------------------------------------------------------- friends */

/** Anyone standing in the picture. Poke them and they hop. */
export function Friend({
  x, y, s = 1, label, bob = false, focusable = false, reach = [34, 80], children,
}: {
  x: number; y: number; s?: number; label: string;
  bob?: boolean; focusable?: boolean;
  /** Half-width and height of the tap target, in the figure's own units. */
  reach?: [number, number];
  children: ReactNode;
}) {
  const { find } = useTroves();
  const hop = useAnimationControls();

  const poke = () => {
    find("friends");
    hop.start({
      y: [0, -38, 0, -12, 0],
      rotate: [0, -5, 4, -2, 0],
      transition: { duration: 0.8, times: [0, 0.3, 0.6, 0.8, 1], ease: "easeOut" },
    });
  };

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Toy id="friends" label={label} onPoke={poke} focusable={focusable}>
        <rect x={-reach[0]} y={-reach[1]} width={reach[0] * 2} height={reach[1] + 10} fill="transparent" />
        <m.g animate={hop}>
          <g className={bob ? "animate-bob" : undefined}>{children}</g>
        </m.g>
      </Toy>
    </g>
  );
}

/* -------------------------------------------------------------------- ball */

const GRAVITY = 2400;     // scene units / s²
const BOUNCE = 0.68;
const MAX_THROW = 1900;   // tops out near the top of the picture, so it never leaves for long

/**
 * Pick it up and throw it. Gravity, a floor and the edges of the picture do
 * the rest. A plain click (or Enter) gives it a kick instead.
 */
export function Ball({ x, y, r = 17 }: { x: number; y: number; r?: number }) {
  const { find, available } = useTroves();
  const outer = useRef<SVGGElement>(null);
  const squash = useRef<SVGGElement>(null);
  const spin = useRef<SVGGElement>(null);
  const [held, setHeld] = useState(false);

  const sim = useRef({
    x, y, vx: 0, vy: 0, turn: 0,
    held: false, frame: 0, last: 0,
    grabX: 0, grabY: 0,          // pointer offset from the ball's centre
    downX: 0, downY: 0,          // where the press started, in screen px
    lastX: x, lastY: y, lastT: 0, // previous drag sample, for throw velocity
    left: r, right: 1600 - r,
  });

  useEffect(() => () => cancelAnimationFrame(sim.current.frame), []);

  /** Screen point → the ball's own coordinate space (accounts for parallax and cropping). */
  const local = (clientX: number, clientY: number) => {
    const parent = outer.current?.parentNode as SVGGElement | null;
    const ctm = parent?.getScreenCTM();
    if (!ctm) return null;
    return new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
  };

  /** The picture's visible edges are the walls. */
  const measureWalls = () => {
    const svg = outer.current?.ownerSVGElement;
    if (!svg) return;
    const box = svg.getBoundingClientRect();
    const a = local(box.left, box.top), b = local(box.right, box.top);
    if (!a || !b) return;
    sim.current.left = Math.max(r, a.x + r);
    sim.current.right = Math.min(1600 - r, b.x - r);
  };

  const paint = () => {
    const s = sim.current;
    outer.current?.setAttribute("transform", `translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})`);
    spin.current?.setAttribute("transform", `rotate(${s.turn.toFixed(1)})`);
  };

  const step = (now: number) => {
    const s = sim.current;
    const dt = Math.min(0.05, (now - s.last) / 1000);
    s.last = now;

    if (!s.held) {
      s.vy += GRAVITY * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;

      if (s.y >= y) {
        s.y = y;
        if (s.vy > 320 && !reduced()) {
          squash.current?.animate(
            [{ transform: "scale(1.16, 0.82)" }, { transform: "scale(1, 1)" }],
            { duration: 220, easing: "ease-out" }
          );
        }
        s.vy = Math.abs(s.vy) < 130 ? 0 : -s.vy * BOUNCE;
        s.vx *= s.vy === 0 ? 1 - 2.4 * dt : 0.92; // rolling friction vs. a scuff on landing
      }
      if (s.x < s.left)  { s.x = s.left;  s.vx = Math.abs(s.vx) * 0.7; }
      if (s.x > s.right) { s.x = s.right; s.vx = -Math.abs(s.vx) * 0.7; }
      s.turn += ((s.vx / r) * dt * 180) / Math.PI;
    }

    paint();
    const resting = !s.held && s.y >= y && s.vy === 0 && Math.abs(s.vx) < 6;
    s.frame = resting ? 0 : requestAnimationFrame(step);
  };

  const run = () => {
    const s = sim.current;
    if (s.frame) return;
    s.last = performance.now();
    s.frame = requestAnimationFrame(step);
  };

  const kick = () => {
    const s = sim.current;
    measureWalls();
    s.vx = (Math.random() < 0.5 ? -1 : 1) * (240 + Math.random() * 360);
    s.vy = -1150;
    find("ball");
    run();
  };

  const onPointerDown = (e: React.PointerEvent<SVGGElement>) => {
    const p = local(e.clientX, e.clientY);
    if (!p) return;
    const s = sim.current;
    e.currentTarget.setPointerCapture(e.pointerId);
    measureWalls();
    s.held = true;
    s.vx = s.vy = 0;
    s.grabX = p.x - s.x;
    s.grabY = p.y - s.y;
    s.downX = e.clientX;
    s.downY = e.clientY;
    s.lastX = s.x;
    s.lastY = s.y;
    s.lastT = performance.now();
    setHeld(true);
    run();
  };

  const onPointerMove = (e: React.PointerEvent<SVGGElement>) => {
    const s = sim.current;
    if (!s.held) return;
    const p = local(e.clientX, e.clientY);
    if (!p) return;
    const now = performance.now();
    const dt = Math.max(0.008, (now - s.lastT) / 1000);
    s.x = Math.max(s.left, Math.min(s.right, p.x - s.grabX));
    s.y = Math.min(y, p.y - s.grabY);
    // Smoothed, so one jittery sample at release doesn't decide the throw.
    s.vx = s.vx * 0.6 + ((s.x - s.lastX) / dt) * 0.4;
    s.vy = s.vy * 0.6 + ((s.y - s.lastY) / dt) * 0.4;
    s.lastX = s.x;
    s.lastY = s.y;
    s.lastT = now;
  };

  const onPointerUp = (e: React.PointerEvent<SVGGElement>) => {
    const s = sim.current;
    if (!s.held) return;
    s.held = false;
    setHeld(false);
    const travelled = Math.hypot(e.clientX - s.downX, e.clientY - s.downY);
    if (travelled < 6) return kick();
    // A pause before letting go means a drop, not a throw.
    if (performance.now() - s.lastT > 90) s.vx = s.vy = 0;
    s.vx = Math.max(-MAX_THROW, Math.min(MAX_THROW, s.vx));
    s.vy = Math.max(-MAX_THROW, Math.min(MAX_THROW, s.vy));
    find("ball");
    run();
  };

  return (
    <g ref={outer} transform={`translate(${x} ${y})`}>
      <g
        role="button"
        aria-label="A ball. Drag to throw it, or press Enter to kick it"
        tabIndex={available.has("ball") ? 0 : -1}
        className="toy"
        style={{ touchAction: "none", cursor: held ? "grabbing" : "grab" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            kick();
          }
        }}
      >
        <circle r={r + 16} fill="transparent" />
        <g ref={squash} style={{ transformOrigin: `0px ${r}px` }}>
          <g ref={spin}>
            <circle r={r} fill="var(--color-yolk)" />
            <path d={`M${-r} 0h${r * 2}`} stroke="var(--color-coral)" strokeWidth="4" />
          </g>
        </g>
      </g>
    </g>
  );
}
