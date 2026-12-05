"use client";

import { useCallback, useEffect, useRef, type PointerEvent } from "react";

type Options = {
  /** Auto-scroll speed in px per second (negative scrolls left). */
  speed?: number;
  /** Fully stops the belt, e.g. while a dialog is open or the user paused it. */
  paused?: boolean;
};

/** Pixels the pointer must travel before a press counts as a drag, not a click. */
const DRAG_THRESHOLD = 5;
/** How far the belt slows while hovered/focused, so cards are easy to hit. */
const SLOW_FACTOR = 0.15;

/**
 * Drives an endlessly looping, draggable belt.
 *
 * The track must contain three identical copies of the items side by side.
 * The hook moves the track and wraps the position by one copy's width, so the
 * loop never shows a seam. Position is written straight to the DOM from a
 * requestAnimationFrame loop; no React state changes per frame.
 */
export function useConveyor({ speed = -46, paused = false }: Options = {}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const beltRef = useRef<HTMLDivElement>(null);

  const s = useRef({
    offset: 0,
    velocity: 0, // px per ms, from the last flick
    factor: 1, // eased speed multiplier
    setWidth: 0,
    pressed: false,
    dragging: false,
    moved: 0,
    lastX: 0,
    lastT: 0,
    slow: false,
    visible: true,
    paused,
    reducedMotion: false,
  });

  useEffect(() => {
    s.current.paused = paused;
  }, [paused]);

  useEffect(() => {
    const state = s.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => (state.reducedMotion = motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);

    const measure = () => (state.setWidth = track.scrollWidth / 3);
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(track);

    const visibility = new IntersectionObserver(([entry]) => (state.visible = entry.isIntersecting));
    visibility.observe(viewport);

    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;

      if (state.visible && state.setWidth > 0) {
        if (!state.dragging) {
          const stopped = state.paused || state.reducedMotion;
          const target = stopped ? 0 : state.slow ? SLOW_FACTOR : 1;
          state.factor += (target - state.factor) * (1 - Math.exp(-dt / 180));
          state.offset += (speed * state.factor * dt) / 1000 + state.velocity * dt;
          state.velocity *= Math.exp(-dt / 350);
        }

        // Keep the position inside one copy's width so the loop is seamless.
        let wrapped = state.offset % state.setWidth;
        if (wrapped > 0) wrapped -= state.setWidth;
        state.offset = wrapped;

        track.style.transform = `translate3d(${wrapped}px, 0, 0)`;
        // Lets the belt's rail ticks (pure CSS) travel in step with the cards.
        beltRef.current?.style.setProperty("--belt-x", `${wrapped}px`);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      motion.removeEventListener("change", syncMotion);
    };
  }, [speed]);

  const onPointerDown = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const state = s.current;
    state.pressed = true;
    state.moved = 0;
    state.velocity = 0;
    state.lastX = event.clientX;
    state.lastT = performance.now();
  }, []);

  const onPointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const state = s.current;
    if (!state.pressed) return;

    const dx = event.clientX - state.lastX;
    const now = performance.now();
    state.moved += Math.abs(dx);

    if (!state.dragging && state.moved > DRAG_THRESHOLD) {
      state.dragging = true;
      viewportRef.current?.setPointerCapture(event.pointerId);
    }
    if (state.dragging) {
      state.offset += dx;
      const dt = Math.max(1, now - state.lastT);
      state.velocity = state.velocity * 0.7 + (dx / dt) * 0.3;
    }
    state.lastX = event.clientX;
    state.lastT = now;
  }, []);

  const endPress = useCallback(() => {
    const state = s.current;
    state.pressed = false;
    state.dragging = false;
    // The click that follows a drag still needs to read `moved`; clear it afterwards.
    window.setTimeout(() => (state.moved = 0), 60);
  }, []);

  /** True right after a drag, so card clicks can ignore it. */
  const wasDragged = useCallback(() => s.current.moved > DRAG_THRESHOLD, []);

  const slowDown = useCallback(() => (s.current.slow = true), []);
  const speedUp = useCallback(() => (s.current.slow = false), []);

  return {
    viewportRef,
    trackRef,
    beltRef,
    wasDragged,
    viewportProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endPress,
      onPointerCancel: endPress,
      onPointerEnter: (event: PointerEvent) => event.pointerType === "mouse" && slowDown(),
      onPointerLeave: (event: PointerEvent) => event.pointerType === "mouse" && speedUp(),
      onFocus: slowDown,
      onBlur: speedUp,
    },
  };
}
