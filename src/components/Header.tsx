"use client";

import { useEffect, useState } from "react";
import { Activity, Radio, Wifi } from "lucide-react";

export function Header() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
      setDate(
        now.toLocaleDateString("en-US", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        })
      );
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      id="system-header"
      className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-black/90 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-4 md:px-8 h-12">
        {/* Left: Logo */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs tracking-[0.3em] text-orange font-bold">
            ALTECH
          </span>
          <div className="hidden md:block h-4 w-px bg-border" />
          <span className="hidden md:block font-mono text-[10px] tracking-[0.15em] text-text-dim uppercase">
            Alternative Technologies
          </span>
        </div>

        {/* Center: Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {["SYSTEMS", "CHALLENGES", "SOLUTIONS", "CASE_LOGS"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-mono text-[10px] tracking-[0.2em] text-text-secondary hover:text-orange transition-colors duration-300 uppercase"
            >
              {item.replace("_", ".")}
            </a>
          ))}
        </nav>

        {/* Right: System Status */}
        <div className="flex items-center gap-3 md:gap-5">
          <div className="hidden md:flex items-center gap-2">
            <Activity className="w-3 h-3 text-green" />
            <span className="font-mono text-[10px] tracking-[0.15em] text-green uppercase">
              System: Operational
            </span>
          </div>
          <div className="h-4 w-px bg-border hidden md:block" />
          <div className="hidden md:flex items-center gap-2">
            <Radio className="w-3 h-3 text-text-dim" />
            <span className="font-mono text-[10px] text-text-dim">
              {date}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Wifi className="w-3 h-3 text-green" />
            <span className="font-mono text-xs text-text-primary tabular-nums">
              {time}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
