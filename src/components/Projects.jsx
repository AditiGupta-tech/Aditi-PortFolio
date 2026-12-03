import { useRef, useEffect } from "react";
import Card from "./Card";
import { styles } from "../styles";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subheadingRef = useRef(null);
  const paragraphRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: -60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        subheadingRef.current,
        { opacity: 0, y: -40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: subheadingRef.current,
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        paragraphRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: paragraphRef.current,
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="px-4 sm:px-6 md:px-8 py-16 max-w-7xl mx-auto"
    >
      <div className="text-center">
        <p
          ref={subheadingRef}
          className={`${styles.sectionSubText} text-[#c4b5fd] animate-pulse`}
        >
          Projects
        </p>

        <h2
          ref={headingRef}
          className={`${styles.sectionHeadText} text-transparent bg-clip-text bg-gradient-to-br from-pink-500 to-blue-500 animate-glow-glitch hover:animate-glow-flash transition duration-500`}
        >
          What I have built so far
        </h2>

        <div className="w-full flex justify-center mt-5">
          <p
            ref={paragraphRef}
            className="mt-3 text-secondary text-[18px] max-w-4xl leading-[30px] text-center"
          >
            "These projects reflect my drive to engineer smart, real-world
            solutions using technology as a tool for innovation and accessibility
            - not just code, but impact."
          </p>
        </div>
      </div>

      <div
        ref={cardRef}
        className="mt-12 flex flex-col sm:flex-col md:flex-row justify-center items-center gap-6 flex-wrap"
      >
        {projects.map((project, index) => (
          <Card key={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;