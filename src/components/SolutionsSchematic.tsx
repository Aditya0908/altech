"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Settings, RotateCcw, Bot, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface SolutionItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  metrics: string[];
  description: string;
}

const solutions: SolutionItem[] = [
  {
    id: "custom-systems",
    code: "SOL-001",
    title: "CUSTOM SYSTEMS",
    subtitle: "Purpose-Built Engineering",
    icon: <Settings className="w-5 h-5" />,
    metrics: ["DESIGN-TO-DEPLOY: 12 WKS", "LOAD TESTED: 200%", "WARRANTY: LIFETIME"],
    description:
      "Ground-up engineering for problems that off-the-shelf cannot solve. Every system is modeled, stress-tested, and built to exceed the operating envelope by a minimum factor of 2x.",
  },
  {
    id: "retrofit",
    code: "SOL-002",
    title: "RETROFIT",
    subtitle: "Legacy System Overhaul",
    icon: <RotateCcw className="w-5 h-5" />,
    metrics: ["AVG EFFICIENCY GAIN: +34%", "DOWNTIME: <48 HRS", "ROI PERIOD: 8 MO"],
    description:
      "Transform underperforming legacy equipment into high-output assets. Our retrofit process integrates modern control systems, structural reinforcement, and predictive maintenance sensors.",
  },
  {
    id: "automation",
    code: "SOL-003",
    title: "AUTOMATION",
    subtitle: "Intelligent Process Control",
    icon: <Bot className="w-5 h-5" />,
    metrics: ["SENSOR NODES: 500+", "LATENCY: <10MS", "DECISIONS/SEC: 10K"],
    description:
      "Industrial-grade automation architectures that replace manual intervention with machine precision. From sensor deployment to AI-driven decision engines.",
  },
];

export function SolutionsSchematic() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !lineRef.current) return;

    // Animate the vertical connecting line
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 60%",
          scrub: 1,
        },
      }
    );

    // Animate each solution item
    itemRefs.current.forEach((item, i) => {
      if (!item) return;

      gsap.fromTo(
        item,
        { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
            end: "top 60%",
            scrub: false,
            once: true,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-4 md:px-8 lg:px-16"
    >
      {/* Section header */}
      <div className="mb-20 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <Settings className="w-3 h-3 text-green" />
          <span className="mono-label text-green">MODULE_03 // SOLUTIONS SCHEMATIC</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
          OUR <span className="text-green">CAPABILITIES.</span>
        </h2>
        <div className="mt-4 w-16 h-px bg-green" />
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Vertical energizing line */}
        <div
          ref={lineRef}
          className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px origin-top hidden md:block"
          style={{
            background:
              "linear-gradient(180deg, transparent, #00FF41 20%, #00FF41 80%, transparent)",
            boxShadow: "0 0 8px rgba(0, 255, 65, 0.3)",
          }}
        />

        {/* Solution items */}
        <div className="space-y-16 md:space-y-24">
          {solutions.map((solution, i) => (
            <div
              key={solution.id}
              ref={(el) => { itemRefs.current[i] = el; }}
              className={`relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 ${
                i % 2 === 0 ? "" : "md:direction-rtl"
              }`}
            >
              {/* Node on the line */}
              <div className="hidden md:block absolute left-1/2 top-6 -translate-x-1/2 z-10">
                <div className="relative">
                  <div className="w-3 h-3 border border-green bg-black rotate-45" />
                  <div className="absolute inset-0 w-3 h-3 border border-green bg-black rotate-45 animate-ping opacity-30" />
                </div>
              </div>

              {/* Content card */}
              <div
                className={`border border-border p-6 md:p-8 hover:border-border-hover transition-colors duration-500 group ${
                  i % 2 === 0 ? "md:text-right" : ""
                }`}
                style={{ direction: "ltr" }}
              >
                <div className={`flex items-center gap-3 mb-4 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                  <span className="mono-label text-[8px] text-text-dim">{solution.code}</span>
                  <div className="h-px flex-1 bg-border" />
                  <span className="text-green group-hover:text-orange transition-colors duration-500">
                    {solution.icon}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-1">
                  {solution.title}
                </h3>
                <p className="font-mono text-[10px] tracking-[0.15em] text-text-dim mb-4 uppercase">
                  {solution.subtitle}
                </p>
                <p className="font-mono text-xs leading-6 text-text-secondary">
                  {solution.description}
                </p>

                <div className={`mt-6 flex items-center gap-2 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                  <ArrowRight className="w-3 h-3 text-orange" />
                  <span className="mono-label text-orange text-[9px]">LEARN MORE</span>
                </div>
              </div>

              {/* Metrics panel */}
              <div
                className="border border-border p-6 md:p-8 bg-charcoal/30"
                style={{ direction: "ltr" }}
              >
                <div className="mb-4">
                  <span className="mono-label text-[8px]">PERFORMANCE METRICS</span>
                </div>
                <div className="space-y-4">
                  {solution.metrics.map((metric, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-green" />
                      <span className="data-green text-xs font-mono">{metric}</span>
                    </div>
                  ))}
                </div>

                {/* Mini wireframe decoration */}
                <div className="mt-6 border border-border p-3 relative">
                  <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-green" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-green" />
                  <div className="h-16 flex items-end gap-1">
                    {Array.from({ length: 12 }).map((_, k) => (
                      <div
                        key={k}
                        className="flex-1 bg-green/20"
                        style={{
                          height: `${20 + Math.sin(k * 0.8 + i * 2) * 30 + 30}%`,
                        }}
                      />
                    ))}
                  </div>
                  <div className="mt-2">
                    <span className="mono-label text-[7px]">OUTPUT // 24H CYCLE</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
