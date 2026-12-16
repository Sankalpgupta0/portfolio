"use client";
import { useEffect, useState } from "react";

const ROLES = [
  "Full-Stack Engineer",
  "Backend Developer",
  "Node.js & TypeScript Dev",
  "React Developer",
];

/** Types and deletes a rotating list of roles. */
export function TypingRoles() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[index];
    let delay = deleting ? 40 : 80;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === full) return setDeleting(true);
      if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % ROLES.length);
        return;
      }
      setText(full.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index]);

  return (
    <span className="font-mono">
      <span className="text-white">{text}</span>
      <span className="inline-block w-[2px] h-[1em] align-[-0.15em] ml-1 bg-[#3B82F6] animate-pulse" />
      <span className="sr-only">{ROLES.join(", ")}</span>
    </span>
  );
}
