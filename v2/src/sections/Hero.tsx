import { m, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { profile } from "@/data";
import { rise } from "@/lib/motion";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const opacity = useTransform(p, [0, 1], [1, 0.2]);
  const y = useTransform(p, [0, 1], [0, -96]);
  const scale = useTransform(p, [0, 1], [1, 0.92]);
  const cueOpacity = useTransform(p, [0, 0.25], [1, 0]);

  return (
    <section id="top" ref={ref} className="hero">
      <m.div className="pin" initial="hidden" animate="show">
        <m.div className="hero-inner" style={{ opacity, y, scale }}>
          <m.h1 className="eyebrow" variants={rise} custom={1}>
            {profile.name} · {profile.location}
          </m.h1>
          <p className="hero-title">
            <m.span className="line" variants={rise} custom={2}>
              I build interfaces
            </m.span>
            <m.span className="line" variants={rise} custom={3}>
              that <em>is</em> easy to use.
            </m.span>
          </p>
          <m.p className="hero-sub" variants={rise} custom={4}>
            {profile.role}. React, TypeScript and Node, end to end.
          </m.p>
        </m.div>
        <m.a
          href="#story"
          className="scroll-cue"
          style={{ opacity: cueOpacity }}
        >
          <span>Scroll</span>
          <i aria-hidden />
        </m.a>
      </m.div>
    </section>
  );
}
