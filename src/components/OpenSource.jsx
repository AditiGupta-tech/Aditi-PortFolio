// import { useState, useRef, useEffect } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { ExternalLink, Github } from "lucide-react";
// import { openSourceProjects } from "../constants";
// import { styles } from "../styles";
// import { SectionWrapper } from "../hoc";

// gsap.registerPlugin(ScrollTrigger);

// const useGsap = (ref, animation, delay = 0) => {
//   useEffect(() => {
//     if (ref.current) {
//       gsap.fromTo(
//         ref.current,
//         animation.from,
//         {
//           ...animation.to,
//           delay,
//           scrollTrigger: {
//             trigger: ref.current,
//             start: "top 90%",
//             toggleActions: "play none none reverse",
//           },
//         }
//       );
//     }
//   }, [ref, animation, delay]);
// };

// // Card component with theme support
// const OpenSourceCard = ({ project }) => {
//   const cardRef = useRef(null);

//   useGsap(
//     cardRef,
//     {
//       from: { opacity: 0, x: -100 },
//       to: { opacity: 1, x: 0, duration: 0.8 },
//     },
//     0.2
//   );

//   // Theme colors based on project
//   const themeColors = {
//     gssoc: {
//       glow: "#ff6ad5",
//       border: "rgba(255,105,180,0.5)",
//       bg: "linear-gradient(145deg, rgba(20,10,25,0.95), rgba(35,15,40,0.9))",
//       text: "#ff9ff3",
//     },
//     commit: {
//       glow: "#00fff7",
//       border: "rgba(0,255,247,0.5)",
//       bg: "linear-gradient(145deg, rgba(10,20,25,0.95), rgba(20,35,40,0.9))",
//       text: "#00fff7",
//     },
//     codebenders: {
//       glow: "#b18cff",
//       border: "rgba(177,140,255,0.5)",
//       bg: "linear-gradient(145deg, rgba(15,10,30,0.95), rgba(25,20,45,0.9))",
//       text: "#b18cff",
//     },
//     igdtuw: {
//       glow: "#ff7aea",
//       border: "rgba(255,122,234,0.5)",
//       bg: "linear-gradient(145deg, rgba(20,10,25,0.95), rgba(35,15,40,0.9))",
//       text: "#ff7aea",
//     },
//   };

//   const theme =
//     themeColors[project.theme] || themeColors.gssoc; // fallback if theme not set

//   return (
//     <div
//       ref={cardRef}
//       className="relative flex flex-col items-center text-center rounded-2xl p-6 transition-all duration-500 backdrop-blur-xl"
//       style={{
//         background: theme.bg,
//         border: `1px solid ${theme.border}`,
//         boxShadow: `0 0 25px ${theme.glow}88`,
//         zIndex: 50,
//       }}
//     >
//       <img
//         src={project.image}
//         alt={project.name}
//         className="w-36 h-36 object-contain mb-4 rounded-xl border border-white/20"
//       />
//       <h3
//         className="text-xl font-bold"
//         style={{ color: theme.text }}
//       >
//         {project.name}
//       </h3>
//       <p className="text-sm text-white/80 mt-2">{project.program}</p>
//       <p className="text-xs text-[#aaa] mt-1 italic">{project.role}</p>
//       <p className="text-white/70 mt-3 text-sm leading-relaxed px-3">
//         {project.description}
//       </p>

//       <div className="flex justify-center gap-6 mt-4">
//         <a
//           href={project.repo}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="flex items-center gap-1 hover:opacity-80 transition"
//           style={{ color: theme.text }}
//         >
//           <Github size={18} /> Repo
//         </a>
//         <a
//           href={project.link}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="flex items-center gap-1 hover:opacity-80 transition"
//           style={{ color: theme.text }}
//         >
//           <ExternalLink size={18} /> Visit
//         </a>
//       </div>

//       {project.stats && (
//         <div className="flex justify-center gap-6 mt-5 text-sm text-white">
//           {Object.entries(project.stats).map(([key, value]) => (
//             <div key={key} className="flex flex-col items-center">
//               <span
//                 className="text-lg font-semibold"
//                 style={{ color: theme.text }}
//               >
//                 {value}
//               </span>
//               <span className="text-xs uppercase tracking-wide">{key}</span>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// const OpenSource = () => {
//   const headingRef = useRef(null);
//   const [activeTab, setActiveTab] = useState(0);
//   const paragraphRef = useRef(null);
//   const contentRef = useRef(null);

//   useGsap(
//   headingRef,
//   {
//     from: { opacity: 0, y: -60 },
//     to: { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
//   },
//   0
// );

// useGsap(
//   paragraphRef,
//   {
//     from: { opacity: 0, y: 20 },
//     to: { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
//   },
//   0.2
// );

//   useEffect(() => {
//     if (contentRef.current) {
//       gsap.fromTo(
//         contentRef.current,
//         { opacity: 0, y: 30 },
//         { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
//       );
//     }
//   }, [activeTab]);

//   const activeTheme = openSourceProjects[activeTab]?.theme || "gssoc";
//   const glowColors = {
//     gssoc: "from-pink-500 to-yellow-400",
//     commit: "from-cyan-400 to-emerald-300",
//     codebenders: "from-purple-400 to-indigo-300",
//     igdtuw: "from-fuchsia-400 to-pink-400",
//   };

//   return (
//     <div className="text-center mt-6 relative z-20">
//       {/* Heading */}
//       <div
//   ref={headingRef}
//   className="flex flex-col items-center justify-center text-center mx-auto"
// >
//   <p className={`${styles.sectionSubText} text-[#c4b5fd] animate-pulse`}>
//     Contributions
//   </p>

//   <h2
//     className={`${styles.sectionHeadText} text-transparent bg-clip-text bg-gradient-to-br ${
//       glowColors[activeTheme]
//     } animate-glow-glitch`}
//   >
//     Open Source
//   </h2>

//   <p
//     ref={paragraphRef}
//     className="mt-3 text-secondary text-[18px] max-w-4xl leading-[30px] text-center"
//   >
//     "Participating in open source has fueled my drive to turn ideas into real-world solutions — where every contribution creates value beyond code."
//   </p>
// </div>


//       {/* Tabs */}
//       <div className="flex flex-wrap justify-center gap-4 mt-8">
//         {openSourceProjects.map((project, index) => (
//           <button
//             key={index}
//             onClick={() => setActiveTab(index)}
//             className={`px-5 py-2 rounded-full border text-sm font-semibold transition-all duration-300
//               ${
//                 activeTab === index
//                   ? `bg-gradient-to-r ${glowColors[project.theme]} text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]`
//                   : "border-white/40 text-white hover:text-cyan-300 hover:border-cyan-400"
//               }`}
//           >
//             {project.shortName}
//           </button>
//         ))}
//       </div>

//       {/* Content */}
//       <div ref={contentRef} className="relative mt-10 max-w-2xl mx-auto z-40">
//         <OpenSourceCard project={openSourceProjects[activeTab]} />
//       </div>
//     </div>
//   );
// };

// export default SectionWrapper(OpenSource, "opensource");