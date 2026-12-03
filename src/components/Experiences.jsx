// import { useEffect, useRef } from "react";
// import { SectionWrapper } from "../hoc";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { Briefcase, HeartHandshake, Users } from "lucide-react";
// import { experiences } from "../constants";
// import { styles } from "../styles";
// import { ClientCard } from "./Client";

// gsap.registerPlugin(ScrollTrigger);

// const ExperienceCard = ({
//   title,
//   company,
//   duration,
//   description,
//   type,
//   image,
// }) => {
//   const cardRef = useRef(null);

//   const Icon =
//     type === "volunteer"
//       ? HeartHandshake
//       : type === "societies"
//       ? Users
//       : Briefcase;

//   const typeStyles = {
//     professional: {
//       border: "border-pink-400",
//       shadow: "shadow-[0_0_15px_#f472b6]",
//       hoverShadow: "hover:shadow-[0_0_30px_#f472b6]",
//       imageBorder: "border-pink-400",
//     },
//     volunteer: {
//       border: "border-cyan-400",
//       shadow: "shadow-[0_0_15px_#22d3ee]",
//       hoverShadow: "hover:shadow-[0_0_30px_#22d3ee]",
//       imageBorder: "border-cyan-400",
//     },
//     societies: {
//       border: "border-purple-400",
//       shadow: "shadow-[0_0_15px_#c084fc]",
//       hoverShadow: "hover:shadow-[0_0_30px_#c084fc]",
//       imageBorder: "border-purple-400",
//     },
//   };

//   const stylesByType = typeStyles[type] || typeStyles.professional;

//   return (
//     <div
//       ref={cardRef}
//       className={`relative group transform-style-3d`}
//     >
//       <div className="absolute -top-5 left-5 z-10 w-10 h-10 rounded-full bg-[#f72585] text-black flex items-center justify-center shadow-[0_0_12px_#f72585] group-hover:scale-110 transition-transform duration-300">
//         <Icon className="w-5 h-5 text-white group-hover:animate-spin-slow" />
//       </div>

//       <div
//         className={`bg-[#1f1f2e]/60 backdrop-blur-md border ${stylesByType.border} rounded-2xl p-6 pl-16 ${stylesByType.shadow} ${stylesByType.hoverShadow} group-hover:scale-[1.035] group-hover:-translate-y-2 relative overflow-hidden`}
//       >
//         <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-10 blur-xl animate-glow-shine pointer-events-none" />

//         <div className="flex items-center justify-between mb-1">
//           <div>
//             <h3 className="text-white text-xl font-semibold">{title}</h3>
//             <p className="text-neon-blue text-sm">{company}</p>
//           </div>
//           {image && (
//             <img
//               src={image}
//               alt={company + " badge"}
//               className={`w-20 h-20 rounded-full border-[1.5px] ${stylesByType.imageBorder} object-cover`}
//             />
//           )}
//         </div>

//         <p className="text-gray-400 text-sm italic mb-3">{duration}</p>
//         <p className="text-white text-sm leading-relaxed z-10 relative">
//           {description}
//         </p>
//       </div>
//     </div>
//   );
// };

// // ExperienceSection Component
// const ExperienceSection = ({ heading, data, type }) => {
//   const sectionRef = useRef(null);

//   useEffect(() => {
//   const section = sectionRef.current;
//   if (!section) return;

//   const ctx = gsap.context(() => {
//     gsap.fromTo(
//       section.children,
//       { opacity: 0, y: 80 },
//       {
//         opacity: 1,
//         y: 0,
//         duration: 0.8,
//         stagger: 0.2,
//         ease: "power3.out",
//         scrollTrigger: {
//           trigger: section,
//           start: "top 80%",
//           toggleActions: "play none none reverse",
//         },
//       }
//     );
//   }, section);

//   return () => ctx.revert();
// }, []);

//   return (
//     <div className="mb-16">
//       <h3 className="text-2xl font-bold text-center text-gradient mb-8 bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent uppercase tracking-widest">
//         {heading}
//       </h3>

//       {heading === "Professional" && (
//       <div className="w-full max-w-4xl mx-auto mb-10">
//         <ClientCard ref={headingRef}  />
//       </div>
//     )}

//       <div
//         ref={sectionRef}
//         className="flex flex-col w-full max-w-4xl mx-auto gap-10"
//       >
//         {data.map((exp, index) => (
//           <ExperienceCard key={index} index={index} {...exp} type={type} />
//         ))}
//       </div>
//     </div>
//   );
// };

// const Experiences = () => {
//   const headingRef = useRef(null);
//   const paragraphRef = useRef(null);

//   useEffect(() => {
//   const heading = headingRef.current;
//   const paragraph = paragraphRef.current;

//   const ctx = gsap.context(() => {
//     if (heading) {
//       gsap.fromTo(
//         heading,
//         { opacity: 0, y: -60 },
//         {
//           opacity: 1,
//           y: 0,
//           duration: 1,
//           ease: "power2.out",
//           scrollTrigger: {
//             trigger: heading,
//             start: "top 95%",
//             toggleActions: "play none none reverse",
//           },
//         }
//       );
//     }

//     if (paragraph) {
//       gsap.fromTo(
//         paragraph,
//         { opacity: 0, y: 20 },
//         {
//           opacity: 1,
//           y: 0,
//           duration: 1,
//           ease: "power2.out",
//           scrollTrigger: {
//             trigger: paragraph,
//             start: "top 95%",
//             toggleActions: "play none none reverse",
//           },
//         }
//       );
//     }
//   });

//   return () => ctx.revert();
// }, []);

//     return () => {
//       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
//     };
//   }, []);

//   return (
//     <section className="px-6 sm:px-10 overflow-hidden">
//       <div className="text-center mb-14">
//         <p className={`${styles.sectionSubText} text-[#c4b5fd] animate-pulse`}>
//           Work, Internships & Community
//         </p>
//         <h2
//           ref={headingRef}
//           className={`${styles.sectionHeadText} text-transparent bg-clip-text bg-gradient-to-br from-pink-500 to-blue-500 animate-glow-glitch hover:animate-glow-flash transition duration-500`}
//         >
//           Experiences
//         </h2>
//         <div className="w-full flex justify-center mt-5">
//           <p
//             ref={paragraphRef}
//             className="mt-3 text-secondary text-[18px] max-w-4xl leading-[30px] text-center"
//           >
//             "Beyond the code, these experiences gave me a taste of real-world
//             collaboration, leadership, and impact - and showed me how powerful
//             tech becomes when it meets people and purpose."
//           </p>
//         </div>
//       </div>

//       <ExperienceSection
//         heading="Professional"
//         data={experiences.professional}
//         type="professional"
//       />
//       <ExperienceSection
//         heading="Societies & Clubs"
//         data={experiences.societies}
//         type="societies"
//       />
//       <ExperienceSection
//         heading="Volunteer"
//         data={experiences.volunteer}
//         type="volunteer"
//       />
//     </section>
//   );
// };

// export default SectionWrapper(Experiences, "experiences");

import { useEffect, useRef } from "react";
import { SectionWrapper } from "../hoc";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, HeartHandshake, Users } from "lucide-react";
import { experiences } from "../constants";
import { styles } from "../styles";
import { ClientCard } from "./Client";

gsap.registerPlugin(ScrollTrigger);

const ExperienceCard = ({
  title,
  company,
  duration,
  description,
  type,
  image,
}) => {
  const cardRef = useRef(null);

  const Icon =
    type === "volunteer"
      ? HeartHandshake
      : type === "societies"
        ? Users
        : Briefcase;

  const typeStyles = {
    professional: {
      border: "border-pink-400",
      shadow: "shadow-[0_0_15px_#f472b6]",
      hoverShadow: "hover:shadow-[0_0_30px_#f472b6]",
      imageBorder: "border-pink-400",
    },
    volunteer: {
      border: "border-cyan-400",
      shadow: "shadow-[0_0_15px_#22d3ee]",
      hoverShadow: "hover:shadow-[0_0_30px_#22d3ee]",
      imageBorder: "border-cyan-400",
    },
    societies: {
      border: "border-purple-400",
      shadow: "shadow-[0_0_15px_#c084fc]",
      hoverShadow: "hover:shadow-[0_0_30px_#c084fc]",
      imageBorder: "border-purple-400",
    },
  };

  const stylesByType = typeStyles[type] || typeStyles.professional;

  return (
    <div ref={cardRef} className="relative group transform-style-3d">
      <div className="absolute -top-5 left-5 z-10 w-10 h-10 rounded-full bg-[#f72585] text-black flex items-center justify-center shadow-[0_0_12px_#f72585] group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-5 h-5 text-white group-hover:animate-spin-slow" />
      </div>

      <div
        className={`bg-[#1f1f2e]/60 backdrop-blur-md border ${stylesByType.border} rounded-2xl p-6 pl-16 ${stylesByType.shadow} ${stylesByType.hoverShadow} group-hover:scale-[1.035] group-hover:-translate-y-2 relative overflow-hidden`}
      >
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-10 blur-xl animate-glow-shine pointer-events-none" />

        <div className="flex items-center justify-between mb-1">
          <div>
            <h3 className="text-white text-xl font-semibold">{title}</h3>
            <p className="text-neon-blue text-sm">{company}</p>
          </div>

          {image && (
            <img
              src={image}
              alt={company + " badge"}
              className={`w-20 h-20 rounded-full border-[1.5px] ${stylesByType.imageBorder} object-cover`}
            />
          )}
        </div>

        <p className="text-gray-400 text-sm italic mb-3">{duration}</p>
        <p className="text-white text-sm leading-relaxed z-10 relative">
          {description}
        </p>
      </div>
    </div>
  );
};

const ExperienceSection = ({ heading, data, type }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.children,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div className="mb-16">
      <h3 className="text-2xl font-bold text-center text-gradient mb-8 bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent uppercase tracking-widest">
        {heading}
      </h3>

      {heading === "Professional" && (
        <div className="w-full max-w-4xl mx-auto mb-10">
          <ClientCard />
        </div>
      )}

      <div
        ref={sectionRef}
        className="flex flex-col w-full max-w-4xl mx-auto gap-10"
      >
        {data.map((exp, index) => (
          <ExperienceCard key={index} index={index} {...exp} type={type} />
        ))}
      </div>
    </div>
  );
};

const Experiences = () => {
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);

  useEffect(() => {
    const heading = headingRef.current;
    const paragraph = paragraphRef.current;

    const ctx = gsap.context(() => {
      if (heading) {
        gsap.fromTo(
          heading,
          { opacity: 0, y: -60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 95%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (paragraph) {
        gsap.fromTo(
          paragraph,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: paragraph,
              start: "top 95%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="px-6 sm:px-10 overflow-hidden">
      <div className="text-center mb-14">
        <p className={`${styles.sectionSubText} text-[#c4b5fd] animate-pulse`}>
          Work, Internships & Community
        </p>

        <h2
          ref={headingRef}
          className={`${styles.sectionHeadText} text-transparent bg-clip-text bg-gradient-to-br from-pink-500 to-blue-500 animate-glow-glitch hover:animate-glow-flash transition duration-500`}
        >
          Experiences
        </h2>

        <div className="w-full flex justify-center mt-5">
          <p
            ref={paragraphRef}
            className="mt-3 text-secondary text-[18px] max-w-4xl leading-[30px] text-center"
          >
            "Beyond the code, these experiences gave me a taste of real-world
            collaboration, leadership, and impact - and showed me how powerful
            tech becomes when it meets people and purpose."
          </p>
        </div>
      </div>

      <ExperienceSection
        heading="Professional"
        data={experiences.professional}
        type="professional"
      />

      <ExperienceSection
        heading="Societies & Clubs"
        data={experiences.societies}
        type="societies"
      />

      <ExperienceSection
        heading="Volunteer"
        data={experiences.volunteer}
        type="volunteer"
      />
    </section>
  );
};

export default SectionWrapper(Experiences, "experiences");