// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { Menu, X } from "lucide-react"; 
// import { styles } from "../styles";
// import { navLinks } from "../constants";
// import { logo } from "../assets"; 

// const Navbar = () => {
//   const [active, setActive] = useState("");
//   const [toggle, setToggle] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       const scrollTop = window.scrollY;
//       setScrolled(scrollTop > 100);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <nav
//       className={`
//         w-full flex items-center py-3 fixed top-0 z-50 
//         transition-all duration-300
//         ${scrolled ? "bg-[#0a0a0a]/90 backdrop-blur-md shadow-lg border-b border-pink-500/20" : "bg-transparent"}
//       `}
//     >
//       <div className='w-full flex justify-between items-center max-w-7xl mx-auto flex-wrap px-2 sm:px-6'>
//         {/* Logo */}
//         {/* <Link
//           to='/'
//           className='flex items-center gap-2 min-w-0'
//           onClick={() => {
//             setActive("");
//             window.scrollTo(0, 0);
//           }}
//         >
//           <img
//             src={logo}
//             alt='logo'
//             className='w-9 h-9 object-contain rounded-full border border-white/10 shadow-md'
//           />
//           <p className='text-white text-[18px] font-bold cursor-pointer flex glow-text'>
//             <span className='sm:block hidden'>Portfolio</span>
//           </p>
//         </Link> */}
 
//           <a
//             href='/AditiGupta_ResumeLatest.pdf'
//             target='_blank'
//             rel='noopener noreferrer'
//             className='relative text-pink-400 text-xl font-bold transition-all duration-300 after:absolute after:left-1/2 after:bottom-0 after:h-[2px] after:w-0 after:-translate-x-1/2 after:bg-pink-400 hover:after:w-full after:transition-all after:duration-300 after:content-[""]'
//          >
//             Resume
//           </a>

//         {/* Desktop Nav */}
//         <ul className='list-none hidden lg:flex flex-row gap-6 lg:gap-2'>
//           {navLinks.map((nav) => (
//             <li
//               key={nav.id}
//               className={`
//                 px-3 py-1 rounded-full transition-all duration-300 cursor-pointer 
//                 ${active === nav.title
//                   ? "glow-text text-white shadow-md scale-105"
//                   : "text-secondary hover:glow-text hover:scale-105"}
//               `}
//               onClick={() => setActive(nav.title)}
//             >
//               <a href={`#${nav.id}`}>{nav.title}</a>
//             </li>
//           ))}
//         </ul>

//         {/* Mobile Nav Toggle */}
//         <div className='lg:hidden flex flex-1 justify-end items-center relative'>
//           <button
//             onClick={() => setToggle(!toggle)}
//             className='p-1 rounded border rounded-full border-white/10 shadow-md hover:shadow-pink-500/40 transition'
//           >
//             {toggle ? (
//               <X className='w-7 h-7 text-white' />
//             ) : (
//               <Menu className='w-7 h-7 text-white' />
//             )}
//           </button>

//           {/* Mobile Dropdown Menu */}
//           {toggle && (
//             <div
//               className={`
//                 fixed top-16 right-7 w-[200px] bg-[#0d0d0d]/95 backdrop-blur-lg
//                 border border-pink-500/20 rounded-xl shadow-[0_0_12px_#ec4899]
//                 py-5 px-6 z-50 animate-fade-in
//               `}
//             >
//               <ul className='list-none flex flex-col gap-4'>
//                 {navLinks.map((nav) => (
//                   <li
//                     key={nav.id}
//                     className={`
//                       text-[16px] font-medium cursor-pointer transition-all duration-300 rounded-full px-3 py-1
//                       ${active === nav.title
//                         ? "text-white glow-text bg-pink-500/20 shadow-[0_0_10px_#ec4899]"
//                         : "text-secondary hover:text-white hover:glow-text hover:bg-pink-500/10 hover:shadow-[0_0_8px_#ec4899]"}
//                     `}
//                     onClick={() => {
//                       setToggle(false);
//                       setActive(nav.title);
//                     }}
//                   >
//                     <a href={`#${nav.id}`}>{nav.title}</a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "../constants";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!navLinks || navLinks.length === 0) return;

    const handleIntersect = (entries) => {
      let best = null;
      entries.forEach((entry) => {
        if (!best || entry.intersectionRatio > best.intersectionRatio) {
          best = entry;
        }
      });
      if (best && best.isIntersecting) {
        const id = best.target.id;
        const matched = navLinks.find((n) => n.id === id);
        if (matched) setActive(matched.title);
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: "-40% 0px -40% 0px",
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
    });

    navLinks.forEach((nav) => {
      const el = document.getElementById(nav.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const debug = (e) => {
    };
    window.addEventListener("scroll", debug);
    return () => window.removeEventListener("scroll", debug);
  }, [active]);

  return (
    <nav
      className={`w-full flex items-center py-3 fixed top-0 z-50 transition-all duration-300
        ${scrolled ? "bg-[#0a0a0a]/90 backdrop-blur-md shadow-lg border-b border-pink-500/20" : "bg-transparent"}
      `}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto flex-wrap px-2 sm:px-6">
        <a
          href="/AditiGupta_ResumeLatest.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="relative text-pink-400 text-xl font-bold transition-all duration-300
            after:absolute after:left-1/2 after:bottom-0 after:h-[2px] after:w-0 after:-translate-x-1/2
            after:bg-pink-400 hover:after:w-full after:transition-all after:duration-300 after:content-['']"
        >
          Resume
        </a>

        {/* Desktop Nav */}
        <ul className="list-none hidden lg:flex flex-row gap-6 lg:gap-2">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`px-3 py-1 rounded-full transition-all duration-300 cursor-pointer
                ${active === nav.title ? "glow-text text-white shadow-md scale-105" : "text-secondary hover:glow-text hover:scale-105"}
              `}
              onClick={() => setActive(nav.title)}
            >
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
        </ul>

        {/* Mobile Nav Toggle */}
        <div className="lg:hidden flex flex-1 justify-end items-center relative">
          <button
            onClick={() => setToggle(!toggle)}
            className="p-1 rounded border rounded-full border-white/10 shadow-md hover:shadow-pink-500/40 transition"
          >
            {toggle ? <X className="w-7 h-7 text-white" /> : <Menu className="w-7 h-7 text-white" />}
          </button>

          {toggle && (
            <div
              className={`fixed top-16 right-7 w-[200px] bg-[#0d0d0d]/95 backdrop-blur-lg
                border border-pink-500/20 rounded-xl shadow-[0_0_12px_#ec4899]
                py-5 px-6 z-50 animate-fade-in`}
            >
              <ul className="list-none flex flex-col gap-4">
                {navLinks.map((nav) => (
                  <li
                    key={nav.id}
                    className={`text-[16px] font-medium cursor-pointer transition-all duration-300 rounded-full px-3 py-1
                      ${active === nav.title
                        ? "text-white glow-text bg-pink-500/20 shadow-[0_0_10px_#ec4899]"
                        : "text-secondary hover:text-white hover:glow-text hover:bg-pink-500/10 hover:shadow-[0_0_8px_#ec4899]"}
                    `}
                    onClick={() => {
                      setToggle(false);
                      setActive(nav.title);
                    }}
                  >
                    <a href={`#${nav.id}`}>{nav.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;