import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const experiences = [
  {
    role: "Senior Software Development Engineer",
    company: "Ontrend",
    date: "May 2024 — Present",
    type: "Full-time",
    location: "Muscat, Oman",
    description:
      "Promoted from Software Development Engineer II to Senior Software Development Engineer within six months after taking ownership of core web and operational systems.",
    achievements: [
      "Built the company website and internal administration platform from scratch using React, Vite, JavaScript, Firebase, and REST APIs",
      "Developed production modules for catalog management, orders, vendors, promotions, withdrawals, reporting, user permissions, and responsive mobile workflows",
      "Built and maintained backend services, Firebase Cloud Functions, and third-party payment integrations with server-side status verification and structured error handling",
      "Handled production support, application optimization, API troubleshooting, and Git-based deployment workflows while coordinating with design and backend stakeholders",
    ],
    tags: ["React", "Vite", "JavaScript", "Firebase", "REST APIs"],
  },
  {
    role: "Full-Stack Web Developer",
    company: "SavvyPool (Start-up)",
    date: "Sep 2022 — Apr 2024",
    type: "Full-time",
    location: "Bengaluru, India",
    description:
      "Developed and maintained a responsive course-discovery platform with modern frontend and backend integrations.",
    achievements: [
      "Developed and maintained a responsive course-discovery platform using React, Next.js, JavaScript, REST APIs, MUI/NextUI, Bootstrap, and Tailwind CSS",
      "Implemented search suggestions, location/duration/mode filters, pagination, result counts, and dynamic course and institute pages",
      "Integrated course and institution APIs, grouped search results, and created loading and error states for reliable data-driven interfaces",
      "Contributed to UI/UX planning, frontend-backend integration, feature delivery, responsive design, and maintenance of the production application",
    ],
    tags: [
      "React",
      "Next.js",
      "JavaScript",
      "REST APIs",
      "MUI",
      "NextUI",
      "Bootstrap",
      "Tailwind CSS",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-4xl mx-auto"
      >
        <motion.div variants={fadeUp} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-[#F0EFEC] text-[#6B6B6B] text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#1A1A1A] leading-tight">
            Where I've Worked
          </h2>
          <p className="text-[#6B6B6B] mt-4 max-w-lg mx-auto">
            My professional journey building impactful software.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-[#E8E6E1] hidden sm:block" />

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                className="relative flex gap-6"
              >
                {/* Timeline dot */}
                <div className="hidden sm:flex flex-col items-center">
                  <div className="w-[10px] h-[10px] rounded-full bg-[#1A1A1A] border-[3px] border-white shadow-sm ring-1 ring-[#E8E6E1] z-10 mt-7 flex-shrink-0" />
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{
                    y: -2,
                    boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
                    transition: { type: "spring", stiffness: 300, damping: 25 },
                  }}
                  className="flex-1 bg-white rounded-2xl border border-[#E8E6E1] p-6 transition-shadow duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#1A1A1A]">{exp.role}</h3>
                      <p className="text-sm text-[#6B6B6B]">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs text-[#6B6B6B] bg-[#F0EFEC] px-2.5 py-1 rounded-md font-medium">
                        {exp.date}
                      </span>
                      <span className="text-[10px] font-semibold text-[#6B6B6B] bg-[#F0EFEC] px-2 py-1 rounded-md uppercase tracking-wider">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#6B6B6B] leading-relaxed mb-4">{exp.description}</p>

                  <ul className="space-y-2 mb-4">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#3D3D3D]">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-green-500 flex-shrink-0 mt-0.5"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {achievement}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold text-[#6B6B6B] bg-[#F0EFEC] px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
