// import { useEffect, useState } from "react";

// export default function RepoStats() {
//   const [stats, setStats] = useState({ stars: 0, forks: 0, issues: 0 });
//   const [display, setDisplay] = useState({ stars: 0, forks: 0, issues: 0 });

//   useEffect(() => {
//    const fetchStats = async () => {
//   try {
//     const resRepo = await fetch("https://api.github.com/repos/AditiGupta-tech/neonest");
//     const repoData = await resRepo.json();

//     const resIssues = await fetch(
//       "https://api.github.com/search/issues?q=repo:AditiGupta-tech/neonest+type:issue+state:open"
//     );
//     const issuesData = await resIssues.json();

//     setStats({
//       stars: repoData.stargazers_count,
//       forks: repoData.forks_count,
//       issues: issuesData.total_count, 
//     });
//   } catch (err) {
//     console.error("❌ GitHub API fetch failed:", err);
//   }
// };
//     fetchStats();
//   }, []);

//   useEffect(() => {
//     const keys = ["stars", "forks", "issues"];
//     const intervals = {};
//     keys.forEach((key) => {
//       const target = stats[key];
//       let current = 0;
//       const increment = Math.ceil(target / (800 / 16));
//       intervals[key] = setInterval(() => {
//         current += increment;
//         if (current >= target) {
//           clearInterval(intervals[key]);
//           current = target;
//         }
//         setDisplay((prev) => ({ ...prev, [key]: current }));
//       }, 16);
//     });
//     return () => {
//       keys.forEach((key) => clearInterval(intervals[key]));
//     };
//   }, [stats]);

//   const cards = [
//     {
//       value: display.stars,
//       label: "Stars",
//       color: "bg-[#ffe6001a] border border-yellow-300/50 shadow-yellow-400/30",
//     },
//     {
//       value: display.forks,
//       label: "Forks",
//       color: "bg-[#bc6ff112] border border-purple-400/50 shadow-purple-500/30",
//     },
//     {
//       value: display.issues,
//       label: "Issues",
//       color: "bg-[#ff3cac1a] border border-pink-500/40 shadow-pink-500/20",
//     },
//   ];

//   return (
//     <div className="w-full flex justify-center items-center gap-8 flex-wrap">
//       {cards.map((card, idx) => (
//         <div key={idx} className="flex flex-col items-center group">
//           <div
//             className={`relative group w-10 h-10 rounded-full p-2 flex justify-center items-center text-white text-lg font-bold 
//             shadow-lg transition-all transform rotate-x-initial rotate-x-hover ${card.color}`}
//           >
//             {/* <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//               {card.value}
//             </div> */}
//             <div>
//               {card.value}
//             </div>
//             {/* Glowing outline */}
//             <div className="absolute -inset-0.5 rounded-full blur opacity-0 group-hover:opacity-70 group-hover:animate-ping" />
//           </div>
//           <div className="text-sm text-white tracking-wide">{card.label}</div>
//         </div>
//       ))}
//     </div>
//   );
// }

import { useEffect, useState } from "react";

export default function RepoStats() {
  const [stats, setStats] = useState({ stars: 0, forks: 0, issues: 0 });
  const [display, setDisplay] = useState({ stars: 0, forks: 0, issues: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const resRepo = await fetch("https://api.github.com/repos/AditiGupta-tech/neonest");
        const repoData = await resRepo.json();

        const resIssues = await fetch(
          "https://api.github.com/search/issues?q=repo:AditiGupta-tech/neonest+type:issue+state:open"
        );
        const issuesData = await resIssues.json();

        setStats({
          stars: repoData.stargazers_count,
          forks: repoData.forks_count,
          issues: issuesData.total_count,
        });
      } catch (err) {
        console.error("❌ GitHub API fetch failed:", err);
      }
    };
    fetchStats();
  }, []);

  useEffect(() => {
    const keys = ["stars", "forks", "issues"];
    const intervals = {};
    keys.forEach((key) => {
      const target = stats[key];
      let current = 0;
      const increment = Math.ceil(target / (800 / 16));
      intervals[key] = setInterval(() => {
        current += increment;
        if (current >= target) {
          clearInterval(intervals[key]);
          current = target;
        }
        setDisplay((prev) => ({ ...prev, [key]: current }));
      }, 16);
    });
    return () => keys.forEach((key) => clearInterval(intervals[key]));
  }, [stats]);

  const cards = [
    {
      value: display.stars,
      label: "Stars",
      color: "bg-[#00ffff1a] border border-cyan-400/50 shadow-cyan-400/30",
    },
    {
      value: display.forks,
      label: "Forks",
      color: "bg-[#ff7b0012] border border-orange-400/50 shadow-orange-400/30",
    },
    {
      value: display.issues,
      label: "Issues",
      color: "bg-[#ffffff12] border border-white/30 shadow-white/20",
    },
  ];

  return (
    <div className="w-full flex justify-center items-center gap-6 flex-wrap mt-2">
      {cards.map((card, idx) => (
        <div key={idx} className="flex flex-col items-center group">
          <div
            className={`relative w-9 h-9 rounded-full p-2 flex justify-center items-center text-white text-lg font-bold shadow-lg transition-all transform group-hover:scale-110 ${card.color}`}
          >
            <div>{card.value}</div>
            <div className="absolute -inset-0.5 rounded-full blur opacity-0 group-hover:opacity-70 group-hover:animate-ping" />
          </div>
          <div className="text-sm text-white/90 tracking-wide">{card.label}</div>
        </div>
      ))}
    </div>
  );
}