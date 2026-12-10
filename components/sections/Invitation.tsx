"use client";

import { Arrow, Button } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { useVisitDialog } from "@/components/ui/VisitDialog";
import { useAmbient } from "@/lib/hooks";
import { Bush, Cloud, Flower, Schoolhouse, Tree } from "@/components/art/Scenery";
import { SittingKid, WalkingKid } from "@/components/hero/kids";
import Eyebrow from "@/components/ui/Eyebrow";

/**
 * Stands where testimonials would normally go.
 *
 * We have no verified parent quotes for Tiny Troves, and the brief is explicit
 * that none should be invented. An honest invitation is stronger than an
 * anonymous five-star card — and it keeps the page trustworthy, which is the
 * whole point of this section.
 */
export default function Invitation() {
  const ref = useAmbient<HTMLElement>();

  return (
    <section ref={ref} className="relative overflow-hidden pb-[clamp(11rem,26vw,22rem)] pt-24 sm:pt-32">
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg, var(--color-cream) 0%, #DDF2FE 45%, #B5E3FB 100%)" }}
      />

      <Reveal className="relative z-[1] mx-auto max-w-[46rem] px-5 text-center sm:px-8">
        <Eyebrow className="mx-auto mb-5">Come and see</Eyebrow>

        <h2 className="text-title text-ink">
          Come experience <span className="italic text-coral-deep">Tiny Troves.</span>
        </h2>

        <p className="text-lede mx-auto mt-6 max-w-[44ch] text-ink-soft">
          We could fill this space with glowing quotes. We&apos;d rather you came on
          an ordinary Tuesday morning, watched the room for twenty minutes, and
          decided for yourself.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <VisitButton />
        </div>

        <p className="mt-5 text-[0.95rem] italic text-ink-soft">
          Open-door policy. No appointment strictly necessary — though it helps.
        </p>
      </Reveal>

      {/* the school, waiting at the end of the invitation */}
      <svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(10rem,24vw,20rem)] w-full"
        aria-hidden="true"
      >
        <Cloud x={250} y={112} s={1.2} />
        <Cloud x={1130} y={96} s={0.9} o={0.9} />
        <path d="M0 150q320-70 720-20t720-36V360H0Z" fill="#D9F3C5" />
        <Tree x={110} y={214} s={0.9} delay={0.3} />
        <Tree x={1330} y={206} s={0.95} hue="#93D67C" delay={1} />
        <path d="M0 208q340-56 720-8t720-28V360H0Z" fill="#C5ECAA" />
        <Tree x={470} y={270} s={1.3} delay={0.8} />
        <Tree x={980} y={274} s={1.15} hue="#93D67C" delay={1.5} />
        <Schoolhouse x={720} y={268} s={0.6} />
        <Bush x={600} y={272} s={0.66} />
        <Bush x={840} y={272} s={0.66} />
        <path d="M0 268q360-36 720 0t720-8V360H0Z" fill="#9FDD82" />
        <path d="M700 268c-6 24 40 30 24 92h104c-16-42 30-56-74-92Z" fill="#FBEBCB" />
        <g transform="translate(590 346) scale(0.78)"><WalkingKid skin="#F0C49B" hair="#5B3A2E" cut="short" top="var(--color-sky)" bottom="#3D6FB8" stride={18} joy /></g>
        <g transform="translate(880 348) scale(-0.78 0.78)"><SittingKid skin="#F3C9A5" hair="#4A342A" cut="pigtails" top="var(--color-coral)" bottom="var(--color-coral)" joy /></g>
        <Flower x={300} y={352} kind="daisy" delay={0} s={0.8} />
        <Flower x={1150} y={354} kind="buttercup" delay={0.7} s={0.8} />
      </svg>
    </section>
  );
}

function VisitButton() {
  const { open } = useVisitDialog();
  return (
    <Button onClick={open}>
      Book a Visit <Arrow />
    </Button>
  );
}
