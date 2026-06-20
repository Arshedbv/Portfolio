import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const quoteColors = ["text-blue-400", "text-purple-400", "text-orange-400", "text-green-400"];

const testimonials = [
  {
    quote:
      "Alex delivered an exceptional product that exceeded all expectations. His attention to detail and ability to translate complex requirements into elegant solutions is truly remarkable.",
    name: "Sarah Chen",
    title: "CTO at TechVentures",
    avatar: "https://images.pexels.com/photos/5308640/pexels-photo-5308640.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    quote:
      "Working with Alex was an absolute pleasure. He understood our vision immediately and built a platform that our users love. The code quality was impeccable.",
    name: "Marcus Johnson",
    title: "Founder at LaunchPad",
    avatar: "https://images.pexels.com/photos/8495279/pexels-photo-8495279.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    quote:
      "One of the most talented developers I've worked with. Alex has a rare combination of technical expertise and design sensibility that makes every project shine.",
    name: "David Park",
    title: "Product Manager at Scale",
    avatar: "https://images.pexels.com/photos/13392786/pexels-photo-13392786.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    quote:
      "Alex transformed our outdated platform into a modern, high-performing application. Our user engagement increased by 60% after the redesign. Highly recommended!",
    name: "James Miller",
    title: "VP Engineering at DataFlow",
    avatar: "https://images.pexels.com/photos/14950779/pexels-photo-14950779.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-[#F9F8F6]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-6xl mx-auto"
      >
        <motion.div variants={fadeUp} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-white text-[#6B6B6B] text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 bg-pink-400 rounded-full" />
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#1A1A1A] leading-tight">
            What They Said Bout Me
          </h2>
          <p className="text-[#6B6B6B] mt-4 max-w-lg mx-auto">
            Kind words from people I've had the pleasure of working with.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              variants={fadeUp}
              whileHover={{
                y: -4,
                boxShadow: "0 12px 40px rgba(0,0,0,0.06)",
                transition: { type: "spring", stiffness: 300, damping: 25 },
              }}
              className="bg-white rounded-2xl border border-[#E8E6E1] p-6 sm:p-7 transition-shadow duration-300"
            >
              {/* Quote mark */}
              <span className={`text-4xl font-serif leading-none ${quoteColors[index]} select-none`}>
                "
              </span>

              <p className="text-sm sm:text-[0.9375rem] text-[#3D3D3D] leading-relaxed mt-2 mb-6">
                {testimonial.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#F0EFEC]">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-[#1A1A1A]">{testimonial.name}</p>
                  <p className="text-xs text-[#6B6B6B]">{testimonial.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
