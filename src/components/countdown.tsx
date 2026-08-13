"use client";

import { Fragment, useEffect, useRef } from "react";

/** WayaSpot public launch — 1 January 2027, 00:00 Africa/Johannesburg (UTC+2). */
const LAUNCH_AT = Date.parse("2027-01-01T00:00:00+02:00");

const UNITS = [
  { key: "days", label: "Days", digits: 3 },
  { key: "hours", label: "Hours", digits: 2 },
  { key: "minutes", label: "Mins", digits: 2 },
  { key: "seconds", label: "Secs", digits: 2 },
  { key: "millis", label: "Millis", digits: 3 },
] as const;

type UnitKey = (typeof UNITS)[number]["key"];

function pad(value: number, size: number) {
  return String(Math.max(0, value)).padStart(size, "0");
}

function remainingParts(now: number) {
  const remaining = Math.max(0, LAUNCH_AT - now);
  return {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining % 86_400_000) / 3_600_000),
    minutes: Math.floor((remaining % 3_600_000) / 60_000),
    seconds: Math.floor((remaining % 60_000) / 1_000),
    millis: remaining % 1_000,
  };
}

export function Countdown() {
  const valueRefs = useRef<Partial<Record<UnitKey, HTMLSpanElement | null>>>({});
  const statusRef = useRef<HTMLParagraphElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const lastSecondRef = useRef(-1);

  useEffect(() => {
    let frame = 0;

    const tick = () => {
      const parts = remainingParts(Date.now());

      for (const unit of UNITS) {
        const node = valueRefs.current[unit.key];
        if (node) node.textContent = pad(parts[unit.key], unit.digits);
      }

      if (parts.seconds !== lastSecondRef.current && statusRef.current) {
        lastSecondRef.current = parts.seconds;
        statusRef.current.textContent = `${parts.days} days, ${parts.hours} hours, ${parts.minutes} minutes, ${parts.seconds} seconds remaining until launch`;
      }

      boardRef.current?.classList.add("is-live");
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="waya-countdown">
      <p ref={statusRef} className="waya-countdown-status">
        Countdown to WayaSpot launch on 1 January 2027
      </p>

      <div
        ref={boardRef}
        className="waya-countdown-board"
        role="timer"
        aria-label="Live countdown to 1 January 2027"
      >
        {UNITS.map((unit, index) => (
          <Fragment key={unit.key}>
            {index > 0 ? (
              <span className="waya-countdown-sep" aria-hidden="true">
                :
              </span>
            ) : null}
            <div
              className={
                unit.key === "millis"
                  ? "waya-countdown-unit waya-countdown-unit--ms"
                  : "waya-countdown-unit"
              }
            >
              <span
                ref={(node) => {
                  valueRefs.current[unit.key] = node;
                }}
                className="waya-countdown-value"
              >
                {pad(0, unit.digits)}
              </span>
              <span className="waya-countdown-label">{unit.label}</span>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
