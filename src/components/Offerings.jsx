import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const items = [
  "Career Discovery workshops",
  "Podcast shoots with industry experts",
  "1:1 mentorship with top professionals",
  "Scientifically build academic score",
  "Forge bonds with similarly driven teens",
  "Weekly mentorship from Harvard & UCL professionals",
  "Monthly career counsellor meetings",
  "Build resilience",
  "Build empathy",
];

export default function Offerings() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    const scrollDistance = track.scrollWidth - window.innerWidth;

    gsap.to(track, {
      x: -scrollDistance,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top center",
        end: `+=${scrollDistance}`,
        scrub: 1,
        pin: true,
        anticipatePin: 0.5
      }
    });
  }, []);

  return (
    <section
      id="offerings"
      ref={sectionRef}
      className="w-full h-[90vh] bg-black text-white overflow-hidden"
    >
      {/* Heading — reduced margin */}
      <h2 className="text-4xl font-bold px-10 pt-10 mb-6">
        Offerings
      </h2>

      {/* Horizontal track — moved UP closer to heading */}
      <div
        ref={trackRef}
        className="
          flex gap-6 
          absolute left-0 
          top-[35%]              /* ⬅ moved up (was 50%) */
          -translate-y-1/2 
          will-change-transform
        "
        style={{ width: "max-content" }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="
              w-[240px] p-5 rounded-xl
              bg-[#111] border border-white/10
              hover:border-[#e6ff00]
              transition-colors duration-200
              will-change-transform
            "
          >
            <div className="text-lg font-semibold">{item}</div>
            <p className="text-gray-400 mt-2 text-sm">
              About {item.toLowerCase()}.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
