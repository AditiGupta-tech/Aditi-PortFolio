import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { FaQuoteLeft } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const ClientCard = () => {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <div
      ref={cardRef}
      className="bg-[#1f1f2e]/60 mb-6 backdrop-blur-md border border-pink-400 rounded-2xl p-6 sm:p-8 max-w-8xl mx-auto shadow-[0_0_10px_#f472b6] hover:shadow-[0_0_15px_#f472b6] transition-all duration-300"
    >
      <h3 className="text-center text-2xl sm:text-3xl font-bold text-gradient mb-4 bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent animate-glow-flash">
        S.G. Foods Website
      </h3>

      <div className="flex items-start space-x-4 sm:space-x-6 mb-6">
        <div className="w-6 bg-white rounded-xl self-stretch"></div>
        <div className="text-white text-sm sm:text-base space-y-3">
          <p className="text-lg">
            I developed the S.G. Foods website from the ground up, designing and implementing a modern, fully responsive frontend using the latest web technologies. The site features a clean, user-friendly interface and smooth animations. I ensured that every section was well-structured, visually appealing, and consistent with the brand identity, fulfilling the expectations of client.
          </p>

          <p className="text-lg mb-4">
            Beyond coding, this project gave me valuable exposure to real-world development workflows. I gained hands-on experience in purchasing domains, setting up hosting, and deploying a live website. I also learned the importance of professional client communication, including understanding requirements, providing updates, and incorporating feedback efficiently. Managing timelines, coordinating features, and ensuring a polished final product strengthened my project management and collaborative skills, giving me a complete end-to-end understanding of delivering a production-ready website.
          </p>
        </div>
      </div>

      <ul className="space-y-3 text-white text-sm sm:text-base mb-6">
        <li className="flex items-center">
          <span className="text-pink-400 mr-2">•</span>
          <span className="text-pink-400 font-medium">Tech Stack: Vite, TailwindCSS, GSAP, EmailJS, CloudFlare, NameCheap</span>
        </li>

        <li className="flex items-center">
          <span className="text-pink-400 mr-2">•</span>
          <span className="flex items-center">
            <span className="text-pink-400 font-medium px-1">Website:</span>
            <a
              href="https://www.sgfoods.co/"
              className="relative overflow-hidden text-cyan-400 underline px-2 py-1 transition-colors duration-500 ease-out hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute top-0 left-0 w-0 h-full bg-cyan-400 transition-all duration-500 ease-out hover:w-full -z-10"></span>
              https://www.sgfoods.co/
            </a>
          </span>
        </li>
        <li className="flex items-center">
          <span className="text-pink-400 mr-2">•</span>
          <span className="flex items-center">
            <span className="text-pink-400 font-medium px-1">Testimonial Doc:</span>
            <a
              href="https://drive.google.com/file/d/1IDhR5DtMjgkXdgCOhkbpIfLBipDia1Md/view?usp=drivesdk"
              className="relative overflow-hidden text-cyan-400 underline px-2 py-1 transition-colors duration-500 ease-out hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="absolute top-0 left-0 w-0 h-full bg-cyan-400 transition-all duration-500 ease-out hover:w-full -z-10"></span>
              sgfoods-testimonial.pdf
            </a>
          </span>
        </li>
      </ul>

      <div className="w-full flex justify-center mt-4">
        <div className="relative bg-gradient-to-br from-violet-600 to-purple-800 rounded-2xl p-6 shadow-2xl max-w-3xl text-left border-2 border-purple-500">
          {/* Quote Icon */}
          <div className="absolute top-[-15px] left-1/2 -translate-x-1/2 text-purple-200">
            <FaQuoteLeft className="text-3xl" />
          </div>

          <p className="text-white text-sm sm:text-md leading-relaxed italic mb-4">
            "Aditi built our website from scratch and delivered it ahead of schedule. The design is clean, well-structured, and truly represents our work. She understood our requirements in detail and also suggested valuable ideas that improved the site further. The implementation was efficient, creative, and technically sound. I am fully satisfied with the outcome, the process was smooth, clear and professional throughout, demonstrating great technical skills and professionalism."
          </p>
          <div className="text-white/80 font-bold text-sm sm:text-base italic">
            Mr. Sparsh Goyal, Owner
          </div>
          <div className="text-purple-300 text-xs sm:text-sm mt-1">
            Aug 2025
          </div>
        </div>
      </div>

    </div>
  );

};

const Client = () => {
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);

  useEffect(() => {
    if (headingRef.current) {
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
    }

    if (paragraphRef.current) {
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
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      id="client"
      className=" px-4 sm:px-10 overflow-hidden w-full"
    >
      <div className="text-center mb-14">
        <p className={`${styles.sectionSubText} text-[#c4b5fd] animate-pulse`}>
          Industry Experience
        </p>
        <h2
          ref={headingRef}
          className={`${styles.sectionHeadText} text-transparent bg-clip-text bg-gradient-to-br from-pink-500 to-blue-500 animate-glow-glitch hover:animate-glow-flash transition duration-500`}
        >
          Client Work
        </h2>
        <div className="w-full flex justify-center mt-5">
          <p
            ref={paragraphRef}
            className="mt-3 text-secondary text-[18px] max-w-4xl leading-[30px] text-center"
          >
            "Beyond personal projects, these experiences gave me a taste of real-world
            collaboration, leadership, and impact, giving me the taste of how tech works and the demand for skill."
          </p>
        </div>
      </div>

      <ClientCard />
    </section>
  );
};

export default SectionWrapper(Client, "client");