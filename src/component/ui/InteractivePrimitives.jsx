import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./InteractivePrimitives.css";

/* =========================================================
   1. 4-PETAL GEOMETRIC BOTANICAL CROSS MOTIF
   (Recurring signature Farm Minerals emblem used in Menu,
   Feature Cards, Trial Map Pins & Footer)
========================================================= */

export function BotanicalCross({ className = "", size = 18 }) {
  return (
    <svg
      className={`fm-botanical-cross ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 1.5C13.6 5.6 13.6 8.4 12 10.6C10.4 8.4 10.4 5.6 12 1.5Z"
        fill="currentColor"
      />
      <path
        d="M12 22.5C13.6 18.4 13.6 15.6 12 13.4C10.4 15.6 10.4 18.4 12 22.5Z"
        fill="currentColor"
      />
      <path
        d="M1.5 12C5.6 10.4 8.4 10.4 10.6 12C8.4 13.6 5.6 13.6 1.5 12Z"
        fill="currentColor"
      />
      <path
        d="M22.5 12C18.4 10.4 15.6 10.4 13.4 12C15.6 13.6 18.4 13.6 22.5 12Z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="1.35" fill="currentColor" />
    </svg>
  );
}

/* =========================================================
   2. RANDOM-ORDER WORD-BY-WORD REVEAL (GSAP SplitText equivalent)
   Deterministic pseudo-random per-word delay so headings
   shimmer organically into view without layout shift.
========================================================= */

function pseudoRandom(seed) {
  const x = Math.sin(seed * 97.13 + 19.47) * 10000;
  return x - Math.floor(x);
}

export function SplitWords({
  as: Tag = "span",
  text = "",
  className = "",
  baseDelay = 0,
  maxStagger = 460,
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () =>
      typeof window !== "undefined" &&
      (Boolean(
        window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
      ) ||
        !("IntersectionObserver" in window))
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  const lines = useMemo(() => {
    const rawLines = String(text).split("\n");
    let wordCounter = 1;
    return rawLines.map((line) =>
      line
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => {
          const seed = wordCounter++;
          const delay = Math.round(baseDelay + pseudoRandom(seed) * maxStagger);
          return { word, delay, key: `${seed}-${word}` };
        })
    );
  }, [text, baseDelay, maxStagger]);

  return (
    <Tag
      ref={ref}
      className={`fm-split-root ${visible ? "is-revealed" : ""} ${className}`.trim()}
      {...rest}
    >
      {lines.map((words, lineIdx) => (
        <React.Fragment key={lineIdx}>
          {lineIdx > 0 && <br />}
          {words.map((item, idx) => (
            <React.Fragment key={item.key}>
              <span
                className="fm-split-word"
                style={{ "--word-delay": `${item.delay}ms` }}
              >
                {item.word}
              </span>
              {idx < words.length - 1 ? " " : ""}
            </React.Fragment>
          ))}
        </React.Fragment>
      ))}
    </Tag>
  );
}

/* =========================================================
   3. SIGNATURE FARM MINERALS DOT-FRAMED BUTTON
   Rectangular 4.5px-radius frame with flanking dots:
   [ • EXPLORE SEEDS • ]
   Variants: "white" (outlined #F4EDE6), "green" (outlined #636F3D),
             "filled-white" (solid #FFFFFF, #404F1D text)
========================================================= */

export function DotButton({
  to,
  href,
  onClick,
  variant = "white",
  children,
  className = "",
  ...rest
}) {
  const classes = `fm-dot-btn fm-dot-btn--${variant} ${className}`.trim();
  const inner = (
    <>
      <span className="fm-dot-btn__bg" aria-hidden="true" />
      <span className="fm-dot-btn__content">
        <span className="fm-dot-btn__dot" aria-hidden="true" />
        <span className="fm-dot-btn__label">{children}</span>
        <span className="fm-dot-btn__dot" aria-hidden="true" />
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...rest}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick} {...rest}>
      {inner}
    </button>
  );
}

/* =========================================================
   4. ANIMATED HAIRLINE DIVIDER & STAT COUNTER
========================================================= */

export function DrawLine({ className = "" }) {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!("IntersectionObserver" in window)) {
      return undefined;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={`fm-draw-line ${drawn ? "is-drawn" : ""} ${className}`.trim()}
      aria-hidden="true"
    />
  );
}
