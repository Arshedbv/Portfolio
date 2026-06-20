import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const faqs = [
  {
    question: "What technologies do you specialize in?",
    answer:
      "I primarily work with React, Next.js, Node.js, and TypeScript for full-stack development. I also have strong experience with PostgreSQL, MongoDB, Redis, and cloud platforms like AWS and Vercel.",
  },
  {
    question: "Are you available for freelance projects?",
    answer:
      "Yes! I'm always open to interesting freelance opportunities. Whether it's a short-term project or a long-term collaboration, feel free to reach out and let's discuss how I can help bring your ideas to life.",
  },
  {
    question: "What's your development process like?",
    answer:
      "I follow an agile approach — starting with understanding requirements, creating wireframes, building iteratively with regular check-ins, and ending with thorough testing. Communication and transparency are at the core of how I work.",
  },
  {
    question: "How do you handle project timelines?",
    answer:
      "I set realistic milestones and communicate proactively. I use tools like Linear and Notion for project tracking, and I always build in buffer time for unexpected challenges. On-time delivery is something I take seriously.",
  },
  {
    question: "Do you offer ongoing maintenance and support?",
    answer:
      "Absolutely. I believe launching is just the beginning. I offer post-launch support, bug fixes, performance optimization, and feature additions. I'm invested in the long-term success of every project I work on.",
  },
];

function AccordionItem({ faq, index, isOpen, onToggle }) {
  return (
    <motion.div
      variants={fadeUp}
      className="border-b border-[#E8E6E1] last:border-b-0"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-sm sm:text-base font-semibold text-[#1A1A1A] pr-4 group-hover:text-[#6B6B6B] transition-colors duration-200">
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="flex-shrink-0 w-7 h-7 rounded-full bg-[#F0EFEC] flex items-center justify-center text-[#1A1A1A]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-sm text-[#6B6B6B] leading-relaxed pb-5 pr-12">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 px-6">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-6xl mx-auto grid md:grid-cols-5 gap-12 lg:gap-16"
      >
        {/* Left callout */}
        <motion.div variants={fadeUp} className="md:col-span-2">
          <span className="inline-flex items-center gap-2 bg-[#F0EFEC] text-[#6B6B6B] text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A1A] leading-tight mb-4">
            Let's Clear
            <br />
            Things Up
          </h2>
          <p className="text-[#6B6B6B] leading-relaxed mb-6">
            Got a question? Here are some of the most common things people ask me. 
            If you don't find your answer, feel free to reach out directly.
          </p>
          <div className="bg-[#F9F8F6] rounded-2xl p-6 border border-[#E8E6E1]">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">💬</span>
              <span className="text-sm font-bold text-[#1A1A1A]">Still have questions?</span>
            </div>
            <p className="text-xs text-[#6B6B6B] leading-relaxed mb-4">
              Can't find the answer you're looking for? Don't hesitate to get in touch.
            </p>
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white font-semibold text-xs px-4 py-2.5 rounded-xl hover:bg-[#2D2D2D] transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Get in touch
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </motion.a>
          </div>
        </motion.div>

        {/* Right accordion */}
        <motion.div variants={stagger} className="md:col-span-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
