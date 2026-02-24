import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaVuejs, FaNodeJs } from "react-icons/fa";
import { SiTypescript, SiTailwindcss } from "react-icons/si";

const SKILLS = [
  {
    name: "HTML",
    icon: FaHtml5,
    colorClass: "text-[#E34F26]", // HTML5 orange
  },
  {
    name: "CSS",
    icon: FaCss3Alt,
    colorClass: "text-[#1572B6]", // CSS3 blue
  },
  {
    name: "JavaScript",
    icon: FaJs,
    colorClass: "text-[#F7DF1E]", // JS yellow
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    colorClass: "text-[#3178C6]", // TS blue
  },
  {
    name: "React",
    icon: FaReact,
    colorClass: "text-[#61DAFB]", // React cyan
  },
  {
    name: "Vue",
    icon: FaVuejs,
    colorClass: "text-[#42B883]", // Vue green
  },
  {
    name: "Tailwind",
    icon: SiTailwindcss,
    colorClass: "text-[#38BDF8]", // Tailwind cyan
  },
  {
    name: "Node.js",
    icon: FaNodeJs,
    colorClass: "text-[#3C873A]", // Node green
  },
];

const Skills = () => {
  return (
    <div id="skills" className="w-full mt-10">
      <div className="border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background rounded-2xl shadow-md p-6 md:p-8">
        <h1 className="text-2xl font-bold text-text-primary mb-4">Skills</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {SKILLS.map(({ name, icon: Icon, colorClass }) => (
            <div
              key={name}
              className="border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm md:text-base text-text-secondary bg-background dark:bg-background-light/5 hover:border-text-primary hover:bg-text-primary/5 transition-colors flex items-center justify-center gap-2"
            >
              <Icon className={`${colorClass} text-xl md:text-2xl`} />
              <span className="font-medium">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;