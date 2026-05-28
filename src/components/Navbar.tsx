"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    
    if (latest > 50) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "glass" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <span className="text-white font-bold text-xl tracking-wider">BMW M4</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {["Overview", "Performance", "Engineering", "Interior", "Gallery", "Specs"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <button className="relative overflow-hidden group px-6 py-2 rounded-none border border-[rgba(255,255,255,0.2)] bg-[rgba(10,10,12,0.8)] text-white text-sm font-semibold tracking-wide transition-all hover:border-[var(--bmw-blue)]">
              <span className="relative z-10">Buy Yours</span>
              <div className="absolute inset-0 h-full w-0 bg-gradient-to-r from-[var(--bmw-blue)] to-[var(--bmw-cyan)] opacity-20 transition-all duration-300 ease-out group-hover:w-full z-0" />
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
