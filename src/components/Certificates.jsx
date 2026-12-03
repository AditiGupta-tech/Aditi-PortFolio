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
    const heading = headingRef.current;
    if (!heading) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        heading,
        { opacity: 0, y: -20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const popup = imagePopupRef.current;
    if (!activeCert || !popup) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        popup,
        { opacity: 0, scale: 0.85, rotation: -3 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
        }
      );
    }, popup);

    return () => ctx.revert();
  }, [activeCert]);


  const handleCertClick = (cert) => setActiveCert(cert);


  const handleClosePopup = () => {
    const popup = imagePopupRef.current;

    if (!popup) {
      setActiveCert(null);
      return;
    }

    gsap.killTweensOf(popup);

    gsap.to(popup, {
      opacity: 0,
      scale: 0.85,
      rotation: 3,
      duration: 0.2,
      ease: "power2.in",
      overwrite: true,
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
    <section className="relative w-full py-3 sm:py-3 md:py-5 px-4 sm:px-8 lg:px-12 xl:px-20">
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
      relative w-full px-3 py-1 rounded-3xl
      bg-gray-900/70
      ${cert.textColor} font-semibold text-base md:text-md
      border-2 border-white shadow-[0_4px_8px_rgba(31,41,55,0.6),_0_-4px_8px_rgba(31,41,55,0.6),_4px_0_8px_rgba(31,41,55,0.6),_-4px_0_8px_rgba(31,41,55,0.6)]
      hover:shadow-[0_6px_12px_rgba(31,41,55,0.8),_0_-6px_12px_rgba(31,41,55,0.8),_6px_0_12px_rgba(31,41,55,0.8),_-6px_0_12px_rgba(31,41,55,0.8),_inset_0_1px_2px_rgba(255,255,255,0.2)]
      hover:brightness-110
      ease-out backdrop-blur-md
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
        "
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={handleClosePopup}
                className="
            absolute -top-3 -right-3 sm:-top-4 sm:-right-4
            bg-[#ff4fa3] text-white rounded-full
            w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-lg font-bold
            hover:bg-[#ff4fa3]/80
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