import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

/*
  CustomCursor.jsx
  - Purpose:
    * Replace native cursor with a custom Alcovian cursor.
    * Show wings only while the user is moving the mouse.
    * Wings gently flap while moving.
    * Cursor smoothly follows pointer (lerp) using GSAP.
    * Scales when hovering interactive elements (data-cursor="interactive").
  - Animation effects:
    * Smooth position follow (gsap.to, short duration) => premium inertia.
    * Wing fade-in + repeating flap (gsap timeline) while moving.
    * Wing fade-out when idle, and stop the flap timeline.
    * Scale up on interactive hover (CSS + small GSAP tween).
*/

export default function CustomCursor() {
  const rootRef = useRef(null);         // container div that will be transformed
  const leftWingRef = useRef(null);     // left wing path
  const rightWingRef = useRef(null);    // right wing path
  const coreRef = useRef(null);         // core circle (optional scale)
  const flapTl = useRef(null);          // timeline for flapping
  const idleTimer = useRef(null);       // timer for detecting idle
  const hoverState = useRef(false);     // whether currently hovering interactive
  const pos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // initial styles
    const root = rootRef.current;
    const left = leftWingRef.current;
    const right = rightWingRef.current;
    const core = coreRef.current;

    if (!root || !left || !right || !core) return;

    // start with wings hidden
    gsap.set([left, right], { opacity: 0, transformOrigin: "center center", rotation: 0 });
    gsap.set(core, { scale: 1 });

    // helper: start flap timeline (if not already)
    const startFlap = () => {
      if (flapTl.current) return; // already running

      const tl = gsap.timeline({ repeat: -1, yoyo: true });
      // subtle flapping: rotate wings slightly and pulse opacity
      tl.to(left, { rotation: -8, duration: 0.18, ease: "sine.inOut" }, 0);
      tl.to(right, { rotation: 8, duration: 0.18, ease: "sine.inOut" }, 0);
      // slight alpha pulse to simulate glow flicker
      tl.to([left, right], { opacity: 0.9, duration: 0.18, ease: "sine.inOut" }, 0);
      tl.to([left, right], { opacity: 0.7, duration: 0.18, ease: "sine.inOut" }, 0.18);
      flapTl.current = tl;
    };

    // helper: stop flap timeline
    const stopFlap = () => {
      if (flapTl.current) {
        flapTl.current.kill();
        flapTl.current = null;
      }
      // animate wings back to hidden & reset rotation
      gsap.to([left, right], { opacity: 0, rotation: 0, duration: 0.28, ease: "power3.out" });
    };

    // move cursor smoothly (lerp)
    const moveCursor = (x, y) => {
      // small transform to center the svg
      gsap.to(root, { x: x - 30, y: y - 30, duration: 0.12, ease: "power3.out" });
    };

    // Detect hover on interactive elements to scale cursor
    const setHoverScale = (isHover) => {
      hoverState.current = isHover;
      gsap.to(core, { scale: isHover ? 1.15 : 1, duration: 0.18, ease: "power2.out" });
      gsap.to(root, { scale: isHover ? 1.06 : 1, duration: 0.18, ease: "power2.out" });
    };

    // mousemove handler
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      moveCursor(e.clientX, e.clientY);

      // show wings quickly
      gsap.to([left, right], { opacity: 0.85, duration: 0.12, ease: "power1.out" });
      startFlap();

      // reset idle timer
      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => {
        stopFlap();
      }, 600); // 600ms idle -> hide wings
    };

    // mouseover to detect interactive elements
    const onOver = (e) => {
      const target = e.target;
      const tag = target && target.tagName ? target.tagName.toLowerCase() : "";
      const interactive = ["a", "button", "input", "textarea", "select"].includes(tag) || !!target.closest?.("[data-cursor='interactive']");
      setHoverScale(interactive);
    };

    // hide native cursor
    document.body.style.cursor = "none";

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.body.style.cursor = "";
      if (idleTimer.current) clearTimeout(idleTimer.current);
      stopFlap();
    };
  }, []);

  // Inline SVG (your provided SVG) — we animate the left/right wing path elements by ref
  return (
    <div
      aria-hidden
      ref={rootRef}
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        transform: "translate3d(-9999px,-9999px,0)", // gsap will move it into view
        pointerEvents: "none",
        zIndex: 9999,
        width: 60,
        height: 60,
      }}
    >
      {/* Inline SVG with identifiable wing paths */}
      <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60">
        {/* Center dot (core) */}
        <circle ref={coreRef} cx="30" cy="30" r="10" fill="#e6ff00" />

        {/* Left wing (we animate this path) */}
        <path
          ref={leftWingRef}
          id="left-wing"
          d="M20 30 C10 25, 10 15, 22 13 C28 12, 30 18, 29 23 C28 29, 24 32, 20 30 Z"
          fill="#e6ff00"
          opacity="0.55"
        />

        {/* Right wing */}
        <path
          ref={rightWingRef}
          id="right-wing"
          d="M40 30 C50 25, 50 15, 38 13 C32 12, 30 18, 31 23 C32 29, 36 32, 40 30 Z"
          fill="#e6ff00"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
