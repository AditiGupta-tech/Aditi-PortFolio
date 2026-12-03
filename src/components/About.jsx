import { useRef, useEffect } from "react";
import { Tilt } from "react-tilt";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Linkedin, Github, Mail } from "lucide-react";
import profilePic from "../assets/aditi.jpg";
import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
gsap.registerPlugin(ScrollTrigger);

const useGsap = (elementRef, animation, delay = 0) => {
  const animationRef = useRef(animation);

  animationRef.current = animation;

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        animationRef.current.from,
        {
          ...animationRef.current.to,
          delay,
          scrollTrigger: {
            trigger: element,
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, element);

    return () => {
      ctx.revert();
    };
  }, [elementRef, delay]);
};

const ServiceCard = ({ index, title, icon }) => {
  const cardRef = useRef(null);

  useGsap(
    cardRef,
    {
      from: {
        opacity: 0,
        y: 100,
        scale: 0.8,
      },
      to: {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "power3.out",
      },
    },
    index * 0.2
  );

  return (
    <Tilt className="w-full sm:w-[250px]">
      <div
        ref={cardRef}
        className="
          border-[2px] border-pink-500
          hover:border-[#00fff7]
          bg-white/5
          backdrop-blur-sm
          shadow-neon-lg
          neon-glow-card
          p-6
          rounded-xl
          hover:scale-105
        "
      >
        <div className="flex flex-col items-center text-center">
          <img
            src={icon}
            alt={title}
            className="w-16 h-16 object-contain mb-4"
          />

          <h3 className="text-white text-[20px] font-semibold">
            {title}
          </h3>
        </div>
      </div>
    </Tilt>
  );
};

const About = () => {
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);
  const imageRef = useRef(null);

  const button1Ref = useRef(null);
  const button2Ref = useRef(null);
  const button3Ref = useRef(null);

  useGsap(
    headingRef,
    {
      from: { opacity: 0, y: -60 },
      to: {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
      },
    },
    0
  );

  useGsap(
    paragraphRef,
    {
      from: { opacity: 0, y: 50 },
      to: {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
      },
    },
    0.3
  );

  useGsap(
    imageRef,
    {
      from: {
        opacity: 0,
        scale: 0.85,
      },
      to: {
        opacity: 1,
        scale: 1.2,
        duration: 1
      },
    },
    0.3
  );

  useGsap(
    button1Ref,
    {
      from: {
        opacity: 0,
        y: 30,
      },
      to: {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
      },
    },
    0.2
  );

  useGsap(
    button2Ref,
    {
      from: {
        opacity: 0,
        y: 30,
      },
      to: {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
      },
    },
    0.3
  );

  useGsap(
    button3Ref,
    {
      from: {
        opacity: 0,
        y: 30,
      },
      to: {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
      },
    },
    0.3
  );

  return (
    <>
      <div ref={headingRef} className="text-center">
        <p
          className={`${styles.sectionSubText} text-[#c4b5fd] animate-pulse`}
        >
          Intro
        </p>

        <h2
          className={`${styles.sectionHeadText} text-transparent bg-clip-text bg-gradient-to-br from-pink-500 to-blue-500 animate-glow-glitch hover:animate-glow-flash transition`}
        >
          About Me
        </h2>
      </div>

      <div
        className="
          mt-10
          flex flex-col lg:flex-row
          items-center lg:items-start
          justify-center
          gap-8 lg:gap-12
          px-4
          w-full
        "
      >
        <div className="shrink-0">
          <img
            ref={imageRef}
            src={profilePic}
            alt="Aditi Gupta"
            className="
              w-60 h-56
              sm:w-64 sm:h-60
              lg:w-[280px] lg:h-[280px]
              object-cover
              rounded-2xl
              border border-white/10
              shadow-[0_0_25px_rgba(255,0,170,0.18)]
              hover:shadow-[0_0_40px_rgba(255,0,170,0.3)]
              hover:-translate-y-1
            "
          />
        </div>

        <div
          className="
            flex flex-col
            justify-between
            lg:h-[280px]
            max-w-2xl
            w-full
            text-center lg:text-left
          "
        >
          <div
            ref={paragraphRef}
            className="
              space-y-1
              text-[14px] sm:text-[15px]
              leading-6
              font-sans
              tracking-wide
            "
          >
            {/* <p className="text-secondary">
              <span className="text-pink-400 font-mono mr-2 text-xs">
                ▸
              </span>
              <span className="text-white font-semibold">
                Upcoming SWE Intern'27 @ UBS
              </span>{" "}
              - building at the intersection of technology and finance.
            </p> */}

            <p className="text-secondary">
              <span className="text-cyan-400 font-mono mr-2 text-xs">
                ▸
              </span>
              <span className="text-white font-semibold">
                AI × Software
              </span>{" "}
              - exploring LLMs, agentic systems & intelligent solutions.
            </p>

            <p className="text-secondary">
              <span className="text-pink-400 font-mono mr-2 text-xs">
                ▸
              </span>
              <span className="text-white font-semibold">
                Open Source
              </span>{" "}
              - GSSoC Project Admin, collaborating and building with the
              community.
            </p>

            <p className="text-secondary">
              <span className="text-cyan-400 font-mono mr-2 text-xs">
                ▸
              </span>
              <span className="text-white font-semibold">
                5x Hackathon Finalist
              </span>{" "}
              - fast problem solving, faster execution.
            </p>

            <p className="text-secondary">
              <span className="text-pink-400 font-mono mr-2 text-xs">
                ▸
              </span>
              <span className="text-white font-semibold">
                Full-Stack Builder
              </span>{" "}
              - crafting sleek interfaces and turning ideas into functional
              products.
            </p>
          </div>

          <div
            className="
              flex flex-wrap
              items-center
              justify-center lg:justify-start
              gap-3
              mt-6 lg:mt-0
            "
          >
            <a
              ref={button1Ref}
              href="https://www.linkedin.com/in/aditi-gupta-profile/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="
                group
                flex items-center gap-2
                px-4 py-2.5
                rounded-2xl
                border border-white/10
                bg-white/[0.03]
                backdrop-blur-sm
                text-gray-400
                text-sm font-medium
                hover:border-cyan-400/50
                hover:bg-cyan-400/[0.07]
                hover:text-cyan-300
                hover:-translate-y-1
                hover:shadow-[0_8px_25px_rgba(34,211,238,0.15)]
              "
            >
              <Linkedin
                size={17}
                className="
                  group-hover:scale-110
                  group-hover:rotate-3
                "
              />

              <span>LinkedIn</span>
            </a>

            <a
              ref={button2Ref}
              href="https://github.com/AditiGupta-tech"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="
                group
                flex items-center gap-2
                px-4 py-2.5
                rounded-2xl
                border border-white/10
                bg-white/[0.03]
                backdrop-blur-sm
                text-gray-400
                text-sm font-medium
                hover:border-pink-400/50
                hover:bg-pink-400/[0.07]
                hover:text-pink-300
                hover:-translate-y-1
                hover:shadow-[0_8px_25px_rgba(236,72,153,0.15)]
              "
            >
              <Github
                size={17}
                className="
                  group-hover:scale-110
                  group-hover:rotate-3
                "
              />

              <span>GitHub</span>
            </a>

            <a
              ref={button3Ref}
              href="mailto:aditig135@gmail.com"
              aria-label="Email"
              className="
                group
                flex items-center gap-2
                px-4 py-2.5
                rounded-2xl
                border border-white/10
                bg-white/[0.03]
                backdrop-blur-sm
                text-gray-400
                text-sm font-medium
                hover:border-green-400/50
                hover:bg-green-400/[0.07]
                hover:text-green-300
                hover:-translate-y-1
                hover:shadow-[0_8px_25px_rgba(74,222,128,0.15)]
              "
            >
              <Mail
                size={17}
                className="
                  group-hover:scale-110
                  group-hover:rotate-3
                "
              />

              <span>Email</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-20 px-8 flex justify-center">
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-10
            justify-items-center
            max-w-6xl
            w-full
          "
        >
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              index={index}
              {...service}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
