// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";
// import { styles } from "../styles";
// import {
//   ChevronDown,
//   Code2,
//   Sparkles,
//   Terminal,
// } from "lucide-react";
// import Services from "./Services";

// const typingText = "Building with Logic ⚙️, Styling with Spark ⚡";
// const matrixChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

// const Hero = () => {
//   const [displayedText, setDisplayedText] = useState("");
//   const [charIndex, setCharIndex] = useState(0);
//   const [glitchAditi, setGlitchAditi] = useState("Aditi");
// const [glitchGupta, setGlitchGupta] = useState("Gupta");

//   useEffect(() => {
//     if (charIndex < typingText.length) {
//       const timeout = setTimeout(() => {
//         setDisplayedText((prev) => prev + typingText[charIndex]);
//         setCharIndex(charIndex + 1);
//       }, 70);

//       return () => clearTimeout(timeout);
//     }
//   }, [charIndex]);

// useEffect(() => {
//   const aditi = "Aditi";
//   const gupta = "Gupta";

//   const glitchText = (text) =>
//     text
//       .split("")
//       .map((char) =>
//         Math.random() > 0.7
//           ? matrixChars[Math.floor(Math.random() * matrixChars.length)]
//           : char
//       )
//       .join("");

//   const interval = setInterval(() => {
//     setGlitchAditi(glitchText(aditi));
//     setGlitchGupta(glitchText(gupta));
//   }, 90);

//   const timeout = setTimeout(() => {
//     clearInterval(interval);
//     setGlitchAditi(aditi);
//     setGlitchGupta(gupta);
//   }, 1500);

//   return () => {
//     clearInterval(interval);
//     clearTimeout(timeout);
//   };
// }, []);

//   return (
//     <section className="relative w-full min-h-0 lg:min-h-screen flex flex-col justify-start mx-auto px-5 sm:px-10 pt-10 sm:pt-12 lg:pt-14 pb-8 lg:pb-12 overflow-hidden">

//       {/* Ambient background glow */}
//       <div className="absolute top-1/4 -left-40 w-80 h-80 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />
//       <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl pointer-events-none" />

//       <div className="relative max-w-7xl w-full mx-auto">

//         {/* MAIN HERO CONTENT */}
//         <div className="flex flex-row items-start gap-5 sm:gap-7">

//           {/* NEON TIMELINE */}
//           <motion.div
//             initial={{ opacity: 0, scaleY: 0 }}
//             animate={{ opacity: 1, scaleY: 1 }}
//             transition={{ duration: 1.2 }}
//             className="flex flex-col items-center mt-2 origin-top"
//           >
//             <div className="relative">
//               <div className="absolute inset-0 rounded-full blur-md bg-pink-500/50" />
//               <div className="relative w-3.5 h-3.5 rounded-full bg-pink-500 neon-pulse-dot" />
//             </div>

//             <div className="w-px sm:h-64 h-36 bg-gradient-to-b from-pink-500 via-purple-500 to-cyan-400 opacity-80" />

//             <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
//           </motion.div>

//           {/* CONTENT */}
//           <motion.div
//             initial={{ opacity: 0, x: -25 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.9 }}
//             className="flex-1"
//           >


//             {/* NAME */}
//             {/* NAME */}
// <h5
//   className={`${styles.heroHeadText} !text-[40px] sm:!text-[50px] lg:!text-[58px] leading-tight`}
// >
//   {/* Hello World */}
//   <span
//     className="
//       text-[0.72em]
//       font-sans
//       font-medium
//       bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400
//       bg-clip-text
//       text-transparent
//     "
//   >
//     {"<Hello World. "}
//   </span>

//   {/* I'm */}
//   <span className="text-[0.72em] text-gray-200 font-sans font-medium">
//     I'm{" "}
//   </span>

//   {/* Aditi */}
//   <span className="relative inline-block group cursor-pointer">
//     <span
//       className="
//         font-tech
//         font-black
//         text-[1.08em]
//         text-pink-400
//         transition-all duration-300
//         group-hover:text-pink-300
//         group-hover:-translate-y-[2px]
//         inline-block
//       "
//     >
//       {glitchAditi}
//     </span>
//   </span>

//   {" "}

//   {/* Gupta */}
//   <span className="relative inline-block group cursor-pointer">
//     <span
//       className="
//         font-tech
//         font-black
//         text-[1.08em]
//         text-purple-400
//         transition-all duration-300
//         group-hover:text-purple-300
//         group-hover:-translate-y-[2px]
//         inline-block
//       "
//     >
//       {glitchGupta}
//     </span>

//     {/* subtle hover underline */}
//     <span
//       className="
//         absolute
//         left-0
//         -bottom-1
//         h-[1px]
//         w-0
//         bg-gradient-to-r from-pink-400 to-cyan-400
//         transition-all duration-300
//         group-hover:w-full
//       "
//     />
//   </span>

//   <span className="text-[0.72em] text-gray-500 font-sans">
//     {" />"}
//   </span>
// </h5>


//             {/* STATUS */}
// <div className="mt-1 inline-flex items-center gap-2.5 px-4 py-1 rounded-full border border-green-400/50 bg-green-400/10 shadow-[0_0_18px_rgba(74,222,128,0.15)] backdrop-blur-sm">
//   <span className="relative flex h-2.5 w-2.5">
//     <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-70" />
//     <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.9)]" />
//   </span>

//   <span className="text-sm sm:text-base font-mono font-semibold tracking-wider text-green-300 drop-shadow-[0_0_8px_rgba(74,222,128,0.7)]">
//     UPCOMING SWE INTERN'27 @ UBS
//   </span>

//   <button
//     onClick={() =>
//       document.getElementById("ubs-internship")?.scrollIntoView({
//         behavior: "smooth",
//       })
//     }
//     className="font-mono text-[11px] sm:text-xs text-gray-400 tracking-wide hover:text-white transition-colors duration-300 cursor-pointer"
//   >
//     Read more →
//   </button>
// </div>

//             {/* PROFILE META */}
//             <div className="flex gap-4 flex-wrap mt-5">

//               <span className="text-xs md:text-sm text-white px-3.5 py-1.5 rounded-full bg-cyan-600/10 border border-cyan-400/50 glow-border backdrop-blur-sm">
//                 🏛️ IGDTUW
//               </span>

//               <span className="text-xs md:text-sm text-white px-3.5 py-1.5 rounded-full bg-cyan-600/10 border border-cyan-400/50 glow-border backdrop-blur-sm">
//                 🎓 CSE • 2028
//               </span>

//               <span className="text-xs md:text-sm text-white px-3.5 py-1.5 rounded-full bg-green-600/10 border border-green-400/50 glow-border backdrop-blur-sm">
//                 📈 CGPA: 9.22
//               </span>

//             </div>

//             {/* TYPING LINE */}
//             <div className="mt-6 flex items-center gap-2">

//               <span className="text-pink-500 font-mono text-sm">
//                 $
//               </span>

//               <p className="text-pink-400 font-mono text-sm md:text-base glow-text typing-blink typing-cursor">
//                 {displayedText}
//               </p>

//             </div>

//             {/* MINI CODE BLOCK */}
//             {/* <motion.div
//               initial={{ opacity: 0, y: 15 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 1 }}
//               className="mt-7 max-w-xl"
//             >
//               <div className="rounded-xl border border-white/10 bg-black/20 backdrop-blur-sm overflow-hidden">

//                 <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">

//                   <div className="flex gap-1.5">
//                     <span className="w-2 h-2 rounded-full bg-pink-500/70" />
//                     <span className="w-2 h-2 rounded-full bg-yellow-400/70" />
//                     <span className="w-2 h-2 rounded-full bg-green-400/70" />
//                   </div>

//                   <span className="text-[9px] font-mono text-gray-600">
//                     about_me.exe
//                   </span>

//                 </div>

//                 <div className="px-4 py-3 font-mono text-[10px] sm:text-xs leading-6">

//                   <p>
//                     <span className="text-purple-400">const</span>{" "}
//                     <span className="text-cyan-400">developer</span>{" "}
//                     = {"{"}
//                   </p>

//                   <p className="pl-4">
//                     <span className="text-pink-400">focus</span>:{" "}
//                     <span className="text-gray-300">
//                       "Full-Stack + AI"
//                     </span>,
//                   </p>

//                   <p className="pl-4">
//                     <span className="text-pink-400">mindset</span>:{" "}
//                     <span className="text-gray-300">
//                       "Build. Break. Improve."
//                     </span>
//                   </p>

//                   <p>{"}"}</p>

//                 </div>

//               </div>
//             </motion.div> */}

//           </motion.div>
//         </div>

//         {/* BOTTOM SCROLL INDICATOR */}
//         {/* <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1.8, duration: 1 }}
//           className="flex justify-center mt-24 sm:mt-28"
//         > */}



//         <motion.div
//   initial={{ opacity: 0 }}
//   animate={{ opacity: 1 }}
//   transition={{ delay: 1.8, duration: 1 }}
//   className="flex justify-center mt-20 sm:mt-18 lg:mt-30"
// >
//           <a
//             href="#about"
//             className="group flex flex-col items-center gap-2"
//           >

//             <span className="text-[9px] font-mono tracking-[0.3em] text-gray-600 group-hover:text-pink-400 transition-colors">
//               SCROLL TO EXPLORE
//             </span>

//             <div className="p-2 rounded-full border border-pink-500/70 shadow-neonPink group-hover:scale-110 group-hover:bg-pink-500/10 transition-all">

//               <ChevronDown
//                 className="w-5 h-5 text-pink-400 animate-bounce"
//               />

//             </div>

//           </a>
//         </motion.div>

//       </div>

//     </section>
//   );
// };

// export default Hero;

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { styles } from "../styles";
import { ChevronDown, Trophy } from "lucide-react";
import Services from "./Services";

const typingText = "Building with Logic ⚙️, Styling with Spark ⚡";
const matrixChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

const Hero = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [glitchAditi, setGlitchAditi] = useState("Aditi");
  const [glitchGupta, setGlitchGupta] = useState("Gupta");

  useEffect(() => {
    if (charIndex < typingText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + typingText[charIndex]);
        setCharIndex(charIndex + 1);
      }, 35);

      return () => clearTimeout(timeout);
    }
  }, [charIndex]);

  useEffect(() => {
    const glitchDuration = 1400;
    const glitchInterval = 140;

    const glitchWord = (word) =>
      word
        .split("")
        .map((char) =>
          Math.random() > 0.5
            ? matrixChars[Math.floor(Math.random() * matrixChars.length)]
            : char
        )
        .join("");

    const interval = setInterval(() => {
      setGlitchAditi(glitchWord("Aditi"));
      setGlitchGupta(glitchWord("Gupta"));
    }, glitchInterval);

    const timeout = setTimeout(() => {
      clearInterval(interval);
      setGlitchAditi("Aditi");
      setGlitchGupta("Gupta");
    }, glitchDuration);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between mx-auto px-5 sm:px-10 pt-10 sm:pt-12 lg:pt-14 pb-10 lg:pb-16 overflow-hidden">
      <div className="absolute top-1/4 -left-40 w-80 h-80 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl w-full mx-auto my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
          <div className="lg:col-span-7 flex flex-row items-stretch gap-4 sm:gap-5">
            <motion.div
              initial={{ opacity: 0, scaleY: 0 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{ duration: 1.2 }}
              className="flex flex-col items-center mt-8 origin-top"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full blur-md bg-pink-500/50" />
                <div className="relative w-3.5 h-3.5 rounded-full bg-pink-500 neon-pulse-dot" />
              </div>

              <div className="w-px sm:h-64 h-36 bg-gradient-to-b from-pink-500 via-purple-500 to-cyan-400 opacity-80" />

              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className="flex-1"
            >
              <h5
                className={`${styles.heroHeadText} !text-[36px] sm:!text-[46px] lg:!text-[52px] leading-tight`}
              >
                <span className="text-[0.6em] font-sans font-medium bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {"<Hello World. "}
                </span>

                <span className="text-[0.6em] text-gray-200 font-sans font-medium">
                  I'm{" "}
                </span>

                <span className="relative inline-block group cursor-pointer">
                  <span className="font-tech font-black text-[0.85em] text-pink-400 group-hover:text-transparent group-hover:[-webkit-text-stroke:1px_#F9A8D4] group-hover:-translate-y-[2px] inline-block">
                     {glitchAditi}
                </span>{" "}
                </span>

                <span className="relative inline-block group cursor-pointer ml-2">
                  <span className="font-tech font-black text-[0.85em] text-purple-400 group-hover:text-transparent group-hover:[-webkit-text-stroke:1px_#D8B4FE] group-hover:-translate-y-[2px] inline-block">
                    {glitchGupta}
                    <span className="absolute left-0 bottom-2 h-[1px] w-0 bg-gradient-to-r from-pink-400 to-cyan-400 group-hover:w-full transition all" />
                  </span>
                  </span>
                  <span className="absolute left-0 bottom-3 h-[1px] w-0 bg-gradient-to-r from-pink-400 to-cyan-400 group-hover:w-full" />
               

                <span className="text-[0.72em] text-gray-500 font-sans">
                  {" />"}
                </span>
              </h5>

              {/* <div className="mt-1 inline-flex items-center gap-2.5 px-4 py-1 rounded-full border border-green-400/50 bg-green-400/10 shadow-[0_0_18px_rgba(74,222,128,0.15)] backdrop-blur-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.9)]" />
                </span>

                <span className="text-sm sm:text-base font-mono font-semibold tracking-wider text-green-300 drop-shadow-[0_0_8px_rgba(74,222,128,0.7)]">
                  UPCOMING SWE INTERN'27 @ UBS
                </span>

                <button
                  onClick={() =>
                    document.getElementById("ubs-internship")?.scrollIntoView({
                      behavior: "smooth",
                    })
                  }
                  className="font-mono text-[11px] sm:text-xs text-gray-400 tracking-wide hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  Read more →
                </button>
              </div> */}

              <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-400/25 bg-amber-400/5 backdrop-blur-sm">
                <Trophy className="h-3.5 w-3.5 text-amber-400 shrink-0" />

                <span className="text-xs sm:text-sm tracking-wide text-amber-200/90">
                  National Semi-Finalist @Flipkart GRiD 8.0
                </span>
              </div>

              <div className="flex gap-3 flex-wrap mt-5">
                <span className="text-xs md:text-sm text-white px-3.5 py-1 rounded-full bg-cyan-600/10 border border-cyan-400/50 glow-border backdrop-blur-sm">
                  🏛️ IGDTUW
                </span>

                <span className="text-xs md:text-sm text-white px-3.5 py-1 rounded-full bg-cyan-600/10 border border-cyan-400/50 glow-border backdrop-blur-sm">
                  🎓 CSE • 2028
                </span>

                <span className="text-xs md:text-sm text-white px-3.5 py-1 rounded-full bg-green-600/10 border border-green-400/50 glow-border backdrop-blur-sm">
                  📈 CGPA: 9.22
                </span>
              </div>

              <div className="mt-6 flex items-center gap-2">
                <span className="text-pink-500 font-mono text-sm">$</span>
                <p className="text-pink-400 font-mono text-sm md:text-base glow-text typing-blink typing-cursor">
                  {displayedText}
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.2,
              ease: "easeOut",
            }}
            className="lg:col-span-5 w-full mt-5 lg:mt-8"
          >
            <Services />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="flex justify-center mt-6 sm:mt-8 lg:mt-10"
        >
          <a
            href="#about"
            className="group flex flex-col items-center gap-2"
          >
            <span className="text-[9px] font-mono tracking-[0.3em] text-gray-600 group-hover:text-pink-400 transition-colors">
              SCROLL TO EXPLORE
            </span>

            <div className="p-2 rounded-full border border-pink-500/70 shadow-neonPink group-hover:scale-110 group-hover:bg-pink-500/10">
              <ChevronDown className="w-5 h-5 text-pink-400 animate-bounce" />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;