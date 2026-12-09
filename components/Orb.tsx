"use client";

import { useRef } from "react";

export type OrbStatus = "idle" | "listening" | "thinking" | "speaking";

const MicIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="9" y="2.5" width="6" height="12" rx="3" fill="white" />
    <path d="M5 11a7 7 0 0 0 14 0" />
    <path d="M12 18v3.5" />
    <path d="M8.5 21.5h7" />
  </svg>
);

function Arcs({ side, level }: { side: "left" | "right"; level: number }) {
  const flip = side === "left" ? "scale(-1,1)" : undefined;
  return (
    // Centred with top + one inline transform only (Tailwind v4's translate utilities would add a second shift).
    <svg width="54" height="120" viewBox="0 0 54 120" className="absolute" style={{ top: "50%", [side]: -6, transform: `translateY(-50%) ${flip ?? ""}` }} aria-hidden>
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${8 + i * 14} ${22 - i * 8} Q ${30 + i * 14} 60 ${8 + i * 14} ${98 + i * 8}`}
          fill="none"
          stroke={i === 2 ? "#FF5A3C" : "#FF9A1F"}
          strokeWidth="5"
          strokeLinecap="round"
          className="arc"
          style={{ animationDelay: `${i * 0.15}s`, opacity: 0.3 + level * 0.7 }}
        />
      ))}
    </svg>
  );
}

export default function Orb({
  status,
  level,
  size = "lg",
  onClick,
  onPressStart,
  onPressEnd,
  label,
}: {
  status: OrbStatus;
  level: number;
  size?: "lg" | "md";
  /** Keyboard / assistive activation (Enter, Space, switch access) — behaves like a tap. */
  onClick: () => void;
  /** Finger or mouse goes down: listening can start at once, so no words are lost. */
  onPressStart?: () => void;
  /** Finger or mouse lifts: heldMs tells a tap from hold-to-talk. */
  onPressEnd?: (heldMs: number) => void;
  label: string;
}) {
  const px = size === "lg" ? 150 : 112;
  const box = px * 1.55;
  const downAt = useRef(0);
  const release = () => {
    if (!downAt.current) return;
    const held = performance.now() - downAt.current;
    downAt.current = 0;
    onPressEnd?.(held);
  };
  const pointer = !!(onPressStart && onPressEnd);
  return (
    <button
      type="button"
      aria-label={label}
      className="relative grid shrink-0 place-items-center outline-none select-none"
      style={{ width: box, height: box, touchAction: "none", WebkitTouchCallout: "none", WebkitUserSelect: "none" }}
      onPointerDown={
        pointer
          ? (e) => {
              if (e.button !== 0) return;
              try {
                e.currentTarget.setPointerCapture(e.pointerId); // keep the release even if the finger slides off
              } catch {}
              downAt.current = performance.now();
              onPressStart?.();
            }
          : undefined
      }
      onPointerUp={pointer ? release : undefined}
      onPointerCancel={pointer ? release : undefined}
      onContextMenu={(e) => e.preventDefault()} // long-press must not open the phone's menu
      // Pointer presses are handled above; a click with detail 0 comes from the keyboard or assistive tech.
      onClick={(e) => {
        if (!pointer || e.detail === 0) onClick();
      }}
    >
      <span className="orb-halo absolute rounded-full" style={{ width: px * 1.55, height: px * 1.55 }} aria-hidden />
      {status === "listening" &&
        [0, 1, 2].map((i) => (
          <span key={i} className="ripple absolute rounded-full border-[3px] border-coral/40" style={{ width: px, height: px, animationDelay: `${i * 0.6}s` }} aria-hidden />
        ))}
      {status === "listening" && (
        <>
          <Arcs side="left" level={level} />
          <Arcs side="right" level={level} />
        </>
      )}
      <span
        className={`orb ${status === "speaking" ? "speaking" : ""} ${status === "thinking" ? "thinking" : ""}`}
        style={{ width: px, height: px, transform: status === "listening" ? `scale(${1 + level * 0.16})` : undefined }}
      >
        {status === "speaking" ? (
          <span className="flex h-1/3 items-center gap-1.5" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="eq-bar block h-full w-2 rounded-full bg-white" style={{ animationDelay: `${i * 0.12}s` }} />
            ))}
          </span>
        ) : status === "thinking" ? (
          <span className="flex gap-2" aria-hidden>
            {[0, 1, 2].map((i) => (
              <span key={i} className="dot block h-3.5 w-3.5 rounded-full bg-white" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </span>
        ) : (
          <MicIcon size={px * 0.42} />
        )}
      </span>
    </button>
  );
}
