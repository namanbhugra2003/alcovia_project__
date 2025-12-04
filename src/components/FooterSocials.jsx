import React from "react";

export default function FooterSocials() {
  const cards = [
    {
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d", // LinkedIn
      link: "https://www.linkedin.com",
      rotate: "-12deg",
      offset: "-translate-y-2",
    },
    {
      img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e", // Instagram
      link: "https://www.instagram.com",
      rotate: "-4deg",
      offset: "",
    },
    {
      img: "https://images.unsplash.com/photo-1506765515384-028b60a970df", // Highlight central card
      link: "https://www.instagram.com",
      rotate: "0deg",
      offset: "translate-y-1",
    },
    {
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c", // LinkedIn
      link: "https://www.linkedin.com",
      rotate: "6deg",
      offset: "",
    },
    {
      img: "https://images.unsplash.com/photo-1517841905240-472988babdf9", // Instagram
      link: "https://www.instagram.com",
      rotate: "14deg",
      offset: "-translate-y-2",
    },
  ];

  return (
    <footer className="py-24 bg-[#050505] mt-12">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* TITLE */}
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          Follow Alcovia
          <span className="text-[#e6ff00]"> on socials</span>
        </h2>

        {/* FAN CARDS */}
        <div className="relative flex justify-center mt-14 group">
          <div className="flex gap-[-40px] md:gap-[-80px] relative">
            {cards.map((card, i) => (
              <a
                key={i}
                href={card.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  social-card relative w-32 h-48 md:w-44 md:h-64 rounded-3xl 
                  overflow-hidden shadow-xl cursor-pointer transform
                  transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                  ${card.offset}
                `}
                style={{
                  rotate: card.rotate,
                }}
              >
                <img
                  src={card.img}
                  className="w-full h-full object-cover"
                  alt="social"
                />
              </a>
            ))}
          </div>

          {/* HOVER: Spread the entire deck */}
          <style>{`
            .group:hover .social-card:nth-child(1) {
              transform: translateX(-130px) rotate(-20deg) scale(1.08) translateY(-10px);
              z-index: 20;
            }
            .group:hover .social-card:nth-child(2) {
              transform: translateX(-60px) rotate(-10deg) scale(1.08) translateY(-6px);
              z-index: 30;
            }
            .group:hover .social-card:nth-child(3) {
              transform: translateX(0px) rotate(0deg) scale(1.15) translateY(-10px);
              z-index: 40;
            }
            .group:hover .social-card:nth-child(4) {
              transform: translateX(60px) rotate(10deg) scale(1.08) translateY(-6px);
              z-index: 30;
            }
            .group:hover .social-card:nth-child(5) {
              transform: translateX(130px) rotate(20deg) scale(1.08) translateY(-10px);
              z-index: 20;
            }

            .social-card {
              transition: transform 0.55s cubic-bezier(0.22,1,0.36,1),
                          box-shadow 0.4s ease;
            }

            .group:hover .social-card {
              box-shadow: 0 20px 40px rgba(0,0,0,0.35);
            }

            .social-card:hover {
              transform: scale(1.18) !important;
              z-index: 50 !important;
            }
          `}</style>
        </div>

        {/* SOCIAL LINKS */}
        <div className="mt-16 flex justify-center gap-8 text-gray-400 text-lg">
          <a href="https://www.linkedin.com" className="hover:text-[#e6ff00] transition">LinkedIn</a>
          <a href="https://www.instagram.com" className="hover:text-[#e6ff00] transition">Instagram</a>
        </div>

        <p className="text-gray-500 mt-10 text-sm">
          © {new Date().getFullYear()} Alcovia — Built with motion
        </p>
      </div>
    </footer>
  );
}
