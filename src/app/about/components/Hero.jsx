import Image from "next/image";
import {
  Code2,
  Brain,
  Users,
} from "lucide-react";
function Hero() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      {/* Left Text */}
      <div className="lg:col-span-7 space-y-6">
        <div className="inline-block text-sm font-bold text-purple-400 uppercase tracking-wider">
          About Me
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
          Turning Ideas into{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-indigo-400">
            Intelligent
          </span>{" "}
          Solutions.
        </h1>
        <div className="space-y-4 text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl">
          <p>
            I&apos;m Ansaf Fatima, a final year B.Tech Computer Science student
            specializing in{" "}
            <span className="text-purple-400 font-semibold">
              Data Science &amp; Artificial Intelligence
            </span>
            .
          </p>
          <p>
            I enjoy building solutions that combine creativity, technology, and
            data to solve real-world problems and create impact.
          </p>
        </div>

        {/* 3 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
          {[
            {
              icon: Code2,
              title: "Problem Solver",
              desc: "I love solving problems and learning new things.",
            },
            {
              icon: Brain,
              title: "Quick Learner",
              desc: "I adapt quickly to new technologies and tools.",
            },
            {
              icon: Users,
              title: "Team Player",
              desc: "I enjoy collaborating and sharing ideas.",
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#0e121b]/60 border border-white/5 hover:border-purple-500/30 transition-all flex flex-col gap-2">
                <div className="w-10 h-10 rounded-lg bg-purple-950/40 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <Icon size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Image */}
      <div className="lg:col-span-5 flex justify-center relative">
        {/* Ambient Circular Glow */}
        <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-purple-600/25 blur-3xl -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        <div className="relative w-72 h-88 sm:w-80 sm:h-96 lg:w-95 lg:h-121">
          <Image
            src="/ansaf-fatima.jpg"
            alt="Ansaf Fatima"
            fill
            priority
            className="object-cover rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
