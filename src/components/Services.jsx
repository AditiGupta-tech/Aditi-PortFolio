import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    tag: "REVIEW",
    title: "Resume Review",
    // description: "Make every line count.",
    description: "Detailed feedback, content and formatting fixes.",
    accent: "#E9B58D",
  },
  {
    number: "02",
    tag: "PRACTICE",
    title: "Interview Preparation",
    // description: "Prepare with purpose.",
    description: "Personalized interview guidance and tips.",
    accent: "#B7C9B1",
  },
  {
    number: "03",
    tag: "CREATE",
    title: "Resume Writing",
    // description: "Your story, refined.",
    description: "Complete, polished, ATS-friendly resumes.",
    accent: "#C9B8E2",
  },
  {
    number: "04",
    tag: "EXPLAIN",
    title: "Technical Writing",
    // description: "Complexity made clear.",
    description: "Clear, engaging technical content.",
    accent: "#B7C9B1",
  },
  {
    number: "05",
    tag: "DESIGN",
    title: "Web Design",
    // description: "Thoughtful digital spaces.",
    description: "Thoughtful website designs.",
    accent: "#C9B8E2",
  },
  {
    number: "06",
    tag: "BUILD",
    title: "Web Development",
    // description: "Ideas into working products.",
    description: "Responsive, functional websites.",
    accent: "#E9B58D",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="w-full max-w-lg mx-auto lg:mx-0 lg:-ml-4 xl:-ml-6 backdrop-blur-sm bg-black/20 p-4 sm:p-5 rounded-2xl border border-white/10 shadow-lg"
    >
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-y border-[#E9B58D]/30 py-2">
        <div className="flex items-center gap-1.5">
          <span aria-hidden="true" className="text-xs text-[#E9B58D]">
            ✳
          </span>
          <p className="text-xs font-medium text-[#F3EEE8]">
            Available for selected <span className="text-[#E9B58D]"> paid </span> services
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="mailto:aditig135@gmail.com"
            className="inline-flex items-center gap-1 text-xs text-[#E9B58D] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9B58D]"
            aria-label="Email me"
          >
            Mail
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          <a
            href="https://unstop.com/mentor/aditig21?ref=fU0AGP6F"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-[#E9B58D] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9B58D]"
            aria-label="Visit my Unstop profile"
          >
            Unstop Mentor
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mb-3 flex items-end justify-between gap-2">
        <div>
          <h2
            id="services-heading"
            className="text-md sm:text-xl font-semibold tracking-tight text-[#F3EEE8]"
          >
            Services<span className="text-[#E9B58D]">.</span>
          </h2>
        </div>
        <p className="mb-0.5 font-mono text-[10px] tracking-[0.2em] text-[#B7C9B1]">
          WHAT I CAN HELP WITH
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-3.5 sm:gap-x-5 sm:gap-y-4">
        {services.map((service) => (
          <article
            key={service.number}
            className="group min-w-0 border-l border-white/20 pl-3 transition-colors duration-200 hover:border-l-2"
            style={{ borderLeftColor: service.accent }}
          >
            <p
              className="mb-0.5 font-mono text-[9px] tracking-[0.16em] font-medium"
              style={{ color: service.accent }}
            >
              {service.number} / {service.tag}
            </p>

            <h3 className="text-[13px] font-semibold leading-snug text-[#F3EEE8] transition-colors group-hover:text-white">
              {service.title}
            </h3>

            <p className="mt-0.5 text-[11px] leading-relaxed text-gray-400">
              {service.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;