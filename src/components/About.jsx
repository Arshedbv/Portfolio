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
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center"
      >
        {/* Left Side */}
        <motion.div variants={fadeUp} className="relative">
          <div className="relative bg-[#F0EFEC] rounded-3xl p-8 aspect-square flex items-center justify-center overflow-hidden">
            {/* Decorative Shapes */}
            <div className="absolute inset-0">
              <div className="absolute top-8 left-8 w-20 h-20 bg-[#1A1A1A] rounded-2xl opacity-10 rotate-12" />
              <div className="absolute bottom-12 right-10 w-16 h-16 bg-[#1A1A1A] rounded-full opacity-10" />
              <div className="absolute top-1/3 right-12 w-12 h-24 bg-[#1A1A1A] rounded-xl opacity-5 -rotate-12" />
            </div>

            {/* Code Card */}
            <div className="relative bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
              </div>

              <div className="space-y-2 font-mono text-xs text-[#6B6B6B]">
                <p>
                  <span className="text-purple-500">const</span>{" "}
                  <span className="text-blue-600">developer</span> = {"{"}
                </p>

                <p className="pl-4">
                  <span className="text-[#1A1A1A]">name</span>:{" "}
                  <span className="text-green-600">
                    "Muhammed Arshed"
                  </span>,
                </p>

                <p className="pl-4">
                  <span className="text-[#1A1A1A]">role</span>:{" "}
                  <span className="text-green-600">
                    "Full-Stack Developer"
                  </span>,
                </p>

                <p className="pl-4">
                  <span className="text-[#1A1A1A]">experience</span>:{" "}
                  <span className="text-orange-500">"3+ Years"</span>,
                </p>

                <p className="pl-4">
                  <span className="text-[#1A1A1A]">location</span>:{" "}
                  <span className="text-green-600">"Muscat, Oman"</span>,
                </p>

                <p>{"}"};</p>
              </div>

              {/* Floating Badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-4 bg-[#1A1A1A] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg"
              >
                React ⚛️
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute -bottom-3 -left-3 bg-white text-[#1A1A1A] text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg border border-[#E8E6E1]"
              >
                Firebase 🔥
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 bg-[#F0EFEC] text-[#6B6B6B] text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4"
          >
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
            About Me
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#1A1A1A] leading-tight mb-6"
          >
            Building Modern
            <br />
            <span className="text-[#6B6B6B]">Web Experiences</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-[#6B6B6B] leading-relaxed mb-4"
          >
            I'm a Full-Stack Developer with 3+ years of experience building
            production-ready web applications, administration platforms, and
            REST API integrations. My expertise spans React, Next.js,
            JavaScript, Firebase, Supabase, PostgreSQL, and Node.js, with a
            strong focus on scalable architecture and clean user experiences.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-[#6B6B6B] leading-relaxed mb-8"
          >
            Currently working as a Senior Software Development Engineer at
            Ontrend, I build and maintain business-critical systems including
            e-commerce workflows, reporting dashboards, payment integrations,
            cloud-based backend services, and internal administration
            platforms. I enjoy solving complex technical challenges while
            delivering products that create real business value.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap gap-3 mb-8"
          >
            {[
              "React & Next.js",
              "Firebase",
              "REST APIs",
              "Supabase",
              "PostgreSQL",
              "Problem Solver",
            ].map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium text-[#6B6B6B] bg-[#F0EFEC] px-3 py-1.5 rounded-lg"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          <motion.a
            variants={fadeUp}
            href="#experience"
            className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-[#2D2D2D] transition-colors duration-200"
            whileHover={{
              scale: 1.02,
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            View My Experience

            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}