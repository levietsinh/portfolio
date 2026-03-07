import type { IconType } from "react-icons";
import { FaReact, FaVuejs, FaNodeJs, FaGitAlt, FaDocker, FaFigma, FaLinux } from "react-icons/fa";
import {
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiNuxtdotjs,
  SiNestjs,
  SiMongodb,
  SiPostgresql,
  SiJira,
  SiVercel,
} from "react-icons/si";
import { MdOutlineApi } from "react-icons/md";

type TechItem = {
  label: string;
  icon: IconType;
  colorClasses: string;
};

const TECH_STACK: {
  frontend: TechItem[];
  backend: TechItem[];
  tools: TechItem[];
} = {
  frontend: [
    {
      label: "React",
      icon: FaReact,
      colorClasses:
        "border-cyan-500/40 bg-cyan-500/5 text-cyan-200 hover:bg-cyan-500/15 hover:border-cyan-400",
    },
    {
      label: "Next.js",
      icon: SiNextdotjs,
      colorClasses:
        "border-slate-500/60 bg-slate-900/80 text-slate-100 hover:bg-slate-800 hover:border-slate-300",
    },
    {
      label: "TypeScript",
      icon: SiTypescript,
      colorClasses:
        "border-sky-500/50 bg-sky-500/5 text-sky-100 hover:bg-sky-500/15 hover:border-sky-400",
    },
    {
      label: "Vue.js",
      icon: FaVuejs,
      colorClasses:
        "border-emerald-500/50 bg-emerald-500/5 text-emerald-100 hover:bg-emerald-500/15 hover:border-emerald-400",
    },
    {
      label: "Nuxt.js",
      icon: SiNuxtdotjs,
      colorClasses:
        "border-emerald-500/50 bg-emerald-500/5 text-emerald-100 hover:bg-emerald-500/15 hover:border-emerald-400",
    },
    {
      label: "Tailwind CSS",
      icon: SiTailwindcss,
      colorClasses:
        "border-teal-400/60 bg-teal-500/5 text-teal-100 hover:bg-teal-500/15 hover:border-teal-300",
    },
  ],
  backend: [
    {
      label: "Node.js",
      icon: FaNodeJs,
      colorClasses:
        "border-lime-500/50 bg-lime-500/5 text-lime-100 hover:bg-lime-500/15 hover:border-lime-400",
    },
    {
      label: "NestJS",
      icon: SiNestjs,
      colorClasses:
        "border-rose-500/60 bg-rose-500/5 text-rose-100 hover:bg-rose-500/15 hover:border-rose-400",
    },
    {
      label: "REST API",
      icon: MdOutlineApi,
      colorClasses:
        "border-indigo-500/50 bg-indigo-500/5 text-indigo-100 hover:bg-indigo-500/15 hover:border-indigo-400",
    },
    {
      label: "MongoDB",
      icon: SiMongodb,
      colorClasses:
        "border-green-500/60 bg-green-500/5 text-green-100 hover:bg-green-500/15 hover:border-green-400",
    },
    {
      label: "PostgreSQL",
      icon: SiPostgresql,
      colorClasses:
        "border-blue-500/60 bg-blue-500/5 text-blue-100 hover:bg-blue-500/15 hover:border-blue-400",
    },
  ],
  tools: [
    {
      label: "Git & Git Flow",
      icon: FaGitAlt,
      colorClasses:
        "border-orange-500/60 bg-orange-500/5 text-orange-100 hover:bg-orange-500/15 hover:border-orange-400",
    },
    {
      label: "Docker",
      icon: FaDocker,
      colorClasses:
        "border-sky-500/60 bg-sky-500/5 text-sky-100 hover:bg-sky-500/15 hover:border-sky-400",
    },
    {
      label: "Jira",
      icon: SiJira,
      colorClasses:
        "border-blue-500/60 bg-blue-500/5 text-blue-100 hover:bg-blue-500/15 hover:border-blue-400",
    },
    {
      label: "Figma",
      icon: FaFigma,
      colorClasses:
        "border-pink-500/60 bg-pink-500/5 text-pink-100 hover:bg-pink-500/15 hover:border-pink-400",
    },
    {
      label: "Vercel",
      icon: SiVercel,
      colorClasses:
        "border-slate-500/60 bg-slate-900/80 text-slate-100 hover:bg-slate-800 hover:border-slate-300",
    },
    {
      label: "Linux",
      icon: FaLinux,
      colorClasses:
        "border-amber-500/60 bg-amber-500/5 text-amber-100 hover:bg-amber-500/15 hover:border-amber-400",
    },
  ],
};

const Skills = () => {
  return (
    <div id="skills" className="w-full mt-10 mb-10">
      <div className="border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background rounded-2xl shadow-md p-6 md:p-8">
        <h2 className="text-2xl font-bold text-text-primary mb-2">Tech Stack</h2>
        <p className="text-base md:text-lg text-text-secondary">
          Technologies I use to build modern web applications.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-background dark:bg-background-light/5 px-5 py-4 shadow-sm">
            <h2 className="text-sm md:text-base font-semibold text-text-secondary mb-3">
              Frontend
            </h2>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.frontend.map(({ label, icon: Icon, colorClasses }) => (
                <span
                  key={label}
                  className={`group inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs md:text-sm font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${colorClasses}`}
                >
                  <Icon className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-background dark:bg-background-light/5 px-5 py-4 shadow-sm">
            <h2 className="text-sm md:text-base font-semibold text-text-secondary mb-3">
              Backend
            </h2>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.backend.map(({ label, icon: Icon, colorClasses }) => (
                <span
                  key={label}
                  className={`group inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs md:text-sm font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${colorClasses}`}
                >
                  <Icon className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-background dark:bg-background-light/5 px-5 py-4 shadow-sm">
            <h2 className="text-sm md:text-base font-semibold text-text-secondary mb-3">
              Tools
            </h2>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.tools.map(({ label, icon: Icon, colorClasses }) => (
                <span
                  key={label}
                  className={`group inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs md:text-sm font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${colorClasses}`}
                >
                  <Icon className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;