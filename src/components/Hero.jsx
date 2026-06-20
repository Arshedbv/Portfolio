import { motion } from "framer-motion";

const AVATAR_URL =
  "/images/arsheyy.png";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.4 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative max-w-3xl mx-auto text-center"
      >
        {/* Avatar */}
        <motion.div variants={fadeUp} className="flex justify-center mb-6">
          <div className="relative">
            <img
              src={AVATAR_URL}
              alt="Arshed"
              className="w-28 h-28 rounded-full object-cover border-2 border-white shadow-lg"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-400 border-2 border-white rounded-full" />
          </div>
        </motion.div>

        {/* Greeting tag */}
        <motion.div variants={fadeUp} className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 bg-[#F0EFEC] text-[#6B6B6B] text-sm font-medium px-4 py-2 rounded-full">
            <span className="text-base">👋</span>
            Hey there, I'm Arshed - a Full-Stack Developer
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-extrabold text-[#1A1A1A] leading-[1.1] tracking-tight mb-6"
        >
          I Build Full-Stack Stuff
          <br />
          That Actually{" "}
          <span className="relative inline-block">
            Works
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 200 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                d="M2 8C30 2 70 2 100 6C130 10 170 4 198 7"
                stroke="#1A1A1A"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
              />
            </svg>
          </span>
          !
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeUp}
          className="text-base sm:text-lg text-[#6B6B6B] max-w-lg mx-auto mb-10 leading-relaxed"
        >
          I craft clean, scalable web applications with modern stacks.
          Passionate about turning complex ideas into elegant, user-friendly products.
        </motion.p>

        {/* CTA */}
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            href="#about"
            className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white font-semibold px-7 py-3.5 rounded-xl text-sm hover:bg-[#2D2D2D] transition-colors duration-200"
            whileHover={{ scale: 1.02, boxShadow: "0 8px 30px rgba(0,0,0,0.15)" }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            Contact me
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </motion.a>
          <motion.a
            href="#portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors duration-200 px-5 py-3.5"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            View my work
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={fadeUp}
          className="mt-16 flex items-center justify-center gap-8 sm:gap-12"
        >
          {[
            { value: "4+", label: "Years Experience" },
            { value: "30+", label: "Projects Shipped" },
            { value: "15+", label: "Happy Clients" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-[#1A1A1A]">{stat.value}</p>
              <p className="text-xs sm:text-sm text-[#6B6B6B] mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
