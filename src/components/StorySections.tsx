"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

function Section({
  children,
  progress,
  range,
  className = "",
}: {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number, number, number];
  className?: string;
}) {
  // Map progress to opacity: 
  // starts hidden at range[0], fully visible between range[1] and range[2], fades out by range[3]
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const y = useTransform(progress, range, [50, 0, 0, -50]);

  return (
    <motion.div
      style={{ opacity, y }}
      className={`fixed inset-0 flex flex-col justify-center pointer-events-none px-6 md:px-20 lg:px-40 ${className}`}
    >
      <div className="max-w-3xl pointer-events-auto">
        {children}
      </div>
    </motion.div>
  );
}

export default function StorySections() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="relative h-[500vh] z-10">
      {/* Scroll Anchors for Navbar */}
      <div id="overview" className="absolute top-0 w-full" />
      <div id="engineering" className="absolute top-[25%] w-full" />
      <div id="performance" className="absolute top-[50%] w-full" />
      <div id="interior" className="absolute top-[75%] w-full" />
      <div id="gallery" className="absolute top-[90%] w-full" />
      <div id="specs" className="absolute top-[95%] w-full" />

      {/* 0-15%: HERO SECTION */}
      <Section progress={scrollYProgress} range={[0, 0.02, 0.1, 0.15]} className="items-start md:items-start text-left mt-32 md:mt-0">
        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-4">
          BMW M4
        </h1>
        <h2 className="text-2xl md:text-4xl text-gray-300 font-medium mb-6">
          Engineered to dominate.
        </h2>
        <p className="text-lg md:text-xl text-gray-400 font-light max-w-xl">
          Precision performance built for the road and born from motorsport.
        </p>
      </Section>

      {/* 15-40%: ENGINEERING REVEAL */}
      <Section progress={scrollYProgress} range={[0.18, 0.22, 0.35, 0.4]} className="items-end text-right ml-auto">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
          Performance, dissected.
        </h2>
        <p className="text-xl text-gray-300 mb-4 max-w-lg ml-auto">
          Every curve, component, and contour is engineered for balance, control, and relentless power.
        </p>
        <p className="text-lg text-gray-400 font-light max-w-md ml-auto">
          Lightweight carbon construction meets track-focused precision.
        </p>
      </Section>

      {/* 40-65%: POWERTRAIN */}
      <Section progress={scrollYProgress} range={[0.42, 0.47, 0.6, 0.65]} className="items-start text-left">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
          Pure M engineering.
        </h2>
        <ul className="space-y-4 text-lg md:text-xl text-gray-300">
          <li className="flex items-center space-x-3">
            <span className="w-1.5 h-1.5 bg-[var(--bmw-blue)] rounded-full"></span>
            <span>TwinPower Turbo delivers explosive acceleration.</span>
          </li>
          <li className="flex items-center space-x-3">
            <span className="w-1.5 h-1.5 bg-[var(--bmw-cyan)] rounded-full"></span>
            <span>Adaptive suspension responds in milliseconds.</span>
          </li>
          <li className="flex items-center space-x-3">
            <span className="w-1.5 h-1.5 bg-[var(--bmw-red)] rounded-full"></span>
            <span>Precision braking built for ultimate control.</span>
          </li>
        </ul>
      </Section>

      {/* 65-85%: INTERIOR */}
      <Section progress={scrollYProgress} range={[0.67, 0.72, 0.8, 0.85]} className="items-end text-right ml-auto">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
          Designed around the driver.
        </h2>
        <p className="text-xl text-gray-300 mb-4 max-w-lg ml-auto">
          M Carbon bucket seats, immersive digital displays, and race-inspired ergonomics create a cockpit built for focus.
        </p>
        <p className="text-lg text-[var(--bmw-cyan)] font-medium max-w-md ml-auto uppercase tracking-widest">
          Luxury meets motorsport.
        </p>
      </Section>

      {/* 85-100%: REASSEMBLY & FINAL CTA */}
      <Section progress={scrollYProgress} range={[0.88, 0.95, 1, 1]} className="items-center justify-end pb-32 text-center text-white">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 gradient-text">
          Unleash the M4.
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 mb-10 font-light">
          Built to perform. Designed to thrill.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button className="relative overflow-hidden group px-10 py-4 border border-[var(--bmw-blue)] bg-[var(--bmw-blue)] bg-opacity-20 text-white font-semibold tracking-wide transition-all hover:bg-opacity-40">
            <span className="relative z-10">Buy Your BMW M4</span>
          </button>
          <button className="px-10 py-4 border border-[rgba(255,255,255,0.3)] bg-transparent text-white font-semibold tracking-wide transition-all hover:border-white hover:bg-[rgba(255,255,255,0.05)]">
            Explore Specifications
          </button>
        </div>
        <p className="mt-8 text-sm text-gray-500 font-light tracking-wide">
          Experience BMW M performance.
        </p>
      </Section>
    </div>
  );
}
