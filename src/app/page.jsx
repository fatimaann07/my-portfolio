import Image from "next/image";
import {
  MoveRight,
  User,
  ArrowRight,
  GraduationCap,
  TargetIcon,
  Rocket,
  Code2Icon,
  Brain,
  Globe,
  Settings2,
  LocationEdit,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaUser } from "react-icons/fa";
import Link from "next/link";
import { MdOutlineEmail } from "react-icons/md";

export default function Home() {
  return (
    <div className="px-3 sm:px-5">
      {/* Hero Section */}
      <div className="relative flex justify-between items-start w-full overflow-hidden">
        {/* LEFT */}
        <div className="lg:ml-5 mt-7">
          {/* Badge */}
          <p className="text-xs w-50 ml-1 lg:w-75 lg:text-sm lg:text-nowrap border border-gray-500 rounded-xl lg:py-1 px-2 text-purple-600 flex items-center justify-center text-center">
            CSE Student | Data Science & AI Enthusiast
          </p>

          {/* Heading */}
          <div className="mt-5 ml-2 lg:ml-7">
            <p className="text-[20px] lg:text-[45px] font-normal lg:font-extrabold">
              Hi, I'm
            </p>

            <p className="text-[20px]  lg:text-[50px] font-extrabold bg-linear-to-b from-purple-200 to-purple-600 bg-clip-text text-transparent">
              Ansaf Fatima
            </p>

            <div className="lg:flex gap-2 font-semibold  text-xs lg:text-sm">
              <p>Building</p>
              <p className="text-purple-500 font-semibold">
                intelligent solutions
              </p>
              <p>with code,</p>
            </div>

            <p className="font-semibold text-xs lg:text-sm">
              data and creativity.
            </p>
          </div>

          <p className="mt-5 text-xs lg:text-sm lg:mt-8  ml-3 lg:ml-7">
            I'm a final-year B.Tech <br className="lg:hidden" /> Computer
            Science student <br className="lg:hidden" />
            specializing
            <br className="hidden lg:block" />
            in Data Science and <br className="lg:hidden" />
            Artificial Intelligence, with a strong <br className="lg:hidden" />
            interest
            <br className="hidden lg:block" />
            in building practical and <br className="lg:hidden" />
            intelligent software solutions.
          </p>
          <span className="flex gap-3 lg:gap-4 mt-6 ml-2 mb-6 lg:ml-7">
            <Link
              className="text-nowrap lg:border rounded-lg bg-purple-700 border-purple-700 p-2 text-xs flex items-center hover:bg-purple-400"
              href="/projects"
            >
              <User size={16} />
              View my Work
            </Link>

            <Link
              className="h-9 w-20 lg:w-25 border rounded-lg p-2 text-xs flex lg:items-center gap-1 text-nowrap lg:ml-7 hover:font-semibold"
              href="/contact"
            >
              Contact me
              <MoveRight size={16} />
            </Link>
          </span>
          <div className="hidden lg:block">
            <div className="flex items-center gap-5 mt-8 ml-7">
              <p>Connect with me</p>
              {/* Github */}
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:scale-110 transition-all"
              >
                <FaGithub />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:scale-110 transition-all"
              >
                <FaLinkedin />
              </a>

              {/* Email */}
              <a
                href="https://Email.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:scale-110 transition-all"
              >
                <MdOutlineEmail />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT - IMAGE */}
        <div className="relative me-5 lg:shrink-0 lg:me-30 mt-7 lg:mt-5">
          {/* Glow Behind Image */}
          <div
            className="
              absolute
              top-10
              left-1/2
              -translate-x-1/2
              w-88
              h-113
             lg: bg-purple-700/40
              rounded-full
              blur-[100px]
            "
          ></div>
          {/* Mobile Image */}
          <Image
            src="/ansaf.png"
            alt="Ansaf"
            width={300}
            height={300}
            className="relative z-10 w-40 h-50 mt-12 rounded-full object-cover sm:w-40 sm:h-56 sm:mt-8 lg:hidden"
          />
          {/* Image */}
          <Image
            src="/ansaf-fatima.jpg"
            alt="Ansaf"
            width={400}
            height={400}
            className="relative z-10 object-contain hidden lg:block"
          />
        </div>
      </div>

      {/* About Card */}
      <div className="lg:h-50 lg:w-355 border border-gray-500 rounded-xl shadow-lg shadow-gray-800 lg:ml-7 px-4 py-4">
        <span className="flex text-2xl font-semibold items-center justify-between">
          <span className="flex items-center gap-2">
            <FaUser />
            <p>About Me</p>
          </span>

          <Link
            className="text-xs text-purple-700 flex items-center lg:hidden"
            href="/skills"
          >
            View More <ArrowRight size={16} />
          </Link>
        </span>
        <span className="flex items-center justify-between">
          <div className="flex-col">
            <p className="mt-3 text-sm ">
              I'm a Final year BTech CSE <br className="lg:hidden sm:hidden" />
              student with a specialization <br /> in Data Science and
              Artificial <br className="lg:hidden sm:hidden" /> intelligence. I'm
              passionate
              <br />
              about Machine learning and <br className="lg:hidden sm:hidden" /> AI and
              building impactful <br className="lg:hidden sm:hidden" /> software
              <br className="hidden lg:block" /> solutions
            </p>
            <Link
              className="mt-3 text-nowrap text-xs flex items-center justify-center h-8 w-40 border rounded border-gray-300 p-2"
              href="/about"
            >
              Know more about me
              <ArrowRight size={16} />
            </Link>
          </div>
          <span className="hidden lg:block">
            <figure>
              <GraduationCap size={30} className="text-purple-700 text-sm" />
            </figure>
            <p className="mt-2 font-semibold">Education</p>
            <p className="text-gray-400 text-xs mt-2">
              BTech CSE (DSAI)
              <br />
              2023-2027
            </p>
            <p className="text-purple-700 text-xs">
              Integral University Lucknow
            </p>
          </span>
          <span className="hidden lg:block">
            <figure>
              <TargetIcon size={30} className="text-purple-700" />
            </figure>
            <p className="mt-2 font-semibold">Focus Area</p>
            <p className="text-gray-400 text-xs mt-2">
              Data Science
              <br />
              Artificial intelligence
              <br />
              Machine Learning
              <br />
              Web Development
            </p>
          </span>
          <span className="hidden lg:block">
            <figure>
              <Rocket size={30} className="text-purple-700" />
            </figure>
            <p className="mt-2 font-semibold">Goal</p>
            <p className="text-gray-400 text-xs mt-2 ">
              To become a Data scientist <br />
              and contribute to impactful <br />
              AI solutions that make a <br />
              difference.
              <br />
            </p>
          </span>

          {/* FOR MOBILE */}
          <span className="flex-col mr-5 lg:hidden">
            <span>
              <div className="flex items-center justify-center gap-2">
                <figure>
                  <GraduationCap
                    size={20}
                    className="text-purple-700 text-sm"
                  />
                </figure>
                <p className="text-xs mt-2 text-nowrap">
                  BTech CSE (DSAI)
                  <br />
                  2023-2027
                </p>
              </div>
            </span>

            <span>
              <div className="flex items-center gap-2">
                <figure>
                  <LocationEdit size={20} className="text-purple-700" />
                </figure>
                <p className="mt-2 ">India</p>
              </div>
            </span>

            <span>
              <div className="flex items-center gap-2">
                <figure>
                  <Rocket size={20} className="text-purple-700" />
                </figure>
                <p className="mt-2">Goal</p>
              </div>
              <p className="text-gray-400 text-xs ml-7 ">
                Data Science & <br />
                AI engineer
              </p>
            </span>
          </span>
        </span>
      </div>

      {/* ----------------- ATTRACTIVE & RESPONSIVE SKILLS SECTION ----------------- */}
      <div className="mt-10 lg:ml-7 mb-8">
        <div className="flex justify-between items-center mb-5 px-1">
          <p className="font-bold text-xl lg:text-2xl flex items-center gap-2 text-white">
            <Code2Icon size={26} className="text-purple-500" />
            My Skills
          </p>
          <Link
            className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 font-medium transition-colors"
            href="/skills"
          >
            Explore All Skills <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Programming */}
          <div className="p-5 rounded-2xl bg-[#0c1018] border border-white/5 hover:border-purple-500/40 transition-all shadow-lg shadow-black/40 group">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-purple-950/40 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Code2Icon size={18} />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                Programming
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Java", "Python", "JavaScript", "C++"].map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#121724] text-slate-300 border border-white/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Web Development */}
          <div className="p-5 rounded-2xl bg-[#0c1018] border border-white/5 hover:border-cyan-500/40 transition-all shadow-lg shadow-black/40 group">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Globe size={18} />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                Web Development
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["React.js", "Next.js", "Tailwind CSS", "HTML/CSS"].map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#121724] text-slate-300 border border-white/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Data Science & AI */}
          <div className="p-5 rounded-2xl bg-[#0c1018] border border-white/5 hover:border-pink-500/40 transition-all shadow-lg shadow-black/40 group">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-pink-950/40 border border-pink-500/30 flex items-center justify-center text-pink-400">
                <Brain size={18} />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-pink-300 transition-colors">
                Data Science &amp; AI
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Machine Learning", "NumPy", "Pandas", "Scikit-Learn"].map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#121724] text-slate-300 border border-white/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Tools & Platforms */}
          <div className="p-5 rounded-2xl bg-[#0c1018] border border-white/5 hover:border-amber-500/40 transition-all shadow-lg shadow-black/40 group">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-amber-950/40 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Settings2 size={18} />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                Tools &amp; Platforms
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Git & GitHub", "VS Code", "Jupyter", "Google Colab"].map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#121724] text-slate-300 border border-white/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Social Links */}
      <div className="lg:hidden">
        <div className="flex items-center justify-center gap-6 mt-8 mb-10">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl sm:text-3xl hover:scale-110 transition-all text-slate-400 hover:text-white"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl sm:text-3xl hover:scale-110 transition-all text-slate-400 hover:text-white"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://Email.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl sm:text-3xl hover:scale-110 transition-all text-slate-400 hover:text-white"
          >
            <MdOutlineEmail />
          </a>
        </div>
      </div>
    </div>
  );
}