import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionWrapper } from "../hoc";
import { certificates } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const Certificates = () => {
  const [activeCert, setActiveCert] = useState(null);
  const imagePopupRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: -20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  useEffect(() => {
    if (activeCert && imagePopupRef.current) {
      gsap.fromTo(
        imagePopupRef.current,
        { opacity: 0, scale: 0.7, rotate: -5 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.5)",
        }
      );
    }
  }, [activeCert]);

  const handleCertClick = (cert) => setActiveCert(cert);

  const handleClosePopup = () => {
    gsap.to(imagePopupRef.current, {
      opacity: 0,
      scale: 0.7,
      rotate: 5,
      duration: 0.3,
      ease: "power3.in",
      onComplete: () => setActiveCert(null),
    });
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") handleClosePopup();
    };
    if (activeCert) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeCert]);

  return (
    <section className="relative w-full py-8 sm:py-10 md:py-14 px-4 sm:px-8 lg:px-12 xl:px-20">
      {/* Heading */}
      <div className="text-center mb-6 sm:mb-8 md:mb-10">
        <p
          ref={headingRef}
          className="
            text-white 
            text-2xl sm:text-3xl md:text-4xl lg:text-5xl
            font-extrabold uppercase
            [text-shadow:0_0_8px_#ff4fa3,0_0_15px_#ff4fa3,0_0_25px_#ff4fa3]
          "
        >
          Certifications
        </p>
      </div>

      {/* Buttons Grid */}
      <div
        className="
    flex flex-wrap justify-start gap-6 sm:gap-8 lg:gap-10 
    max-w-[95vw] mx-auto
  "
      >
        {certificates.map((cert, index) => (
          <div key={index} className="group">
            <button
              onClick={() => handleCertClick(cert)}
              className={`
      relative w-full px-10 py-2 rounded-3xl
      bg-gray-900/70
      ${cert.textColor} font-semibold text-base md:text-lg
      border-2 border-white shadow-[0_4px_8px_rgba(31,41,55,0.6),_0_-4px_8px_rgba(31,41,55,0.6),_4px_0_8px_rgba(31,41,55,0.6),_-4px_0_8px_rgba(31,41,55,0.6)]
      hover:shadow-[0_6px_12px_rgba(31,41,55,0.8),_0_-6px_12px_rgba(31,41,55,0.8),_6px_0_12px_rgba(31,41,55,0.8),_-6px_0_12px_rgba(31,41,55,0.8),_inset_0_1px_2px_rgba(255,255,255,0.2)]
      hover:brightness-110
      transition-all duration-300 ease-out backdrop-blur-md
      active:scale-[0.96] overflow-hidden whitespace-nowrap
    `}
            >
              <span className="relative z-10">{cert.name}</span>
              <span
                className="
        absolute inset-0 bg-gradient-to-r 
        from-transparent via-pink-500/30 to-transparent
        -translate-x-full group-hover:translate-x-full
        transition-transform duration-500 ease-in-out
      "
              />
            </button>
          </div>
        ))}
      </div>

      {/* Popup */}
      {activeCert && (
        <div
          className="
    fixed inset-0 z-[9999] flex justify-center p-4 
    bg-black/80 backdrop-blur-sm
    items-start sm:items-center
  "
          onClick={handleClosePopup}
        >

          <div className="mt-[15vh] sm:mt-[10vh] md:mt-0 flex justify-center w-full">
            <div
              ref={imagePopupRef}
              className="
          relative bg-gray-900/95 rounded-2xl p-4 sm:p-6
          border border-[#ff4fa3]/50
          shadow-[0_0_25px_#ff4fa3/40]
          w-full max-w-[90vw] sm:max-w-md md:max-w-lg lg:max-w-xl
          transform scale-0 opacity-0
        "
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={handleClosePopup}
                className="
            absolute -top-3 -right-3 sm:-top-4 sm:-right-4
            bg-[#ff4fa3] text-white rounded-full
            w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-lg font-bold
            hover:bg-[#ff4fa3]/80 transition-all duration-200
            shadow-[0_0_8px_#ff4fa3] z-10
          "
                aria-label="Close"
              >
                ×
              </button>

              <h3
                className={`
            text-center text-lg sm:text-xl md:text-2xl font-bold
            ${activeCert.textColor}
          `}
              >
                {activeCert.name}
              </h3>

              <div className="flex justify-center bg-gray-800 rounded-lg p-2 sm:p-3">
                <img
                  src={activeCert.image}
                  alt={activeCert.name}
                  className="max-w-full max-h-[50vh] object-contain rounded-md"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SectionWrapper(Certificates, "certificates");