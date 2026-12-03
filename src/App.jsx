import { useEffect, useRef } from "react";
import { BrowserRouter } from "react-router-dom";
import {
  NeonInteractiveBG,
  About,
  Contact,
  Projects,
  Hero,
  Navbar,
  Skills,
  Achievements,
  Experiences,
  Footer,
  // UBSInternship,
} from "./components";

const App = () => {
  const dotRef = useRef(null);
  const trailRef = useRef(null);
  const particleContainerRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const trail = trailRef.current;
    const particleContainer = particleContainerRef.current;

    if (!dot || !trail || !particleContainer) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let trailX = mouseX;
    let trailY = mouseY;

    let frameId = null;
    let particleFrameId = null;
    let lastParticleTime = 0;
    let isMoving = false;

    const PARTICLE_INTERVAL = 40;
    const TRAIL_SMOOTHING = 0.30;
    const MAX_PARTICLES = 25;

    const setPosition = (element, x, y) => {
      element.style.transform =
        `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const createParticle = (x, y) => {
      if (particleContainer.childElementCount >= MAX_PARTICLES) {
        particleContainer.firstElementChild?.remove();
      }

      const particle = document.createElement("div");
      particle.className = "cursor-particle";
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;

      particleContainer.appendChild(particle);

      particle.addEventListener(
        "animationend",
        () => particle.remove(),
        { once: true }
      );
    };

    const handlePointerMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      isMoving = true;

      if (frameId === null) {
        frameId = requestAnimationFrame(updateCursor);
      }

      const now = performance.now();

      if (now - lastParticleTime >= PARTICLE_INTERVAL) {
        createParticle(mouseX, mouseY);
        lastParticleTime = now;
      }
    };

    const updateCursor = () => {
      frameId = null;

      setPosition(dot, mouseX, mouseY);

      trailX += (mouseX - trailX) * TRAIL_SMOOTHING;
      trailY += (mouseY - trailY) * TRAIL_SMOOTHING;

      const distanceX = mouseX - trailX;
      const distanceY = mouseY - trailY;

      if (Math.abs(distanceX) < 0.1 && Math.abs(distanceY) < 0.1) {
        trailX = mouseX;
        trailY = mouseY;
      }

      setPosition(trail, trailX, trailY);

      if (trailX !== mouseX || trailY !== mouseY) {
        frameId = requestAnimationFrame(updateCursor);
      }
    };

    const handlePointerLeave = () => {
      dot.style.opacity = "0";
      trail.style.opacity = "0";
    };

    const handlePointerEnter = () => {
      dot.style.opacity = "1";
      trail.style.opacity = "1";
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (frameId !== null) {
          cancelAnimationFrame(frameId);
          frameId = null;
        }
      }
    };

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    if (!finePointer.matches) {
      dot.style.display = "none";
      trail.style.display = "none";
      particleContainer.style.display = "none";
      return;
    }

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.documentElement.addEventListener(
      "pointerleave",
      handlePointerLeave
    );
    document.documentElement.addEventListener(
      "pointerenter",
      handlePointerEnter
    );
    document.addEventListener("visibilitychange", handleVisibilityChange);

    setPosition(dot, mouseX, mouseY);
    setPosition(trail, trailX, trailY);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );
      document.documentElement.removeEventListener(
        "pointerenter",
        handlePointerEnter
      );
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      if (frameId !== null) cancelAnimationFrame(frameId);
      if (particleFrameId !== null) cancelAnimationFrame(particleFrameId);

      particleContainer.replaceChildren();
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="relative">
        <div className="fixed top-0 left-0 right-0 h-full -z-50 w-full">
          <NeonInteractiveBG />
        </div>

        <div className="pointer-events-none fixed inset-0 z-[100]">
          <div ref={dotRef} className="cursor-dot" />
          <div ref={trailRef} className="cursor-trail" />
          <div
            ref={particleContainerRef}
            className="cursor-particles-container"
          />
        </div>

        <div className="relative z-10">
          <Navbar />
          <Hero />
          <About />
          {/* <UBSInternship /> */}
          <Skills />
          {/* <Client /> */}
          <Projects />
          <Experiences />
          <Achievements />

          <div className="relative z-10">
            <Contact />
            <Footer />
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;