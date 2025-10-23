// import { latest } from "../constants";
// import { Megaphone, ExternalLink } from "lucide-react";
// import RepoStats from "./RepoStats";

// const Latest = () => {
//   return (
//     <div className="relative mx-auto mt-2 max-w-md sm:max-w-lg bg-gradient-to-br from-[#0f0f1a] to-[#111114] border border-cyan-400/40 rounded-2xl px-5 py-4 shadow-[0_0_22px_#00ffff55] backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-700 hover:scale-[1.015] transition-transform">

//       <div className="absolute -top-3 left-4 flex items-center gap-1 bg-cyan-400 text-black text-xs px-3 py-1 rounded-md font-bold tracking-wide shadow-lg animate-bounce">
//   <Megaphone size={16} className="text-black animate-pulse-slow" />
//   LATEST
// </div>


//       <div className="flex flex-col items-center text-center gap-3">

//         <h3 className="text-lg sm:text-xl font-bold text-cyan-400">
//           {latest.title}
//         </h3>

//         {/* <p className="text-sm text-white/85 px-2 leading-relaxed">
//           {latest.message}
//         </p> */}

//         <RepoStats/>

//         <a
//           href={latest.link}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="inline-flex items-center text-cyan-400 font-semibold hover:bg-cyan-700 hover:text-white transition-all text-base px-2 py-1 rounded-md"
//         >
//           {latest.linkText}&nbsp;&nbsp;
//           <ExternalLink size={16} />
//         </a>

//       </div>
//     </div>
//   );
// };

// export default Latest;

import { latest } from "../constants";
import { Megaphone, ExternalLink } from "lucide-react";
import RepoStats from "./RepoStats";

const Latest = () => {
  return (
    <div className="relative mx-auto max-w-md sm:max-w-lg bg-gradient-to-br from-[#0b0b14] to-[#131317] border border-cyan-400/40 rounded-2xl px-6 py-3 backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-700 hover:scale-[1.02] transition-transform">

      <div className="absolute -top-3 left-4 flex items-center gap-1 bg-cyan-400 text-black text-xs px-3 py-1 rounded-md font-bold tracking-wide shadow-lg animate-bounce">
        <Megaphone size={16} className="text-black animate-pulse-slow" />
        LATEST
      </div>

      <div className="flex flex-col items-center text-center gap-2">

        <h1 className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-orange-400 tracking-wide">
          COMMIT & CONQUER
        </h1>

        <h2 className="text-sm sm:text-base text-white/80">
          by <span className="text-orange-400 font-semibold">CodeBenders</span>, IGDTUW
        </h2>

        <RepoStats />

        <a
          href={latest.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center mt-2 text-cyan-400 font-semibold hover:bg-cyan-500 hover:text-black transition-all text-base px-3 py-1.5 rounded-md shadow-[0_0_10px_#00ffff55]"
        >
          {latest.linkText}&nbsp;
          <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
};

export default Latest;