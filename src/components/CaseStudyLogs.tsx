"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileText, ExternalLink, Clock } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface CaseStudy {
  id: string;
  logId: string;
  title: string;
  sector: string;
  date: string;
  classification: string;
  metrics: {
    efficiency: string;
    downtime: string;
    roi: string;
  };
  tags: string[];
}

const caseStudies: CaseStudy[] = [
  {
    id: "case-001",
    logId: "LOG-2024-001",
    title: "MINING CONVEYOR SYSTEM OVERHAUL",
    sector: "MINING",
    date: "2024.03.15",
    classification: "COMPLETED",
    metrics: { efficiency: "+22%", downtime: "-40%", roi: "6 MO" },
    tags: ["STRUCTURAL", "AUTOMATION", "PREDICTIVE"],
  },
  {
    id: "case-002",
    logId: "LOG-2024-002",
    title: "POWER TURBINE RETROFIT",
    sector: "POWER",
    date: "2024.06.22",
    classification: "COMPLETED",
    metrics: { efficiency: "+31%", downtime: "-55%", roi: "4 MO" },
    tags: ["RETROFIT", "THERMAL", "CONTROL"],
  },
  {
    id: "case-003",
    logId: "LOG-2024-003",
    title: "AUTONOMOUS CRUSHING PLANT",
    sector: "MANUFACTURING",
    date: "2024.09.08",
    classification: "ACTIVE",
    metrics: { efficiency: "+47%", downtime: "-62%", roi: "3 MO" },
    tags: ["AI-DRIVEN", "FULL-AUTO", "SENSORS"],
  },
  {
    id: "case-004",
    logId: "LOG-2024-004",
    title: "DEEP-SHAFT VENTILATION NETWORK",
    sector: "MINING",
    date: "2024.11.30",
    classification: "COMPLETED",
    metrics: { efficiency: "+18%", downtime: "-35%", roi: "8 MO" },
    tags: ["ENVIRONMENTAL", "HVAC", "SAFETY"],
  },
  {
    id: "case-005",
    logId: "LOG-2025-001",
    title: "SOLAR FIELD TRACKING SYSTEM",
    sector: "POWER",
    date: "2025.01.14",
    classification: "ACTIVE",
    metrics: { efficiency: "+28%", downtime: "-44%", roi: "5 MO" },
    tags: ["SOLAR", "AUTOMATED", "IoT"],
  },
  {
    id: "case-006",
    logId: "LOG-2025-002",
    title: "STEEL MILL PROCESS AUTOMATION",
    sector: "MANUFACTURING",
    date: "2025.02.28",
    classification: "IN-PROGRESS",
    metrics: { efficiency: "+36%", downtime: "-50%", roi: "7 MO" },
    tags: ["THERMAL", "ROBOTICS", "QC"],
  },
];

function CaseCard({ study }: { study: CaseStudy }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      id={`case-${study.id}`}
      className="relative border border-border group overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ borderColor: "rgba(255, 255, 255, 0.15)" }}
      transition={{ duration: 0.3 }}
    >
      {/* Header bar */}
      <div className="flex items-center justify-between p-3 border-b border-border bg-charcoal/20">
        <div className="flex items-center gap-2">
          <FileText className="w-3 h-3 text-text-dim" />
          <span className="mono-label text-[8px]">{study.logId}</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className={`w-1.5 h-1.5 ${
              study.classification === "COMPLETED"
                ? "bg-green"
                : study.classification === "ACTIVE"
                ? "bg-orange animate-pulse"
                : "bg-yellow-500 animate-pulse"
            }`}
          />
          <span className="mono-label text-[7px]">{study.classification}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 md:p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="mono-label text-orange text-[8px]">{study.sector}</span>
          <div className="h-px flex-1 bg-border" />
          <div className="flex items-center gap-1">
            <Clock className="w-2.5 h-2.5 text-text-dim" />
            <span className="mono-label text-[7px]">{study.date}</span>
          </div>
        </div>

        <h3 className="font-sans text-sm md:text-base font-semibold tracking-tight mb-3 leading-tight">
          {study.title}
        </h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[8px] tracking-[0.1em] px-2 py-0.5 border border-border text-text-dim"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Hover metrics overlay */}
      <motion.div
        className="absolute inset-0 bg-black/95 flex flex-col items-center justify-center p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ pointerEvents: isHovered ? "auto" : "none" }}
      >
        <span className="mono-label text-orange text-[9px] mb-6">
          METRICS // {study.logId}
        </span>

        <div className="space-y-4 w-full max-w-xs">
          <div className="flex justify-between items-center border-b border-border pb-2">
            <span className="mono-label text-[9px]">EFFICIENCY</span>
            <span className="data-green text-lg font-bold font-mono">
              {study.metrics.efficiency}
            </span>
          </div>
          <div className="flex justify-between items-center border-b border-border pb-2">
            <span className="mono-label text-[9px]">DOWNTIME</span>
            <span className="data-green text-lg font-bold font-mono">
              {study.metrics.downtime}
            </span>
          </div>
          <div className="flex justify-between items-center border-b border-border pb-2">
            <span className="mono-label text-[9px]">ROI PERIOD</span>
            <span className="data-orange text-lg font-bold font-mono">
              {study.metrics.roi}
            </span>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2">
          <ExternalLink className="w-3 h-3 text-orange" />
          <span className="mono-label text-orange text-[9px]">VIEW FULL LOG</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function CaseStudyLogs() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return;

    const cards = cardsRef.current.children;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power4.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "top 40%",
          scrub: false,
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      id="case_logs"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-4 md:px-8 lg:px-16"
    >
      {/* Section header */}
      <div className="mb-16 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-3 h-3 text-orange" />
          <span className="mono-label text-orange">MODULE_04 // CASE STUDY LOGS</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
          OPERATIONAL <span className="text-orange">LOGS.</span>
        </h2>
        <div className="mt-4 w-16 h-px bg-orange" />
        <p className="mt-4 font-mono text-xs text-text-secondary tracking-wider max-w-lg">
          VERIFIED DEPLOYMENT RECORDS. HOVER FOR PERFORMANCE METRICS.
        </p>
      </div>

      {/* Cards grid */}
      <div
        ref={cardsRef}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0"
      >
        {caseStudies.map((study) => (
          <CaseCard key={study.id} study={study} />
        ))}
      </div>

      {/* Bottom status bar */}
      <div className="max-w-7xl mx-auto mt-0 border border-border border-t-0 p-4 flex items-center justify-between">
        <span className="mono-label text-[8px]">
          DISPLAYING {caseStudies.length} OF {caseStudies.length} RECORDS
        </span>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-green" />
            <span className="mono-label text-[7px]">COMPLETED</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-orange" />
            <span className="mono-label text-[7px]">ACTIVE</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-yellow-500" />
            <span className="mono-label text-[7px]">IN-PROGRESS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
