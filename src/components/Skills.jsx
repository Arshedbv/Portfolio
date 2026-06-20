import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const skillCategories = [
  {
    category: "Languages",
    icon: "https://img.icons8.com/fluency/32/code.png",
    skills: ["JavaScript", "TypeScript", "Python", "SQL", "HTML/CSS"],
  },
  {
    category: "Frontend",
    icon: "https://img.icons8.com/fluency/32/google-planet.png",
    skills: ["React", "Next.js", "Vue.js", "Tailwind CSS", "Framer Motion", "Redux"],
  },
  {
    category: "Backend",
    icon: "https://img.icons8.com/fluency/32/backend-development.png",
    skills: ["Node.js", "Express", "NestJS", "GraphQL", "REST APIs", "WebSockets"],
  },
  {
    category: "Database",
    icon: "https://img.icons8.com/fluency/32/stack.png",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Supabase", "Firebase"],
  },
  {
    category: "DevOps",
    icon: "https://img.icons8.com/fluency/32/cursor-ai.png",
    skills: ["Docker", "AWS", "Vercel", "GitHub Actions", "Nginx", "Linux"],
  },
  {
    category: "Tools",
    icon: "https://img.icons8.com/fluency/32/command-line.png",
    skills: ["Git", "VS Code", "Figma", "Postman", "Jest", "Vitest"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#F9F8F6]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-6xl mx-auto"
      >
        <motion.div variants={fadeUp} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-white text-[#6B6B6B] text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
            Tech Stack
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#1A1A1A] leading-tight">
            My Skills & Stack
          </h2>
          <p className="text-[#6B6B6B] mt-4 max-w-lg mx-auto">
            Technologies I use daily to build robust, scalable applications.
          </p>
        </motion.div>

        <div className="grid gap-4">
          {skillCategories.map((cat, index) => (
            <motion.div
              key={cat.category}
              variants={fadeUp}
              className="bg-white rounded-2xl border border-[#E8E6E1] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              {/* Category label */}
              <div className="flex items-center gap-3 sm:min-w-[180px]">
                <span className="text-xl"><img src={cat.icon} alt={cat}></img></span>
                <span className="text-sm font-bold text-[#1A1A1A] uppercase tracking-wide">
                  {cat.category}
                </span>
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-px h-8 bg-[#E8E6E1]" />

              {/* Chips */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{
                      y: -2,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="inline-flex items-center text-xs sm:text-sm font-medium text-[#3D3D3D] bg-[#F0EFEC] px-3.5 py-2 rounded-xl cursor-default hover:bg-[#E8E6E1] transition-colors duration-200"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
