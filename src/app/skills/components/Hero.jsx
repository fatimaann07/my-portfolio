import { Code2, Sparkles, Layers, Zap } from "lucide-react";
import { SiPython, SiReact } from "react-icons/si";
function Hero() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-7 space-y-3">
        <span className="text-xs font-bold tracking-widest text-purple-400 uppercase">
          My Skills
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
          Tools I Use to <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-cyan-400">
            Build, Analyze &amp; Create
          </span>
        </h1>
        <p className="text-sm text-slate-400 max-w-xl pt-1">
          Here are the technologies and tools I work with to turn ideas into
          impactful solutions.
        </p>
        <div className="w-12 h-1 bg-linear-to-r from-purple-500 to-indigo-500 rounded-full mt-3" />
      </div>

      {/* Floating Glow & Tech Badges Graphic */}
      <div className="lg:col-span-5 relative flex items-center justify-center min-h-55">
        {/* Ambient Background Glows */}
        <div className="absolute w-56 h-56 rounded-full bg-purple-600/20 blur-3xl pointer-events-none" />
        <div className="absolute w-44 h-44 rounded-full bg-cyan-500/15 blur-2xl top-4 right-10 pointer-events-none" />

        <div className="relative w-full max-w-xs h-56 flex items-center justify-center">
          {/* Central Laptop Card */}
          <div className="relative p-5 rounded-2xl bg-[#0e1322]/80 border border-purple-500/30 shadow-2xl shadow-purple-900/40 text-center">
            <Code2 className="text-cyan-300 mx-auto" size={44} />
          </div>

          {/* Floating Orbiting Badges */}
          <div className="absolute -top-1 left-4 w-10 h-10 rounded-xl bg-[#111728] border border-amber-500/40 flex items-center justify-center shadow-lg shadow-amber-950/40">
            <SiPython className="text-amber-400" size={20} />
          </div>
          <div className="absolute -top-3 right-8 w-11 h-11 rounded-xl bg-[#111728] border border-cyan-500/40 flex items-center justify-center shadow-lg shadow-cyan-950/40">
            <SiReact className="text-cyan-400 animate-spin-slow" size={22} />
          </div>
          <div className="absolute bottom-4 left-0 w-10 h-10 rounded-xl bg-[#111728] border border-purple-500/30 flex items-center justify-center shadow-lg">
            <Zap className="text-purple-400" size={18} />
          </div>
          <div className="absolute top-10 -right-2 w-10 h-10 rounded-xl bg-[#111728] border border-indigo-500/30 flex items-center justify-center shadow-lg">
            <Layers className="text-indigo-400" size={18} />
          </div>
          <div className="absolute -bottom-2 right-4 w-10 h-10 rounded-xl bg-[#111728] border border-pink-500/30 flex items-center justify-center shadow-lg">
            <Sparkles className="text-pink-400" size={18} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
