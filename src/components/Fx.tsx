"use client";

import { useEffect, useState } from "react";

/** Types each role, pauses, deletes it, then moves to the next. Shows the first role without JS. */
export function TypedRoles({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [phase, setPhase] = useState<"hold" | "delete" | "type">("hold");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout>;
    if (phase === "hold") t = setTimeout(() => setPhase("delete"), 2200);
    else if (phase === "delete") {
      if (text.length) t = setTimeout(() => setText(text.slice(0, -1)), 35);
      else { setI((i + 1) % roles.length); setPhase("type"); }
    } else {
      const next = roles[i];
      if (text.length < next.length) t = setTimeout(() => setText(next.slice(0, text.length + 1)), 70);
      else setPhase("hold");
    }
    return () => clearTimeout(t);
  }, [phase, text, i, roles]);

  return (
    <span className="typed">
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true">{text}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  );
}

/** Moves a soft light under the cursor on any element with the .spot class. */
export function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);
  return null;
}
