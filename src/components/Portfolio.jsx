import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const projects = [
  {
    title: "Power Solutions One",
    description:
      "Corporate website developed for a power solutions company featuring service showcases, responsive layouts, and lead generation workflows.",
    image: "/images/power.png",
    features: [
      "Responsive business website",
      "Service showcase",
      "SEO optimized structure",
    ],
    tags: ["React", "Vite", "Tailwind"],
    liveUrl: "https://powersolutions-one.vercel.app",
  },
  {
    title: "Agentica Academy",
    description:
      "Educational platform designed to present courses, admissions, academy services, and student engagement workflows.",
    image: "/images/agentica.png",
    features: [
      "Course listings",
      "Admission workflows",
      "Responsive UI",
    ],
    tags: ["React", "Firebase", "JavaScript"],
    liveUrl: "https://agentica-academy.vercel.app",
  },
  {
    title: "Therefore IM",
    description:
      "Professional business platform focused on digital solutions with modern design and scalable frontend architecture.",
    image: "/images/therefore.png",
    features: [
      "Modern landing pages",
      "Interactive UI",
      "Mobile-first design",
    ],
    tags: ["React", "Tailwind", "Vercel"],
    liveUrl: "https://therefore-im.vercel.app",
  },
  {
    title: "EFCUP Kerala",
    description:
      "Football tournament website featuring competition information, fixtures, teams, and event updates.",
    image: "/images/efcup.png",
    features: [
      "Tournament management",
      "Team showcase",
      "Fixtures & updates",
    ],
    tags: ["React", "Firebase", "Sports"],
    liveUrl: "https://efcup-kerala.vercel.app",
    color: "from-orange-500/10 to-red-500/10",
  },
  {
    title: "INHO Sports",
    description:
      "Sports-focused platform built to showcase programs, activities, and sports services with engaging user experiences.",
    image: "/images/inho.png",
    features: [
      "Sports programs",
      "Responsive design",
      "Performance optimized",
    ],
    tags: ["React", "Tailwind", "Vite"],
    liveUrl: "https://inho-sports.vercel.app",
  },
  {
    title: "Malappuram Sports",
    description:
      "Regional sports organization website featuring news, events, activities, and community engagement.",
    image: "/images/malappuram.png",
    features: [
      "Sports news",
      "Event management",
      "Community platform",
    ],
    tags: ["React", "JavaScript", "Firebase"],
    liveUrl: "https://malappuram-sports.vercel.app",
  },
  {
    title: "YOX Men's",
    description:
      "Fashion and lifestyle website delivering a premium brand experience with modern UI and responsive layouts.",
    image: "/images/yox.png",
    features: [
      "Brand showcase",
      "Premium UI",
      "Mobile optimized",
    ],
    tags: ["React", "Tailwind", "E-Commerce"],
    liveUrl: "https://yox-mens.vercel.app",
    color: "from-zinc-500/10 to-slate-500/10",
  },
  {
    title: "Zahwi Interiors",
    description:
      "Interior design portfolio website showcasing projects, services, and brand identity through elegant visuals.",
    image: "./images/zahwi.png",
    features: [
      "Project galleries",
      "Service showcase",
      "Elegant UI/UX",
    ],
    tags: ["React", "Vite", "Tailwind"],
    liveUrl: "https://zahwi-interiors.vercel.app",
    // color: "from-pink-500/10 to-rose-500/10",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto"
      >
        <motion.div variants={fadeUp} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-[#F0EFEC] text-[#6B6B6B] text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
            Portfolio
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#1A1A1A] leading-tight">
            Featured Projects
          </h2>

          <p className="text-[#6B6B6B] mt-4 max-w-2xl mx-auto">
            A collection of business platforms, educational websites, sports
            portals, and digital experiences built for clients and
            organizations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={fadeUp}
              whileHover={{
                y: -6,
                transition: {
                  type: "spring",
                  stiffness: 300,
                  damping: 25,
                },
              }}
              className="group bg-white rounded-2xl border border-[#E8E6E1] overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-52 overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.color} z-10`}
                />

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute top-3 right-3 z-20 flex flex-wrap gap-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-semibold bg-black/70 text-white px-2 py-1 rounded-md backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-[#6B6B6B] leading-relaxed mb-4">
                  {project.description}
                </p>

                <ul className="space-y-2 mb-5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-xs text-[#6B6B6B]"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-green-500 flex-shrink-0"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A1A1A] hover:text-[#6B6B6B] transition-colors"
                  whileHover={{ x: 4 }}
                >
                  Visit Website

                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

