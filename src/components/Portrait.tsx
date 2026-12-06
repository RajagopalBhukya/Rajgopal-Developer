import { useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

import PortraitLayer from "./PortraitLayer";
export function Portrait({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null),
    start = useRef([0, 0]);
  const [active, setActive] = useState(false),
    [full, setFull] = useState(false);
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 480, damping: 48 }),
    sy = useSpring(y, { stiffness: 480, damping: 48 });
  const calm = useReducedMotion(),
    mask = useMotionTemplate`radial-gradient(circle at ${calm ? x : sx}px ${calm ? y : sy}px, black 82px,transparent 133px)`;
  function move(e: PointerEvent) {
    const r = ref.current!.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
    setActive(true);
  }
  return (
    <section
      className="hero"
      id="home"
      ref={ref}
      onPointerMove={move}
      onPointerLeave={() => setActive(false)}
      onPointerCancel={() => setActive(false)}
      onPointerDown={(e) => {
        start.current = [e.clientX, e.clientY];
        move(e);
      }}
      onPointerUp={(e) => {
        if (e.pointerType === "touch") {
          if (
            !(e.target as Element).closest("a,button") &&
            Math.hypot(
              e.clientX - start.current[0],
              e.clientY - start.current[1],
            ) < 7
          )
            setFull(!full);
          setActive(false);
        }
      }}
    >
      <div className="portrait-back">
        <PortraitLayer />
        <motion.div
          className="cyborg"
          style={{
            maskImage: full ? "none" : mask,
            WebkitMaskImage: full ? "none" : mask,
            opacity: active || full ? 1 : 0,
          }}
        >
          <PortraitLayer cyborg />
        </motion.div>
      </div>
      <div className="hero-tone" />
      <div className="hero-content">{children}</div>
      <div className="hero-foot">
        <a href="#about">
          Scroll to explore <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
