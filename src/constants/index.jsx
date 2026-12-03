import {
  backend,
  mobile,
  web,
} from "../assets";

const navLinks = [
  { id: "about", title: "About" },
  { id: "skills", title: "Skills" },
  // { id: "client", title: "Work" },
  { id: "projects", title: "Projects" },
  // { id: "opensource", title: "Open Source" },
  { id: "experiences", title: "Experiences" },
  { id: "achievements", title: "Achievements" },
  // { id: "contact", title: "Contact" },
];

const services = [
  {
    title: "Full-Stack Development",
    icon: web,
  },
  {
    title: "Data Structure and Algorithms",
    icon: mobile,
  },
  {
    title: "Open Source Enthusiast",
    icon: backend,
  },
];

const techCategories = [
  {
    title: "Languages",
    icon: "Laptop",
    color: "#ff007f",
    type: "tech",
    items: [
      { name: "C", icon: "Code", proficiency: 90 },
      { name: "C++", icon: "TbBrandCpp", proficiency: 95 },
      { name: "Python", icon: "FaPython", proficiency: 75 },
      { name: "SQL", icon: "TbSql", proficiency: 75 },
      { name: "JavaScript", icon: "IoLogoJavascript", proficiency: 85 },
      { name: "TypeScript", icon: "SiTypescript", proficiency: 60 },
    ],
  },
  {
    title: "Frontend Development",
    icon: "Palette",
    color: "#00fff7",
    type: "tech",
    items: [
      { name: "HTML5", icon: "FaHtml5", proficiency: 98 },
      { name: "CSS3", icon: "FaCss3Alt", proficiency: 96 },
      { name: "Tailwind CSS", icon: "SiTailwindcss", proficiency: 97 },
      { name: "GSAP", icon: "FaMagic", proficiency: 70 },
      { name: "React.js", icon: "FaReact", proficiency: 92 },
      { name: "Next.js", icon: "SiNextdotjs", proficiency: 95 },
    ],
  },
  {
    title: "Backend Development",
    icon: "Settings",
    color: "#50fa7b",
    type: "tech",
    items: [
      { name: "Node.js", icon: "FaNodeJs", proficiency: 90 },
      { name: "Express.js", icon: "SiExpress", proficiency: 80 },
      { name: "REST APIs", icon: "FaServer", proficiency: 90 },
      { name: "JWT", icon: "SiJsonwebtokens", proficiency: 95 },
      { name: "bcrypt.js", icon: "SiBcrypt", proficiency: 95 },
      { name: "Thunder Client", icon: "BsThunderbolt", proficiency: 80 },
    ],
  },
  {
    title: "Databases",
    icon: "Database",
    color: "#ffc107",
    type: "tech",
    items: [
      { name: "MySQL", icon: "DiMysql", proficiency: 75 },
      { name: "MongoDB", icon: "DiMongodb", proficiency: 90 },
    ],
  },
  {
    title: "DevOps",
    icon: "Workflow",
    color: "#e34c26",
    type: "tech",
    items: [
      { name: "Git", icon: "FaGitAlt", proficiency: 80 },
      { name: "GitHub", icon: "FaGithub", proficiency: 90 },
    ],
  },
  {
    title: "Tools",
    icon: "Hammer",
    color: "#9933ff",
    type: "tech",
    items: [
      { name: "Visual Studio Code", icon: "SiVsco", proficiency: 98 },
      { name: "Figma", icon: "SiFigma", proficiency: 90 },
      { name: "Canva", icon: "SiCanva", proficiency: 95 },
    ],
  },
  {
    title: "Soft Skills",
    icon: "Usercheck",
    color: "#F472B6",
    type: "soft",
    items: [
      { name: "Communication", icon: "MessageSquare", description: "Expressing my thoughts better", proficiency: 93 },
      { name: "Leadership", icon: "Users", description: "Growing by leading, guiding and owning team outcomes", proficiency: 95 },
      { name: "Adaptability", icon: "RefreshCw", description: "Thrived the industry through change", proficiency: 90 },
      { name: "Quick Learner", icon: "Bolt", description: "Learning and adapting to tech at pace", proficiency: 85 },
      { name: "Time Management", icon: "Clock", description: "Balancing chaos with calm execution", proficiency: 88 },
      { name: "Networking", icon: "Share2", description: "Collaborating with like-minded people", proficiency: 90 },
    ],
  },
];

const projects = [
  {
    title: "Zeen",
    description:
      "An inclusive learning space tailored for children with dyslexia, with comprehensive awareness tools for parents and educators.",
    tech: [
      "ViteJS",
      "TypeScript",
      "TailwindCSS",
      "NodeJS",
      "ExpressJS",
      "GeminiAPI",
      "Speech-to-Text API",
      "MediaPipe",
      "MongoDB",
      "JSONWebToken",
      "BcryptJS",
      "Render",
    ],
    code: "https://github.com/AditiGupta-tech/Zeen",
    demo: "https://zeen-dyslexia.onrender.com/",
    live: "https://zeen-dyslexia.onrender.com/",
    screenshots: [
      "/Zeen/1.png", "/Zeen/2.png", "/Zeen/3.png", "/Zeen/4.png", "/Zeen/5.png", "/Zeen/6.png",
      "/Zeen/7.png", "/Zeen/8.png", "/Zeen/9.png", "/Zeen/10.png", "/Zeen/11.png", "/Zeen/12.png", "/Zeen/13.png", "/Zeen/14.png", "/Zeen/15.png",
      "/Zeen/16.png", "/Zeen/17.png", "/Zeen/18.png", "/Zeen/19.png", "/Zeen/20.png", "/Zeen/21.png", "/Zeen/22.png", "/Zeen/23.png", "/Zeen/24.png", "/Zeen/25.png", "/Zeen/26.png",
      "/Zeen/27.png", "/Zeen/28.png", "/Zeen/29.png", "/Zeen/30.png",
    ],
  },
  {
    title: "NeoNest",
    description:
      "An AI-powered C code explainer that parses and explains C syntax with inline code blocks and examples using OpenAI API integration.",
    tech: [
      "NextJS",
      "TailwindCSS",
      "GeminiAPI",
      "MongoDB",
      "JSONWebToken",
      "BcryptJS",
      "Vercel",
    ],
    code: "https://github.com/AditiGupta-tech/neonest",
    demo: "https://youtu.be/YGtAwGaNsEE",
    live: "https://neonest-babycare.vercel.app/",
    screenshots: ["/Neo/1.png", "/Neo/2.png", "/Neo/3.png", "/Neo/4.png", "/Neo/5.png", "/Neo/6.png",
      "/Neo/7.png", "/Neo/8.png", "/Neo/9.png", "/Neo/10.png", "/Neo/11.png", "/Neo/12.png", "/Neo/13.png", "/Neo/14.png", "/Neo/15.png",
      "/Neo/16.png", "/Neo/17.png", "/Neo/18.png", "/Neo/19.png", "/Neo/20.png", "/Neo/21.png",],
  },
  {
    title: "pyfilemetre",
    description:
      "pyfilemetre is a Python CLI tool that counts classes and functions, checks for docstrings, and generates Markdown reports for Python projects. It is designed to give you a clear, file-by-file summary of your codebase quickly.",
    tech: ["Python 3", "argparse", "AST"],
    code: "#",
    demo: "#",
    live: "https://pypi.org/project/pyfilemetre/0.1.7/",
    screenshots: ["/pfm/pfm1.png", "/pfm/pfm2.png", "/pfm/pfm3.png"],
  },
  {
    title: "AI News Bias Detector",
    description:
      "An AI-powered tool that fetches real-time news via NewsAPI, detects political bias using BERT and keyword matching, and evaluates sentiment/objectivity with TextBlob. Helps users understand media bias and form informed opinions.",
    tech: ["Python", "BERT transformer", "Streamlit", "TextBlob", "PyTorch", "News API", "Hugging Face Transformers"],
    code: "https://github.com/AditiGupta-tech/news-bias-detector",
    demo: "https://aditigupta-tech-ai-news-bias-detector.streamlit.app/",
    live: "https://aditigupta-tech-ai-news-bias-detector.streamlit.app/",
    screenshots: ["/ainbd/1.png", "/ainbd/2.png", "/ainbd/3.png", "/ainbd/4.png", "/ainbd/5.png",],
  },
  // {
  //   title: "MediSync",
  //   description:
  //     "A hospital management app solving overcrowding, mismanagement and communication gaps with AI-powered report summaries, doctor trackings and smart appointments.",
  //   tech: ["Figma"],
  //   code: "https://youtu.be/ifYxC-juFEY",
  //   demo: "https://youtu.be/ifYxC-juFEY",
  //   live: "https://youtu.be/ifYxC-juFEY",
  //   screenshots: ["/Medi/1.png", "/Medi/2.png", "/Medi/3.png", "/Medi/4.png", "/Medi/5.png", "/Medi/6.png",
  //     "/Medi/7.png", "/Medi/8.png", "/Medi/9.png", "/Medi/10.png", "/Medi/11.png", "/Medi/12.png", "/Medi/13.png", "/Medi/14.png", "/Medi/15.png",
  //     "/Medi/16.png", "/Medi/17.png",],
  // },
];

const achievements = [
  {
    name: "National Semi-Finalist - Flipkart GRiD 8.0'26",
    description: (
      <>
        <br />
        Advanced to the{" "}
        <span className="text-pink-400 font-bold">
          National Semi-Finals
        </span>
        , competing among{" "}
        <span className="text-green-400 font-bold">
          165K+ registered participants
        </span>
      </>
    ),
    tags: [
      { name: "Flipkart", color: "text-pink-400 border-pink-400" },
      { name: "GRiD 8.0", color: "text-yellow-400 border-yellow-400" },
      { name: "National Level", color: "text-yellow-400 border-yellow-400" },
      { name: "Semi-Finalist", color: "text-yellow-400 border-yellow-400" },
    ],
    image: "/fg.png",
  },
  {
    name: "Qualified Internal Round - SIH'25",
    description: (
      <>
        <span className="font-bold text-blue-400">Problem ID : 25071</span> <br />
        <span className="font-bold text-blue-400">Al-Based Rockfall Prediction and Alert System for Open-Pit Mines</span> <br />
        Built <span className="text-yellow-400 font-semibold underline underline-offset-2"> RockIQ
        </span>, a <span className="text-pink-400 font-bold">full-stack website with Gen-AI and ML</span> which detects rockfall probability for pit mines and visualises risks using a <span className="text-pink-400 font-bold">DEM model</span>. <br />
        {" "}
      </>
    ),
    tags: [
      { name: "SIH", color: "text-blue-400 border-blue-400" },
      { name: "Internals", color: "text-cyan-400 border-cyan-400" },
      { name: "AIML", color: "text-cyan-400 border-cyan-400" },
      { name: "TeamCodeVixens", color: "text-cyan-400 border-cyan-400" },
    ],
    image: "/sih.png",
  },
  {
    name: "Finalsists - HackVision, NSUT",
    description: (
      <>
        <span className="font-bold text-blue-400">NEXT-GEN HEALTH TECH</span> <br />
        Built <span className="text-yellow-400 font-semibold underline underline-offset-2"> Remotion
        </span>{" "} which focuses on helping individuals with paralysis or injuries affecting physical movement using machine learning by tracking motion progress and providing visualisations and valuable insights.
        {" "}
      </>
    ),
    tags: [
      { name: "HackVision", color: "text-pink-400 border-pink-400" },
      { name: "ML", color: "text-yellow-400 border-yellow-400" },
      { name: "WebDev", color: "text-yellow-400 border-yellow-400" },
      { name: "TeamHealSync", color: "text-yellow-400 border-yellow-400" },
    ],
    image: "/hackvision.jpeg",
  },
  {
    name: "Top 10 - UX Voyage, NSUT",
    description: (
      <>
        <span className="font-bold text-blue-400">Problem Statement 1</span> <br />
        <span className="font-bold text-blue-400">The Forgotten Tech: Designing for the digitally left behind.</span> <br />
        Built an app prototype for
        {" "}
        <span className="text-yellow-400 font-semibold underline underline-offset-2"> Sugam Sahayak
        </span>{" "}
        using <span className="text-pink-400 font-bold">Figma</span>. <br />
        Our team qualified as{" "}
        <span className="text-green-400 font-bold">Top 10</span> teams in the finale.
      </>
    ),
    tags: [
      { name: "UXVoyage", color: "text-blue-400 border-blue-400" },
      { name: "UI/UX", color: "text-cyan-400 border-cyan-400" },
      { name: "Figma", color: "text-cyan-400 border-cyan-400" },
      { name: "TeamUxxelerate", color: "text-cyan-400 border-cyan-400" },
    ],
    image: "/uxvoyage.png",
  },
  {
    name: "Finalist - Innovate4Humanity'25, NSUT",
    description: (
      <>
        Built a{" "}
        <span className="text-yellow-400 font-semibold underline underline-offset-2">
          hospital management app prototype
        </span>{" "}
        using <span className="text-pink-400 font-bold">Figma</span>. <br />
        Our team emerged as finalist by earning a position amongst{" "}
        <span className="text-green-400 font-bold">Top 36</span> teams.
      </>
    ),
    tags: [
      { name: "Hackathon", color: "text-pink-400 border-pink-400" },
      { name: "UI/UX", color: "text-yellow-400 border-yellow-400" },
      { name: "Figma", color: "text-yellow-400 border-yellow-400" },
      { name: "HospitalManagement", color: "text-yellow-400 border-yellow-400" },
    ],
    image: "/Medi/1.png",
  },
  {
    name: "Semi Finalist - Build With India'25, Google",
    description: (
      <>
        Proposed a platform for{" "}
        <span className="text-yellow-400 font-medium underline underline-offset-2">
          jobs and internships
        </span>{" "}
        along with resources. <br />
        With a massive competition, our team won a spot in{" "}
        <span className="text-green-400 font-bold">Top 500</span> out of{" "}
        <span className="text-pink-400 font-bold">25,128</span> registrations.
      </>
    ),
    tags: [
      { name: "Google", color: "text-blue-400 border-blue-400" },
      { name: "Innovation", color: "text-cyan-400 border-cyan-400" },
      { name: "UI/UX", color: "text-cyan-400 border-cyan-400" },
      { name: "Figma", color: "text-cyan-400 border-cyan-400" },
    ],
    image: "/js.png",
  },
  {
    name: "Semi Finalist - Smart Delhi Ideathon'25, GGSIPU | Vigyan Bhawan",
    description: (
      <>
        <span className="font-bold text-blue-400">Track: SDI002</span> <br />
        Proposed a platform for{" "}
        <span className="underline underline-offset-2 text-cyan-400 font-medium">
          waste management at source
        </span>{" "}
        with AI-powered waste scanner and scrap dealings. <br />
        After competing with 1000+ teams, we finally secured a place amongst{" "}
        <span className="text-green-400 font-bold">Top 33</span> rank in track.
      </>
    ),
    tags: [
      { name: "SDI", color: "text-pink-400 border-pink-400" },
      { name: "WasteManagement", color: "text-yellow-400 border-yellow-400" },
      { name: "UI/UX", color: "text-yellow-400 border-yellow-400" },
      { name: "Figma", color: "text-yellow-400 border-yellow-400" },
    ],
    image: "/sdi.jpg",
  },
  {
    name: "Cleared Round1 - CodeClash 2.0 2025, GGSIPU | Google",
    description: (
      <>
        Developed a full stack wesbite with cutting edge technology for{" "}
        <span className="underline underline-offset-2 text-cyan-400 font-medium">
          new born care
        </span>{" "}
        with AI-powered schedule trackers and smart loggings. <br />
        Achieved a place amongst selected teams for mentoring round.
      </>
    ),
    tags: [
      { name: "TeamSynTechs", color: "text-blue-400 border-blue-400" },
      { name: "FullStack", color: "text-cyan-400 border-cyan-400" },
      { name: "CodeClash", color: "text-cyan-400 border-cyan-400" },
      { name: "Baby Care", color: "text-cyan-400 border-cyan-400" },
    ],
    image: "/cc.jpg",
  },
  {
    name: "Participant - AlgoVerse'25, HWI | Microsoft",
    description: (
      <>
        <span className="font-bold text-blue-400">AI/ML: Problem Statement 1</span> <br />
        <span className="font-bold text-blue-400">Lack of accessibility for differently abled</span> <br />
        Built a full stack website support for children suffering from{" "}
        <span className="underline underline-offset-2 text-purple-500 font-medium">
          dyslexia and related issues
        </span>{" "}.
      </>
    ),
    tags: [
      { name: "TeamHeuristics", color: "text-pink-400 border-pink-400" },
      { name: "FullStack", color: "text-yellow-400 border-yellow-400" },
      { name: "Dyslexia", color: "text-yellow-400 border-yellow-400" },
      { name: "ChildSupport", color: "text-yellow-400 border-yellow-400" },
    ],
    image: "/algo.jpg",
  },
];

const experiences = {
  professional: [
    {
      title: "McKinsey.org Forward Program Learner",
      company: "McKinsey.org",
      duration: "Oct 2026 – Present",
      description:
        <p>Part of in the McKinsey.org Forward program to strengthen problem-solving, critical thinking, communication, and leadership skills through practical, real-world learning. </p>,
      image: "mck.png",
    },
    {
      title: "Project Admin : NeoNest",
      company: "GirlScript Summer of Code",
      duration: "Jul 2025 – Oct 2025",
      description:

        <>
          <p>
            Led NeoNest as a Project Admin in GSSoC'25, collaborated with contributors,
            managed issues, reviewed and merged PRs to drive impactful open-source
            development. Ended the season with{" "}
            <span className="font-bold text-green-400">92</span> forks,{" "}
            <span className="font-bold text-green-400">40</span> stars,{" "}
            <span className="font-bold text-green-400">42</span> merged PRs and{" "}
            <span className="font-bold text-green-400">35</span> new contributors.
            <a
              href="https://lnkd.in/p/gKHat_7x"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 px-1 py-1.5 text-sm font-semibold text-purple-400 transition-all duration-200 hover:border-purple-400/60 hover:underline"
            > View Contributor Experience ↗ </a> </p>
        </>,
      image: "gssoc.jpg",
    },
    // {
    //   title: "Project Admin : NeoNest",
    //   company: "Commit and Conquer by CodeBenders, IGDTUW",
    //   duration: "Oct 2025 – Nov 2025",
    //   description:
    //    <p>Led NeoNest as a Project Admin in GSSoC'25, collaborated with contributors, managed issues, reviewed and merged PRs to drive impactful open-source development. </p>,
    //   //  Ended the season with <span className="font-bold text-green-400"> 92 </span> forks, <span className="font-bold text-green-400"> 40 </span> stars, <span className="font-bold text-green-400"> 42 </span> merged PRs and <span className="font-bold text-green-400"> 35 </span> new contributors.
    //   image: "c&c.png",
    // },
    {
      title: "Open Source Contributor",
      company: "Social Summer of Code",
      duration: "Jun 2025 – Aug 2025",
      description:
        "Contributed frontend components, explored various projects and networked with mentors and admins.",
      image: "ssoc.jpg",
    },
    {
      title: "GenAI and Prompt Engineering Training Program",
      company: "IGDTUW",
      duration: "Jun 2025 – Jul 2025 (6 weeks)",
      description:
        "Built an AI News Bias Detector using StreamLit, TextBlob, Hugging Face, PyTorch and NewsAPI.",
      image: "genai.jpg",
    }
  ],
  societies: [
    {
      title: "Technical Associate",
      company: "IEEE, IGDTUW",
      duration: "Oct 2026 – Present",
      description:
        "Supporting technical initiatives, coordinating events, and contributing to student engagement in technology and innovation.",
    },
    {
      title: "WebDev Team Member",
      company: "Microsoft Student Chapter, IGDTUW",
      duration: "Jul 2025 – May 2026",
      description:
        "Polishing the official website with engaging updates and UI enhancements.",
    },
    {
      title: "Research & Content Core",
      company: "Asssetmerkle, IGDTUW",
      duration: "Sep 2025 – May 2026",
      description:
        "Contributed to research and content strategy by gathering insights, developing engaging content, and supporting research-driven initiatives for the team.",
    },
    // {
    //   title: "Social Media Core",
    //   company: "HackClub, IGDTUW",
    //   duration: "Dec 2024 – Present",
    //   description:
    //     "Managing social media engagement and content flow for HackClub’s events.",
    // }
  ],

  volunteer: [
    {
      title: "Marketing Associate",
      company: "IGDTUW Insider",
      duration: "Oct 2026 – Present",
      description:
        "Supported marketing initiatives for the university’s annual magazine by promoting campaigns, engaging the student community, and contributing to outreach and visibility.",
    },
    {
      title: "Head Coordinator - Event Management",
      company: "Taarangana'25, IGDTUW",
      duration: "Feb 2025 – Mar 2025",
      description:
        "Contributed creative ideas for the fest, organized events, and led the team efficiently.",
    },
    {
      title: "Public Relations Lead",
      company: "Aarohan'25, BHAV IGDTUW",
      duration: "Dec 2024 – Feb 2025",
      description:
        "Promoted the event with creative strategies, resulting in a 15% increase in participation.",
    },
  ],
};

export const certificates = [
  {
    name: "Adobe University Hackathon 2026",
    image: "/auh.png",
    textColor: "text-[#A855F7]",
  },
  {
    name: "Google Cloud Study Jams",
    image: "/gcsj.png",
    textColor: "text-[#00e6ff]",
  },
  {
    name: "Generative AI and Prompt Engineering Internship",
    image: "/genai_internship.jpg",
    textColor: "text-[#FF6B6B]",
  },
  {
    name: "GSSOC'25",
    image: "/gssoc_certi.jpg",
    textColor: "text-[#FFB347]",
  },
  {
    name: "SSOC 4.0",
    image: "/ssoc_certi.jpg",
    textColor: "text-[#C7A6FF]",
  },
  {
    name: "Commit & Conquer",
    image: "/c&c_certi.jpg",
    textColor: "text-[#C8A2FF]",
  },
  {
    name: "AlgoVerse",
    image: "/Algoverse.jpg",
    textColor: "text-[#A8E6CF]",
  },
  {
    name: "Weignite",
    image: "/Weignite.png",
    textColor: "text-[#ff4fa3]",
  },
  {
    name: "LeanIn Hacks",
    image: "/LeanIn.png",
    textColor: "text-[#a64eff]",
  },
  {
    name: "DSA Cohort",
    image: "/DSA.jpg",
    textColor: "text-[#3cff90]",
  },
  {
    name: "IoT Quiz",
    image: "/IoT.jpg",
    textColor: "text-[#ffb84d]",
  },
  {
    name: "MAD Workshop",
    image: "/MAD.png",
    textColor: "text-[#ff6347]",
  },
  {
    name: "AssetMerkle 2024",
    image: "/AM'24.jpg",
    textColor: "text-[#4df3ff]",
  },
  {
    name: "Aperture 2.0",
    image: "/Aperture 2.0.png",
    textColor: "text-[#ff6bcb]",
  },
];

const latest = {
  title: "🚀 Project Admin: NeoNest, GSSoC'25",
  link: "https://github.com/AditiGupta-tech/neonest",
  linkText: "Contribute Now",
};

// export const openSourceProjects = [
//   {
//     id: 1,
//     title: "Commit & Conquer",
//     org: "CodeBenders, IGDTUW",
//     role: "Open Source Contributor",
//     description:
//       "An open-source contribution program focused on mentorship, collaboration, and impactful community-driven projects.",
//     highlights: [
//       { label: "Stars", value: "150+" },
//       { label: "Pull Requests", value: "25+" },
//       { label: "Contributors", value: "200+" },
//     ],
//     images: [
//       "/images/commit1.png",
//       "/images/commit2.png",
//       "/images/commit3.png",
//     ],
//   },
//   {
//     id: 2,
//     title: "GirlScript Summer of Code '25",
//     org: "GirlScript Foundation",
//     role: "Contributor & Project Maintainer",
//     description:
//       "Contributed to multiple open-source repositories, improving UI/UX and optimizing performance across projects.",
//     highlights: [
//       { label: "Stars", value: "300+" },
//       { label: "PRs Merged", value: "40+" },
//       { label: "Participants", value: "1000+" },
//     ],
//     images: [
//       "/images/gssoc1.png",
//       "/images/gssoc2.png",
//       "/images/gssoc3.png",
//     ],
//   },
// ];

// export const openSourceProjects = [
//   {
//     name: "GirlScript Summer of Code 2025",
//     shortName: "GSSoC'25",
//     program: "GirlScript Foundation",
//     role: "Contributor",
//     description:
//       "Contributed to multiple repositories, raising PRs, improving documentation, and fixing bugs in major open-source projects.",
//     repo: "https://github.com/GSSOC",
//     link: "https://gssoc.girlscript.tech/",
//     image: "/images/gssoc.png",
//     theme: "gssoc",
//     stats: { PRs: 18, Merged: 15 },
//   },
//   {
//     name: "Commit & Conquer",
//     shortName: "Commit&Conquer",
//     program: "Hackathon",
//     role: "Open Source Contributor",
//     description:
//       "Worked on full-stack enhancements, API integration, and improved backend logic for a project during the event.",
//     repo: "https://github.com/commit-and-conquer",
//     link: "https://commitandconquer.tech",
//     image: "/images/commit.png",
//     theme: "commit",
//     stats: { PRs: 8, Merged: 6 },
//   },
//   {
//     name: "CodeBenders",
//     shortName: "CodeBenders",
//     program: "IGDTUW Event",
//     role: "Team Lead & Developer",
//     description:
//       "Led development on a collaborative platform encouraging open contributions and real-time code learning.",
//     repo: "https://github.com/codebenders",
//     link: "https://codebenders.tech",
//     image: "/images/codebenders.png",
//     theme: "codebenders",
//     stats: { PRs: 5, Merged: 4 },
//   },
//   {
//     name: "IGDTUW Open Source",
//     shortName: "IGDTUW",
//     program: "University Program",
//     role: "Contributor",
//     description:
//       "Participated in community-driven projects, improving features and documentation for academic repositories.",
//     repo: "https://github.com/igdtuw",
//     link: "https://igdtuw.ac.in/",
//     image: "/images/igdtuw.png",
//     theme: "igdtuw",
//     stats: { PRs: 6, Merged: 5 },
//   },
// ];

export {
  navLinks,
  services,
  techCategories,
  projects,
  achievements,
  experiences,
  latest,
};