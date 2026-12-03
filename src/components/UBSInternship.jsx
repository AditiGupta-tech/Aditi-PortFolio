import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  Code2,
  ShieldCheck,
  Terminal,
  Users,
} from "lucide-react";

const stages = [
  {
    id: 1,
    short: "Screening 1",
    title: "Screening I (Eliminatory)",
    label: "INITIAL SCREENING",
    icon: Terminal,

    descriptionPoints: [
      "Academic eligibility and profile screening for CSAI, CSE, IT & AIML.",
      "150 students shortlisted from 720 eligible candidates.",
    ],

    tips: [
      "Keep your CGPA and resume strong.",
      "Make your projects stand out with clear explanations and quantifiable impact. Keep your experiences and skills easy to spot.",
      <p key="resume-template">
        Resume template I used:{" "}
        <a
          href="https://www.overleaf.com/latex/templates/jakes-resume-anonymous/cstpnrbkhndn"
          target="_blank"
          rel="noopener noreferrer"
          className="text-pink-400 hover:text-cyan-400 underline transition-colors"
        >
          Jake's Resume
        </a>
      </p>,
    ],
  },

  {
    id: 2,
    short: "Screening 2",
    title: "Screening II (Eliminatory)",
    label: "SECOND SCREENING",
    icon: Terminal,

    descriptionPoints: [
      "Second shortlist for the technical assessment.",
      "37 students shortlisted from 150 candidates.",
    ],

    tips: [
      "Keep preparing consistently instead of waiting for the shortlist.",
      "Revise DSA, core CS fundamentals, and be thoroughly familiar with your projects.",
    ],
  },

  {
    id: 3,
    short: "TEST",
    title: "Pen & Paper Test (Non-Eliminatory)",
    label: "TECHNICAL ASSESSMENT",
    icon: Code2,

    descriptionPoints: [
      "30-minute offline technical assessment.",
      "20 MCQs, 3 debugging questions, 1 coding question & 1 System Design theory question.",
    ],

    tips: [
      "Revise common DSA patterns and core CS concepts thoroughly.",
      "Focus on speed, accuracy, and conceptual clarity under time pressure.",
    ],
  },

  {
    id: 4,
    short: "CODE",
    title: "Group Coding (Cummulative elimination along with round 3)",
    label: "COLLABORATIVE CODING",
    icon: Users,

    descriptionPoints: [
      "UBS business challenge solved in groups of 5–6 within 1 hour.",
      "Pseudocode-based solution covering OOPs, DBMS, time management & teamwork.",
      "8 students shortlisted for interviews.",
    ],

    tips: [
      "Understand the problem statement thoroughly and prepare possible questions around your solution.",
      "Distribute your time wisely across problem understanding, solution design, and discussion.",
      "Know every aspect of your solution and clearly communicate your individual contribution.",
    ],
  },

  {
    id: 5,
    short: "TECH",
    title: "Technical (Eliminatory)",
    label: "TECHNICAL INTERVIEW",
    icon: ShieldCheck,

    descriptionPoints: [
      "Technical interview conducted by an Executive Director at UBS, Pune.",
      "Covered DSA, OOPs, DBMS, projects, experiences & achievements.",
      "Strong focus on OOPs and DBMS fundamentals.",
    ],

    tips: [
      "Prepare a concise yet thorough 1-minute introduction. Don't just read your resume — follow: WHO → PAST → PRESENT → FUTURE → CONCLUSION.",
      "Explain your thought process clearly instead of jumping straight to the answer.",
      "Be confident and humble. Treat the interview as a conversation with a senior rather than an interrogation.",
    ],
  },

  {
    id: 6,
    short: "HR",
    title: "HR (Eliminatory)",
    label: "FINAL ROUND",
    icon: BriefcaseBusiness,

    descriptionPoints: [
      "Final round focused on communication, motivation & behavioral fit.",
      "Questions included Why UBS?, conflict handling & area of improvement.",
      "Selected among the 3 summer interns.",
    ],

    tips: [
      "Be genuine, confident, and consistent in your answers.",
      "Know why you want the role and understand the company and its business well.",
      "Prepare common HR questions and practice structuring behavioral answers using the STAR method.",
    ],
  },
];

const UBSInternship = () => {
  const [activeStage, setActiveStage] = useState(5);

  const selectedStage = stages[activeStage];
  const ActiveIcon = selectedStage.icon;

  return (
    <section id="ubs-internship" className="relative w-full py-20 px-4 sm:px-8 overflow-hidden font-sans">
      <div className="relative max-w-6xl mx-auto">

        <div
          className="
            relative
            rounded-[26px]
            border border-white/[0.07]
            bg-[#08080d]/75
            backdrop-blur-2xl
            overflow-hidden
            shadow-[0_20px_70px_rgba(0,0,0,0.25)]
          "
        >
          <div
            className="
              absolute
              top-0
              left-8
              right-8
              h-px
              bg-gradient-to-r
              from-transparent
              via-pink-400/60
              to-transparent
            "
          />

          <div
            className="
              flex items-center justify-between
              px-5 sm:px-7
              py-4
              border-b border-white/[0.06]
              bg-gradient-to-r
              from-pink-500/[0.02]
              via-transparent
              to-cyan-500/[0.02]
            "
          >
            <div className="flex items-center gap-3">
              <div
                className="
                  flex items-center justify-center
                  w-7 h-7
                  rounded-lg
                  border border-pink-400/20
                  bg-pink-400/[0.04]
                "
              >
                <Terminal
                  size={13}
                  className="text-pink-400"
                />
              </div>

              <span
                className="
                  font-tech
                  text-sm sm:text-[15px]
                  font-semibold
                  tracking-tight
                  text-gray-300
                "
              >
                ubs_internship
                <span className="text-pink-400">.exe</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />

              <span
                className="
                  font-tech
                  text-[9px] sm:text-[10px]
                  font-semibold
                  tracking-[0.18em]
                  text-cyan-300/80
                "
              >
                TOP 0.4%
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-8 lg:p-10">

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-tech text-pink-500 text-sm font-bold">
                    $
                  </span>

                  <span className="font-tech text-gray-500 text-xs tracking-wide font-medium">
                    ./career/status
                  </span>
                </div>

                <div className="flex items-baseline gap-3">
                  <h2
                    className="
      text-4xl sm:text-5xl lg:text-6xl
      font-black
      tracking-[-0.04em]
      text-white
    "
                  >
                    UBS
                  </h2>

                  <span
                    className="
      font-serif
      italic
      text-[11px] sm:text-xs
      text-gray-400
      tracking-wide
      mb-1
    "
                  >
                    Pune, Maharashtra | India
                  </span>
                </div>
                <div
                  className="
                    mt-2
                    h-[2px]
                    w-14
                    rounded-full
                    bg-gradient-to-r
                    from-pink-500
                    to-cyan-400
                  "
                />

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <span className="font-sans text-pink-300 font-semibold text-sm sm:text-base tracking-wide">
                    SOFTWARE ENGINEERING INTERN
                  </span>

                  <span className="font-tech text-gray-700">
                    //
                  </span>

                  <span className="font-sans text-cyan-300 font-semibold text-sm sm:text-base tracking-wide">
                    SUMMER 2027
                  </span>
                </div>
              </div>

              <div className="lg:text-right">
                <div className="font-tech text-[10px] font-semibold tracking-[0.22em] text-gray-600 mb-2">
                  FINAL_RESULT
                </div>

                <div className="flex items-center lg:justify-end gap-2">
                  <CheckCircle2
                    size={18}
                    className="text-green-400"
                  />

                  <span className="font-sans text-lg font-bold text-green-300">
                    SELECTED
                  </span>
                </div>
              </div>
            </div>

            <div
              className="
                grid grid-cols-3
                gap-3 sm:gap-5
                mt-8
                max-w-2xl
              "
            >
              <Stat
                value="720"
                label="ELIGIBLE"
              />

              <Stat
                value="37"
                label="FINALISTS"
              />

              <Stat
                value="3"
                label="SELECTED"
                highlight
              />
            </div>

            <div className="relative mt-10 mb-8">

              <div
                className="
                  absolute
                  top-5
                  left-5
                  right-5
                  h-px
                  bg-white/10
                "
              />

              <motion.div
                className="
                  absolute
                  top-5
                  left-5
                  h-px
                  bg-gradient-to-r
                  from-pink-500
                  via-purple-500
                  to-cyan-400
                "
                initial={{ width: 0 }}
                animate={{
                  width: `calc(${(activeStage / (stages.length - 1)) * 100}% - 10px)`,
                }}
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                }}
              />

              <div className="relative grid grid-cols-6 gap-1 sm:gap-3">
                {stages.map((stage, index) => {
                  const Icon = stage.icon;

                  const isActive = index === activeStage;
                  const isCompleted = index <= activeStage;

                  return (
                    <button
                      key={stage.id}
                      onClick={() => setActiveStage(index)}
                      className="
                        group
                        flex flex-col
                        items-center
                        text-center
                        focus:outline-none
                      "
                    >
                      <div
                        className={`
                          relative
                          flex items-center justify-center
                          w-10 h-10
                          rounded-full
                          border
                          z-10

                          ${isActive
                            ? "border-pink-400 bg-pink-500/[0.08] shadow-[0_0_18px_rgba(236,72,153,0.18)] scale-110"
                            : isCompleted
                              ? "border-cyan-400/50 bg-cyan-400/[0.04]"
                              : "border-white/10 bg-black/30"
                          }

                          group-hover:border-pink-400/70
                          group-hover:scale-105
                        `}
                      >
                        <Icon
                          size={15}
                          className={
                            isActive
                              ? "text-pink-300"
                              : isCompleted
                                ? "text-cyan-300"
                                : "text-gray-600"
                          }
                        />

                        {isActive && (
                          <span
                            className="
                              absolute
                              inset-[-4px]
                              rounded-full
                              border border-pink-400/15
                              animate-ping
                            "
                          />
                        )}
                      </div>

                      <span
                        className={`
                          font-tech
                          mt-3
                          text-[8px] sm:text-[9px]
                          font-semibold
                          tracking-[0.12em]
                          transition-colors duration-300

                          ${isActive
                            ? "text-pink-300"
                            : isCompleted
                              ? "text-gray-300"
                              : "text-gray-600"
                          }

                          group-hover:text-pink-300
                        `}
                      >
                        {stage.short}
                      </span>

                      <span
                        className={`
                          font-sans
                          hidden sm:block
                          mt-1
                          text-[10px]
                          font-medium
                          transition-colors duration-300

                          ${isActive
                            ? "text-white"
                            : "text-gray-600"
                          }
                        `}
                      >
                        {stage.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedStage.id}
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -10,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="
                    relative
                    rounded-[22px]
                    border border-white/[0.07]
                    bg-white/[0.025]
                    backdrop-blur-xl
                    p-5 sm:p-6
                    overflow-hidden
                  "
                >
                  <div
                    className="
                      absolute
                      left-0
                      top-6
                      bottom-6
                      w-[2px]
                      rounded-full
                      bg-gradient-to-b
                      from-pink-400
                      via-purple-400
                      to-cyan-400
                    "
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">

                      <div
                        className="
                          w-11 h-11
                          rounded-xl
                          border border-pink-400/20
                          bg-pink-400/[0.04]
                          flex items-center justify-center
                        "
                      >
                        <ActiveIcon
                          size={19}
                          className="text-pink-400"
                        />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-tech text-[9px] font-semibold tracking-[0.18em] text-pink-400">
                            ROUND_
                            {String(selectedStage.id).padStart(2, "0")}
                          </span>

                          <ChevronRight
                            size={12}
                            className="text-gray-700"
                          />
                        </div>

                        <h3 className="font-sans mt-1 text-white font-semibold text-base">
                          {selectedStage.title}
                        </h3>
                      </div>
                    </div>

                    <div
                      className="
                        flex items-center gap-1.5
                        px-2.5 py-1
                        rounded-full
                        border border-cyan-400/20
                        bg-cyan-400/[0.035]
                        shrink-0
                      "
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" />

                      <span className="font-tech text-[9px] font-semibold tracking-[0.14em] text-cyan-300">
                        SELECTED
                      </span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <span className="font-tech text-[9px] font-semibold tracking-[0.18em] text-gray-600">
                      {selectedStage.label}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    {selectedStage.descriptionPoints.map(
                      (point, index) => (
                        <motion.div
                          key={point}
                          initial={{
                            opacity: 0,
                            x: -6,
                          }}
                          animate={{
                            opacity: 1,
                            x: 0,
                          }}
                          transition={{
                            delay: index * 0.06,
                            duration: 0.2,
                          }}
                          className="flex items-start gap-2.5"
                        >
                          <span className="font-sans text-pink-400 font-semibold text-xs">
                            ›
                          </span>

                          <span className="font-sans text-gray-300/90 text-xs sm:text-sm leading-5">
                            {point}
                          </span>
                        </motion.div>
                      )
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.06]">
                    <div className="font-tech text-[9px] font-semibold tracking-[0.2em] text-cyan-300 mb-3">
                      IMPORTANT_TIPS
                    </div>

                    <div className="space-y-2">
                      {selectedStage.tips.map(
                        (tip, index) => (
                          <motion.div
                            key={index}
                            initial={{
                              opacity: 0,
                              x: -6,
                            }}
                            animate={{
                              opacity: 1,
                              x: 0,
                            }}
                            transition={{
                              delay: index * 0.08,
                              duration: 0.2,
                            }}
                            className="flex items-start gap-2.5"
                          >
                            <span className="font-sans text-cyan-400 font-semibold text-xs">
                              ›
                            </span>

                            <div className="font-sans text-gray-400 text-xs sm:text-sm leading-5">
                              {tip}
                            </div>
                          </motion.div>
                        )
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-7">
              <div className="flex items-start gap-2">
                <span className="font-tech text-green-400 text-xs">
                  &gt;
                </span>

                <p className="font-sans text-gray-500 text-[11px] sm:text-xs leading-5">
                  <span className="font-tech text-gray-300 font-medium">
                    process.complete
                  </span>

                  {" // "}

                  From{" "}
                  <span className="font-sans text-cyan-400">
                    720
                  </span>{" "}
                  eligible students to{" "}
                  <span className="font-sans text-pink-400">
                    3
                  </span>{" "}
                  selected interns.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.06]">
              <div className="font-tech text-[9px] font-semibold tracking-[0.2em] text-pink-400 mb-3">
                KEY_TAKEAWAYS
              </div>

              <div className="space-y-2.5">
                {[
                  "Consistency > cramming — keep revising everyday.",
                  "Strong fundamentals matter — OOPs and DBMS tested across multiple stages.",
                  "Confidence and communication take you a long way ahead.",
                ].map((tip, index) => (
                  <div
                    key={tip}
                    className="
                      font-sans
                      flex items-start gap-3
                      text-xs sm:text-sm
                      text-gray-400
                    "
                  >
                    <span className="font-tech font-semibold text-cyan-400">
                      0{index + 1}
                    </span>

                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};


const Stat = ({
  value,
  label,
  highlight = false,
}) => {
  return (
    <div
      className={`
        font-sans
        relative
        overflow-hidden
        rounded-2xl
        border
        px-3 py-3
        sm:px-4 sm:py-4
        bg-white/[0.02]

        ${highlight
          ? "border-cyan-400/20 bg-cyan-400/[0.025]"
          : "border-white/[0.07]"
        }
      `}
    >
      <div
        className={`
          absolute
          top-0
          left-0
          right-0
          h-px

          ${highlight
            ? "bg-gradient-to-r from-cyan-400/60 to-transparent"
            : "bg-gradient-to-r from-pink-500/50 to-transparent"
          }
        `}
      />

      <div
        className={`
          text-lg sm:text-xl
          font-bold
          tracking-tight

          ${highlight
            ? "text-cyan-300"
            : "text-white"
          }
        `}
      >
        {value}
      </div>

      <div className="font-tech mt-1 text-[8px] sm:text-[9px] font-semibold tracking-[0.15em] text-gray-600">
        {label}
      </div>
    </div>
  );
};

export default UBSInternship;