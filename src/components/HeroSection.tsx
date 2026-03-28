"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const conventionalRef = useRef<HTMLDivElement>(null);
  const unconventionalRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [isGlitching, setIsGlitching] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  useEffect(() => {
    const section = sectionRef.current;
    const conventional = conventionalRef.current;
    const unconventional = unconventionalRef.current;
    const tagline = taglineRef.current;
    if (!section || !conventional || !unconventional || !tagline) return;

    // Initial states
    gsap.set(unconventional, { opacity: 0, y: 40 });
    gsap.set(tagline, { opacity: 0, y: 20 });

    // Main scroll timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        pin: true,
      },
    });

    tl.to(conventional, {
      opacity: 0,
      scale: 1.2,
      duration: 0.3,
      ease: "power4.out",
      onStart: () => setIsGlitching(true),
      onReverseComplete: () => setIsGlitching(false),
    })
      .to(unconventional, {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: "expo.out",
        onStart: () => setIsGlitching(false),
      })
      .to(
        tagline,
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: "power4.out",
        },
        "-=0.2"
      );

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      id="systems"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Interactive Grid Background */}
      <div
        ref={gridRef}
        className="absolute inset-0 grid-bg transition-transform duration-700 ease-out"
        style={{
          backgroundPosition: `${mousePos.x * 0.3}px ${mousePos.y * 0.3}px`,
        }}
      />

      {/* Radial gradient follow mouse */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 62, 0, 0.03), transparent 60%)`,
        }}
      />

      {/* Corner markers */}
      <div className="absolute top-16 left-6 md:left-12">
        <span className="mono-label">SECTOR_01</span>
        <div className="mt-2 w-8 h-px bg-border" />
      </div>
      <div className="absolute top-16 right-6 md:right-12 text-right">
        <span className="mono-label">LAT 28.5721°N</span>
        <div className="mt-1">
          <span className="mono-label">LNG 80.6480°W</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        {/* Conventional text (fades out) */}
        <div
          ref={conventionalRef}
          className={`${isGlitching ? "glitch-active" : ""}`}
          data-text="CONVENTIONAL LIMITS."
        >
          <h2 className="font-sans text-4xl md:text-7xl lg:text-8xl font-bold tracking-tight text-text-secondary">
            CONVENTIONAL
            <br />
            <span className="text-text-dim">LIMITS.</span>
          </h2>
        </div>

        {/* Unconventional text (fades in) */}
        <div ref={unconventionalRef} className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="mb-4">
            <span className="mono-label text-orange">ALTECH // DESIGNATION</span>
          </div>
          <h1 className="font-sans text-4xl md:text-7xl lg:text-9xl font-black tracking-tighter text-text-primary leading-none">
            ENGINEERING
            <br />
            <span className="text-orange">THE UNCONVENTIONAL.</span>
          </h1>
          <p
            ref={taglineRef}
            className="mt-8 font-mono text-xs md:text-sm tracking-[0.2em] text-text-secondary max-w-xl"
          >
            CHALLENGING CONVENTIONAL ENGINEERING TO BUILD SMARTER,
            <br className="hidden md:block" />
            UNCONVENTIONAL PRODUCTS FOR{" "}
            <span className="data-orange">MINING</span>,{" "}
            <span className="data-orange">POWER</span>, AND{" "}
            <span className="data-orange">MANUFACTURING</span>.
          </p>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="mono-label">SCROLL TO ENGAGE</span>
        <div className="w-px h-8 bg-gradient-to-b from-orange to-transparent" />
      </div>

      {/* Side decoration lines */}
      <div className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 flex flex-col gap-1">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-px bg-border"
            style={{ width: `${12 + i * 4}px`, opacity: 0.3 + i * 0.08 }}
          />
        ))}
      </div>
      <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 flex flex-col gap-1 items-end">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-px bg-border"
            style={{ width: `${12 + i * 4}px`, opacity: 0.3 + i * 0.08 }}
          />
        ))}
      </div>
    </section>
  );
}
