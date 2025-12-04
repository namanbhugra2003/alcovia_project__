import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import insideSchool from "../assets/inside_school.png";
import outsideSchool from "../assets/outside_school.png";

export default function ToggleSection() {
  const [state, setState] = useState("school");

  const content = {
    school: {
      text: "How Alcovia helps students ace school.",
    },
    outside: {
      text: "How Alcovia fulfills its mission of building differentiation for each Alcovian.",
    }
  };

  /* ---------------------------------------------------------
      TEXT SWAP ANIMATION
  --------------------------------------------------------- */
  const textVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.97 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.45, ease: "easeOut" }
    },
    exit: {
      opacity: 0,
      y: -15,
      scale: 0.98,
      transition: { duration: 0.35, ease: "easeIn" }
    }
  };

  /* ---------------------------------------------------------
      HOVER ANIMATION EFFECT (APPLIED TO HEADINGS + TEXT)
  --------------------------------------------------------- */
  const hoverEffect = {
    scale: 1.06,
    y: -5,
    color: "#e6ff00",
    textShadow: "0px 0px 12px #e6ff00",
    transition: { duration: 0.25, ease: "easeOut" }
  };

  return (
    <section className="relative w-full py-28 bg-black overflow-hidden">

      {/* ✨ MAIN HEADING */}
      <h2 className="text-center text-4xl md:text-5xl font-extrabold text-white mb-16 tracking-tight">
        Alcovia is with you <span className="text-[#e6ff00]">everywhere</span>.
      </h2>

      {/* LEFT IMAGE */}
      <img
        src={insideSchool}
        alt="Inside School"
        className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 
                   w-[300px] opacity-90 object-cover"
      />

      {/* RIGHT IMAGE */}
      <img
        src={outsideSchool}
        alt="Outside School"
        className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 
                   w-[300px] opacity-90 object-cover"
      />

      {/* Content Area */}
      <div className="max-w-4xl mx-auto text-center relative z-20">

        {/* TOGGLE BUTTONS */}
        <div className="flex justify-center gap-28 items-center select-none">

          {/* AT SCHOOL */}
          <motion.div
            onClick={() => setState("school")}
            whileHover={hoverEffect}
            className="cursor-pointer"
          >
            <div className="text-5xl font-black tracking-tight flex flex-col items-center">
              <span className={`${state === "school" ? "text-white" : "text-gray-500"}`}>
                AT SCHOOL
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: state === "school" ? 1 : 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="origin-left w-40 h-2 bg-[#e6ff00] rounded-full mt-2"
              />
            </div>
          </motion.div>

          {/* OUTSIDE SCHOOL */}
          <motion.div
            onClick={() => setState("outside")}
            whileHover={hoverEffect}
            className="cursor-pointer"
          >
            <div className="text-5xl font-black tracking-tight flex flex-col items-center">
              <span className={`${state === "outside" ? "text-white" : "text-gray-500"}`}>
                OUTSIDE SCHOOL
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: state === "outside" ? 1 : 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="origin-left w-48 h-2 bg-[#e6ff00] rounded-full mt-2"
              />
            </div>
          </motion.div>

        </div>

        {/* TEXT CONTENT WITH HOVER ANIMATION */}
        <div className="relative h-40 mt-10 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={state}
              variants={textVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="absolute inset-0 flex items-center justify-center"
            >
              <motion.p
                className="text-xl font-semibold text-gray-300 max-w-3xl"
                whileHover={{
                  scale: 1.05,
                  y: -3,
                  textShadow: "0px 0px 10px #e6ff00",
                  color: "#e6ff00",
                  transition: { duration: 0.25 }
                }}
              >
                {content[state].text}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
