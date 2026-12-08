"use client";

import { useEffect, useRef } from "react";

interface FeaturedVentureProps {
  name: string;
  tagline: string;
  href: string;
  domain: string;
  status: string;
  cta: string;
}

/**
 * The featured venture: the one reactive light surface in this view.
 * A soft gold highlight follows the pointer (lerped, so it glides rather
 * than snaps) and fades out on leave. Touch and Reduce Motion keep only the
 * static 1px top highlight.
 */
export default function FeaturedVenture({
  name,
  tagline,
  href,
  domain,
  status,
  cta,
}: FeaturedVentureProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduce) return;

    let raf = 0;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let started = false;

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.15;
      pos.y += (target.y - pos.y) * 0.15;
      el.style.setProperty("--mx", `${pos.x.toFixed(1)}px`);
      el.style.setProperty("--my", `${pos.y.toFixed(1)}px`);
      if (Math.abs(target.x - pos.x) > 0.5 || Math.abs(target.y - pos.y) > 0.5) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      if (!started) {
        pos.x = target.x;
        pos.y = target.y;
        started = true;
      }
      el.style.setProperty("--light", "1");
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      started = false;
      el.style.setProperty("--light", "0");
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden rounded-2xl bg-card-bg p-6 md:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ring-1 ring-inset ring-white/[0.08] transition-transform duration-150 ease-out active:scale-[0.99]"
      style={{ ["--mx" as string]: "0px", ["--my" as string]: "0px" }}
    >
      {/* Pointer light (desktop only; opacity driven by --light) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200 ease-out"
        style={{
          opacity: "var(--light, 0)",
          background:
            "radial-gradient(420px circle at var(--mx) var(--my), rgba(244, 184, 96, 0.12), transparent 70%)",
        }}
      />

      <div className="relative grid gap-6">
        <div>
        <p className="text-sm text-foreground/50">{status}</p>
        <h3 className="mt-2 font-serif text-[2rem] md:text-5xl font-medium leading-[1.1] tracking-[-0.02em] text-foreground">
          {name}
        </h3>
        <p className="mt-3 max-w-[48ch] text-base md:text-xl leading-normal text-foreground/70 text-pretty">
          {tagline}
        </p>
        </div>
        <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-base">
          <span className="text-accent-gold">
            {cta}
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="ml-1.5 inline-block align-[-1px] transition-transform duration-150 ease-out group-hover:translate-x-0.5"
            >
              <path d="M2 7h10M8 3l4 4-4 4" />
            </svg>
          </span>
          <span className="text-sm text-foreground/50">{domain}</span>
        </p>
      </div>
    </a>
  );
}
