import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "../constants";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 100);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!navLinks?.length) return;

    const sections = navLinks
      .map((nav) => ({
        id: nav.id,
        title: nav.title,
        element: document.getElementById(nav.id),
      }))
      .filter((nav) => nav.element);

    if (!sections.length) return;

    let frameId = null;

    const updateActiveSection = () => {
      frameId = null;

      const activationLine = window.innerHeight * 0.4;
      let current = null;

      for (const section of sections) {
        const rect = section.element.getBoundingClientRect();

        if (rect.top <= activationLine && rect.bottom > activationLine) {
          current = section;
          break;
        }
      }

      if (current) {
        setActive((previous) =>
          previous === current.title ? previous : current.title
        );
      }
    };

    const scheduleUpdate = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  useEffect(() => {
    if (!toggle) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setToggle(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [toggle]);

  return (
    <nav
      className={`w-full flex items-center py-3 fixed top-0 z-50
        ${scrolled
          ? "bg-[#0a0a0a]/90 backdrop-blur-md shadow-lg border-b border-pink-500/20"
          : "bg-transparent"
        }
      `}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto flex-wrap px-2 sm:px-6">
        <a
          href="#contact"
          onClick={() => {
            setActive("");
            setToggle(false);
          }}
          className="group relative inline-flex items-center gap-2 rounded-full
            bg-gradient-to-r from-[#f7e7ce] via-[#f3d3a6] to-[#e4be8b]
            px-2.5 py-1.5 text-sm font-medium text-[#1c130b]
            shadow-[0_4px_20px_rgba(228,190,139,0.35)]
            ring-1 ring-inset ring-white/60 backdrop-blur-md
            hover:scale-[1.03] hover:brightness-105 hover:shadow-[0_6px_28px_rgba(243,211,166,0.6)]
            active:scale-95 whitespace-nowrap"
        >
          <span className="font-mono tracking-wide font-semibold">
            Connect with me ↗
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="list-none hidden lg:flex flex-row gap-6 lg:gap-1">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`px-3 rounded-full cursor-pointer
                ${active === nav.title
                  ? "glow-text text-white shadow-md scale-105"
                  : "text-secondary hover:glow-text hover:scale-105"
                }
              `}
            >
              <a
                href={`#${nav.id}`}
                onClick={() => setActive(nav.title)}
              >
                {nav.title}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Nav Toggle */}
        <div className="lg:hidden flex flex-1 justify-end items-center relative">
          <button
            type="button"
            aria-label={toggle ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={toggle}
            onClick={() => setToggle((previous) => !previous)}
            className="p-1 rounded border rounded-full border-white/10 shadow-md hover:shadow-pink-500/40 transition"
          >
            {toggle ? (
              <X className="w-7 h-7 text-white" />
            ) : (
              <Menu className="w-7 h-7 text-white" />
            )}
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
                    className={`text-[16px] font-medium cursor-pointer rounded-full px-3 py-1
                      ${active === nav.title
                        ? "text-white glow-text bg-pink-500/20 shadow-[0_0_10px_#ec4899]"
                        : "text-secondary hover:text-white hover:glow-text hover:bg-pink-500/10 hover:shadow-[0_0_8px_#ec4899]"
                      }
                    `}
                  >
                    <a
                      href={`#${nav.id}`}
                      onClick={() => {
                        setToggle(false);
                        setActive(nav.title);
                      }}
                    >
                      {nav.title}
                    </a>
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