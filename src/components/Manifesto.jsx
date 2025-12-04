import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
  const ref = useRef();

  useEffect(() => {
    const el = ref.current;

    /* ----------------------------------------------------
        Convert each .text-block into span letters
    ---------------------------------------------------- */
    const blocks = el.querySelectorAll(".text-block");

    blocks.forEach((block) => {
      const original = block.innerText;
      block.innerHTML = "";

      original.split("").forEach((char) => {
        const span = document.createElement("span");
        span.innerText = char === " " ? "\u00A0" : char;
        span.style.opacity = 0;
        block.appendChild(span);
      });
    });

    const allSpans = el.querySelectorAll(".text-block span");

    /* ----------------------------------------------------
        Slow Typing Animation (0.05s per character)
    ---------------------------------------------------- */
    function runTyping() {
      gsap.killTweensOf(allSpans);
      gsap.set(allSpans, { opacity: 0 });

      gsap.to(allSpans, {
        opacity: 1,
        stagger: 0.05,
        duration: 0.01,
        ease: "none"
      });
    }

    ScrollTrigger.create({
      trigger: el,
      start: "top 75%",
      onEnter: runTyping,
      onEnterBack: runTyping
    });

    /* ----------------------------------------------------
        Title fade-in
    ---------------------------------------------------- */
    gsap.fromTo(
      el.querySelector(".program-title"),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 55%",
          toggleActions: "play none none reset",
        },
      }
    );

    /* ----------------------------------------------------
        OFFER BOXES — entry animation
    ---------------------------------------------------- */
    gsap.fromTo(
      el.querySelectorAll(".offer-box"),
      { opacity: 0, y: 70, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 55%",
          toggleActions: "play none none reset",
        },
      }
    );
  }, []);

  /* ----------------------------------------------------
      3D Hover Animation for Boxes
  ---------------------------------------------------- */
  const handleHover = (e, box) => {
    const rect = box.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(box, {
      rotationY: (x / rect.width) * 10,
      rotationX: -(y / rect.height) * 10,
      scale: 1.07,
      background: "rgba(230,255,0,0.12)",
      borderColor: "#e6ff00",
      boxShadow: "0 20px 40px rgba(230,255,0,0.25)",
      duration: 0.3,
      ease: "power3.out",
    });
  };

  const handleLeave = (box) => {
    gsap.to(box, {
      rotationY: 0,
      rotationX: 0,
      scale: 1,
      background: "rgba(255,255,255,0.06)",
      borderColor: "rgba(255,255,255,0.2)",
      boxShadow: "0 10px 20px rgba(0,0,0,0.25)",
      duration: 0.4,
      ease: "power3.out",
    });
  };

  return (
    <section
      id="manifesto"
      ref={ref}
      className="relative z-20 pt-[10vh] pb-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* TEXT BLOCKS */}
        <div className="space-y-4">
          <h2 className="text-block text-5xl md:text-7xl font-extrabold text-white leading-tight">
            UNPRECEDENTED LEARNINGS,
          </h2>
          <h2 className="text-block text-5xl md:text-7xl font-extrabold text-white leading-tight">
            FAILING REGULARLY,
          </h2>
          <h2 className="text-block text-5xl md:text-7xl font-extrabold text-white leading-tight">
            BUILDING WITH FRIENDS,
          </h2>
          <h2 className="text-block text-5xl md:text-7xl font-extrabold text-white leading-tight">
            WHILE BEING ON A JOURNEY OF SELF DISCOVERY.
          </h2>

          <p className="text-block mt-6 text-yellow-400 text-2xl md:text-3xl font-semibold">
            Get on a legacy building journey today, to build the future of tomorrow.
          </p>
        </div>

        {/* TITLE */}
        <h3 className="program-title text-center text-3xl md:text-4xl font-bold text-white mt-24 mb-10">
          Alcovia Program
        </h3>

        {/* OFFER BOXES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { title: "Mentorship", desc: "Learn directly from industry experts." },
            { title: "Self Discovery", desc: "Understand yourself through real experiences." },
            { title: "Leadership", desc: "Develop confidence and leadership qualities." },
            { title: "Future Builders", desc: "Meet the next generation of creators." },
          ].map((item, i) => (
            <div
              key={i}
              className="offer-box p-6 bg-white/10 border border-white/20 rounded-xl backdrop-blur-md transition-all"
              onMouseMove={(e) => handleHover(e, e.currentTarget)}
              onMouseLeave={(e) => handleLeave(e.currentTarget)}
              style={{ transformStyle: "preserve-3d" }}
            >
              <h4 className="text-xl font-bold text-white mb-3">{item.title}</h4>
              <p className="text-gray-300">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
