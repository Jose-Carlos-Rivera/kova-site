"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealOptions {
  stagger?: number;
  y?: number;
  duration?: number;
  ease?: string;
  start?: string;
}

/**
 * Staggers children of a container into view on scroll.
 * Attach the returned ref to the grid/container element.
 * Each direct child will animate in with a stagger.
 */
export function useStaggerReveal<T extends HTMLElement = HTMLDivElement>(
  selector = ":scope > *",
  opts: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const children = el.querySelectorAll(selector);
    if (!children.length) return;

    gsap.set(children, { opacity: 0, y: opts.y ?? 40 });

    const ctx = gsap.context(() => {
      gsap.to(children, {
        opacity: 1,
        y: 0,
        duration: opts.duration ?? 0.7,
        stagger: opts.stagger ?? 0.1,
        ease: opts.ease ?? "power3.out",
        scrollTrigger: {
          trigger: el,
          start: opts.start ?? "top 85%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [selector, opts.stagger, opts.y, opts.duration, opts.ease, opts.start]);

  return ref;
}

/**
 * Reveals a single element on scroll.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  opts: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.set(el, { opacity: 0, y: opts.y ?? 30 });

    const ctx = gsap.context(() => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: opts.duration ?? 0.8,
        ease: opts.ease ?? "power3.out",
        scrollTrigger: {
          trigger: el,
          start: opts.start ?? "top 85%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [opts.y, opts.duration, opts.ease, opts.start]);

  return ref;
}
