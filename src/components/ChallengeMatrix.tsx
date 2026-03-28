"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertTriangle,
  Thermometer,
  ShieldAlert,
  Gauge,
  Zap,
  Cpu,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ChallengeData {
  id: string;
  label: string;
  icon: React.ReactNode;
  designation: string;
  status: string;
  specs: {
    label: string;
    value: string;
    unit: string;
  }[];
  description: string;
  wireframeLines: number[];
}

const challenges: ChallengeData[] = [
  {
    id: "extreme-load",
    label: "EXTREME LOAD",
    icon: <Gauge className="w-4 h-4" />,
    designation: "CHL-001",
    status: "CRITICAL",
    specs: [
      { label: "MAX CAPACITY", value: "2,400", unit: "TONS" },
      { label: "OPERATING TEMP", value: "1,200", unit: "°C" },
      { label: "CYCLE RATING", value: "99.7", unit: "%" },
      { label: "STRESS FACTOR", value: "8.4", unit: "GPA" },
    ],
    description:
      "Custom-engineered structural solutions for loads exceeding conventional design limits. Our systems operate at 3x industry-standard capacity ratings with zero-compromise safety margins.",
    wireframeLines: [20, 45, 70, 85, 30, 55, 75, 90],
  },
  {
    id: "harsh-environments",
    label: "HARSH ENVIRONMENTS",
    icon: <Thermometer className="w-4 h-4" />,
    designation: "CHL-002",
    status: "ACTIVE",
    specs: [
      { label: "TEMP RANGE", value: "-60/+200", unit: "°C" },
      { label: "CORROSION RES", value: "CLASS V", unit: "ASTM" },
      { label: "IP RATING", value: "IP69K", unit: "" },
      { label: "MTBF", value: "45,000", unit: "HRS" },
    ],
    description:
      "Purpose-built equipment for extreme chemical, thermal, and physical environments. From deep-sea mining operations to desert solar installations.",
    wireframeLines: [35, 60, 80, 25, 50, 40, 65, 95],
  },
  {
    id: "system-failure",
    label: "SYSTEM FAILURE",
    icon: <ShieldAlert className="w-4 h-4" />,
    designation: "CHL-003",
    status: "MONITORING",
    specs: [
      { label: "RESPONSE TIME", value: "<0.3", unit: "SEC" },
      { label: "REDUNDANCY", value: "TRIPLE", unit: "MOD" },
      { label: "UPTIME", value: "99.99", unit: "%" },
      { label: "FAILSAFE MODES", value: "12", unit: "ACTIVE" },
    ],
    description:
      "Advanced predictive failure analysis and redundant system architecture. Our monitoring network detects anomalies 47 minutes before conventional systems.",
    wireframeLines: [15, 40, 65, 90, 35, 55, 75, 85],
  },
];

function CountUpNumber({ value, suffix = "" }: { value: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayed, setDisplayed] = useState(value);

  useEffect(() => {
    const numericPart = value.replace(/[^0-9.]/g, "");
    const numVal = parseFloat(numericPart);

    if (isNaN(numVal)) {
      setDisplayed(value);
      return;
    }

    const obj = { val: 0 };
    gsap.to(obj, {
      val: numVal,
      duration: 1.2,
      ease: "power4.out",
      onUpdate: () => {
        const formatted = obj.val >= 100
          ? Math.round(obj.val).toLocaleString()
          : obj.val.toFixed(numericPart.includes(".") ? numericPart.split(".")[1].length : 0);
        setDisplayed(value.replace(numericPart, formatted) + suffix);
      },
    });
  }, [value, suffix]);

  return <span ref={ref}>{displayed}</span>;
}

function WireframeVisual({ lines, color }: { lines: number[]; color: string }) {
  return (
    <div className="relative w-full h-48 md:h-64 border border-border">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-50" />

      {/* Wireframe lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 200">
        {lines.map((y, i) => (
          <motion.line
            key={i}
            x1={i % 2 === 0 ? 10 : 50}
            y1={y * 2}
            x2={i % 2 === 0 ? 290 : 250}
            y2={y * 2 + (i % 3 === 0 ? 20 : -10)}
            stroke={color}
            strokeWidth="0.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.76, 0, 0.24, 1] }}
          />
        ))}
        {/* Node points */}
        {lines.slice(0, 4).map((y, i) => (
          <motion.circle
            key={`node-${i}`}
            cx={30 + i * 80}
            cy={y * 2}
            r="3"
            fill={color}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.8 }}
            transition={{ duration: 0.4, delay: 0.5 + i * 0.15 }}
          />
        ))}
        {/* Connection paths */}
        <motion.path
          d={`M 30 ${lines[0] * 2} Q 150 ${lines[1] * 2} 270 ${lines[2] * 2}`}
          fill="none"
          stroke={color}
          strokeWidth="1"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        />
      </svg>

      {/* Corner brackets */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-orange" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-orange" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-orange" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-orange" />

      {/* Designation label */}
      <div className="absolute bottom-2 right-3">
        <span className="mono-label text-[8px]">WIREFRAME_RENDER // R-T</span>
      </div>
    </div>
  );
}

export function ChallengeMatrix() {
  const [activeChallenge, setActiveChallenge] = useState<string>(
    challenges[0].id
  );
  const sectionRef = useRef<HTMLElement>(null);

  const active = challenges.find((c) => c.id === activeChallenge)!;

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "top 50%",
          scrub: false,
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      id="challenges"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-4 md:px-8 lg:px-16"
    >
      {/* Section header */}
      <div className="mb-16 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-3 h-3 text-orange" />
          <span className="mono-label text-orange">MODULE_02 // CHALLENGE MATRIX</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
          WHAT ARE YOU <span className="text-orange">FACING?</span>
        </h2>
        <div className="mt-4 w-16 h-px bg-orange" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Left: Selector */}
        <div className="lg:col-span-4 border border-border">
          <div className="p-4 border-b border-border">
            <span className="mono-label">SELECT CHALLENGE TYPE</span>
          </div>
          {challenges.map((challenge) => (
            <button
              key={challenge.id}
              id={`challenge-btn-${challenge.id}`}
              onClick={() => setActiveChallenge(challenge.id)}
              className={`w-full text-left p-4 md:p-6 border-b border-border transition-all duration-300 group ${
                activeChallenge === challenge.id
                  ? "bg-orange/5 border-l-2 border-l-orange"
                  : "hover:bg-white/[0.02] border-l-2 border-l-transparent"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span
                    className={`${
                      activeChallenge === challenge.id
                        ? "text-orange"
                        : "text-text-dim group-hover:text-text-secondary"
                    } transition-colors`}
                  >
                    {challenge.icon}
                  </span>
                  <span
                    className={`font-mono text-xs tracking-[0.15em] ${
                      activeChallenge === challenge.id
                        ? "text-orange"
                        : "text-text-secondary"
                    }`}
                  >
                    {challenge.label}
                  </span>
                </div>
                <span className="mono-label text-[8px]">{challenge.designation}</span>
              </div>
              <div className="flex items-center gap-2 ml-7">
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    challenge.status === "CRITICAL"
                      ? "bg-orange animate-pulse"
                      : challenge.status === "ACTIVE"
                      ? "bg-green"
                      : "bg-text-dim"
                  }`}
                />
                <span className="mono-label text-[8px]">{challenge.status}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Right: Specs Panel */}
        <div className="lg:col-span-8 border border-border border-l-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            >
              {/* Specs header */}
              <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Cpu className="w-3 h-3 text-text-dim" />
                  <span className="mono-label">
                    TECHNICAL SPECIFICATIONS // {active.designation}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-3 h-3 text-green" />
                  <span className="mono-label text-green text-[8px]">LIVE DATA</span>
                </div>
              </div>

              {/* Specs grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 border-b border-border">
                {active.specs.map((spec, i) => (
                  <div
                    key={spec.label}
                    className={`p-4 md:p-6 ${
                      i < active.specs.length - 1 ? "border-r border-border" : ""
                    }`}
                  >
                    <span className="mono-label text-[8px] block mb-2">
                      {spec.label}
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="data-green text-lg md:text-2xl font-bold font-mono">
                        <CountUpNumber value={spec.value} />
                      </span>
                      <span className="mono-label text-[8px] text-text-dim">
                        {spec.unit}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="p-4 md:p-6 border-b border-border">
                <p className="font-mono text-xs leading-6 text-text-secondary">
                  {active.description}
                </p>
              </div>

              {/* Wireframe visual */}
              <div className="p-4 md:p-6">
                <WireframeVisual
                  lines={active.wireframeLines}
                  color={
                    active.status === "CRITICAL"
                      ? "#FF3E00"
                      : active.status === "ACTIVE"
                      ? "#00FF41"
                      : "#666"
                  }
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
