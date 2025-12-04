import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import heroBG from "../assets/hero-bg.png";
import HeroParticles from "./HeroParticles";

export default function Hero() {
  const bgRef = useRef(null);
  const textRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const text = textRef.current;
    const bg = bgRef.current;
    const section = sectionRef.current;

    /* ----------------------------------------------------
       TEXT HOVER ANIMATION (DESKTOP ONLY)
    ---------------------------------------------------- */
    const isMobile = window.innerWidth < 768;

    if (!isMobile) {
      const handleEnter = () => {
        gsap.to(text, {
          scale: 1.05,
          y: -8,
          letterSpacing: "2px",
          duration: 0.4,
          ease: "power3.out",
          filter: "drop-shadow(0px 0px 12px #e6ff00)",
        });
      };

      const handleLeave = () => {
        gsap.to(text, {
          scale: 1,
          y: 0,
          letterSpacing: "0px",
          duration: 0.4,
          ease: "power3.out",
          filter: "drop-shadow(0px 0px 0px #e6ff00)",
        });
      };

      text.addEventListener("mouseenter", handleEnter);
      text.addEventListener("mouseleave", handleLeave);

      /* ----------------------------------------------------
         BACKGROUND PARALLAX — DISABLED ON MOBILE
      ---------------------------------------------------- */
      const handleMove = (e) => {
        const rect = section.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.01;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.01;

        gsap.to(bg, {
          x,
          y,
          duration: 0.6,
          ease: "power2.out",
        });
      };

      const handleReset = () => {
        gsap.to(bg, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        });
      };

      section.addEventListener("mousemove", handleMove);
      section.addEventListener("mouseleave", handleReset);

      // Cleanup
      return () => {
        text.removeEventListener("mouseenter", handleEnter);
        text.removeEventListener("mouseleave", handleLeave);
        section.removeEventListener("mousemove", handleMove);
        section.removeEventListener("mouseleave", handleReset);
      };
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center px-4"
    >
      {/* PARTICLES */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <HeroParticles />
      </div>

      {/* BACKGROUND IMAGE */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 bg-no-repeat bg-center bg-cover"
        style={{ backgroundImage: `url(${heroBG})` }}
      />

      {/* HERO TEXT */}
      <div
        ref={textRef}
        className="relative z-20 text-center cursor-pointer max-w-[90%] sm:max-w-[75%]"
      >
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-[#e6ff00] leading-tight">
          ALCOVIA
        </h1>

        <p className="text-white text-lg sm:text-xl md:text-2xl mt-3 leading-snug">
          Build the future of leaders
        </p>

        <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl mx-auto mt-4 leading-relaxed">
          High energy. Join a legacy-building journey.
        </p>

        {/* Explore Button */}
        <a
          href="#manifesto"
          className="inline-block mt-6 sm:mt-8 px-6 sm:px-8 py-2.5 sm:py-3
                     text-base sm:text-lg font-semibold
                     border border-[#e6ff00] text-[#e6ff00]
                     rounded-full transition-all duration-300
                     hover:bg-[#e6ff00] hover:text-black
                     hover:shadow-[0_0_20px_#e6ff00]"
        >
          Explore →
        </a>
      </div>
    </section>
  );
}
