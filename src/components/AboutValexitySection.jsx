import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { Users, Layers, Handshake, ArrowRight } from "lucide-react";

/**
 * Smooth animated count-up number when scrolled into view
 */
function AnimatedCounter({ target, suffix = "+", duration = 1400 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let startTime = null;
    let frameId = null;

    const tick = (now) => {
      if (!startTime) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/**
 * AboutValexitySection
 * Modern 2-column showcase with animated slanted architectural building card,
 * sweeping light sheen, Valexity branding, and count-up stats bar.
 */
export default function AboutValexitySection({
  ctaTo = "/about",
  ctaLabel = "Know More",
  badgeText = "ABOUT VALEXITY",
  eyebrowNote = null,
}) {
  const stats = [
    {
      icon: Users,
      target: 10,
      suffix: "+",
      label: "Years of Experience",
    },
    {
      icon: Layers,
      target: 200,
      suffix: "+",
      label: "Successful Projects",
    },
    {
      icon: Handshake,
      target: 100,
      suffix: "+",
      label: "Happy Clients",
    },
  ];

  return (
    <section
      id="about"
      className="py-16 sm:py-24 px-6 md:px-12 lg:px-20 bg-white relative overflow-hidden"
    >
      {/* Subtle breathing ambient background glow */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#af52de]/8 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center relative z-10">
        {/* ========================================================= */}
        {/* LEFT COLUMN: Staggered Copy & CTA                         */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-5 space-y-6 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] text-[11px] font-extrabold uppercase tracking-widest shadow-2xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#af52de] animate-pulse" />
            <span>{badgeText}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold font-montserrat text-slate-900 leading-[1.15] tracking-tight"
          >
            Your Technology Partner{" "}
            <span className="block text-[#2a0942]">for Long-Term Growth</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-600 text-sm sm:text-base font-montserrat leading-relaxed max-w-lg mx-auto lg:mx-0"
          >
            We deliver reliable, innovative, and scalable technology solutions
            that help businesses transform, connect, and grow in a digital-first
            world.
          </motion.p>

          {eyebrowNote && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="text-sm sm:text-[15px] font-semibold text-[#7e22ce] bg-[#faf3fd]/70 border-l-4 border-[#af52de] pl-4 py-2 rounded-r-xl max-w-lg mx-auto lg:mx-0 text-left"
            >
              {eyebrowNote}
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="pt-2 flex justify-center lg:justify-start"
          >
            <Link
              to={ctaTo}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#8b2fd6] via-[#af52de] to-[#7e22ce] hover:from-[#7e22ce] hover:to-[#6b21a8] text-white font-bold text-sm shadow-lg shadow-[#af52de]/30 hover:shadow-xl hover:shadow-[#af52de]/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>

        {/* ========================================================= */}
        {/* RIGHT COLUMN: Slanted Building Frame + Floating Stats Bar */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, x: 36, scale: 0.96 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="lg:col-span-7 relative pb-10 sm:pb-12 lg:pl-6 group"
        >
          {/* Slanted Parallelogram Rounded Container */}
          <div className="relative mx-auto max-w-xl lg:max-w-none lg:ml-8">
            <div className="relative h-[260px] sm:h-[320px] md:h-[340px] rounded-[28px] overflow-hidden shadow-2xl border border-[#edd5f8] transform -skew-x-6 bg-[#170425]">
              {/* Un-skewed high-res corporate glass tower image with gentle hover zoom */}
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85"
                alt="Valexity Corporate Technology Hub"
                className="absolute inset-0 w-full h-full object-cover object-center transform skew-x-6 scale-112 group-hover:scale-118 transition-transform duration-700 ease-out"
              />

              {/* Subtle Valexity Violet/Blue Gradient Atmosphere */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#af52de]/35 via-transparent to-[#2a0942]/45 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#170425]/55 pointer-events-none" />

              {/* Sweeping Holographic Glass Sheen */}
              <motion.div
                animate={{ x: ["-130%", "240%"] }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  repeatDelay: 3.5,
                  ease: "easeInOut",
                }}
                className="absolute inset-y-0 w-28 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none"
              />

              {/* Valexity Brand Logo Watermark with subtle float */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-6 right-8 sm:top-8 sm:right-12 z-10 transform skew-x-6 drop-shadow-lg"
              >
                <img
                  src="https://www.valexity.com/assets/valexitylogowhite.png"
                  alt="Valexity"
                  className="h-6 sm:h-8 w-auto object-contain opacity-95"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "https://www.valexity.com/assets/valexitylogo.png";
                    e.currentTarget.className =
                      "h-6 sm:h-8 w-auto object-contain brightness-0 invert opacity-95";
                  }}
                />
              </motion.div>
            </div>

            {/* Overlapping White Stats Card with Glide-Up Entrance */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="relative z-20 -mt-14 sm:-mt-16 mx-2 sm:-ml-6 sm:mr-6 bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_20px_50px_-10px_rgba(42,9,66,0.16)] border border-[#edd5f8] p-4 sm:p-6 transition-shadow duration-300 hover:shadow-[0_25px_55px_-10px_rgba(175,82,222,0.25)]"
            >
              <div className="grid grid-cols-3 divide-x divide-purple-100/90 text-center sm:text-left">
                {stats.map((item, idx) => {
                  const StatIcon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.4, delay: 0.25 + idx * 0.1 }}
                      className="px-2 sm:px-5 first:pl-1 sm:first:pl-2 last:pr-1 flex flex-col items-center sm:items-start justify-center group/stat"
                    >
                      <div className="w-8 h-8 rounded-xl bg-[#faf3fd] border border-[#edd5f8] text-[#af52de] flex items-center justify-center mb-2 transition-all duration-300 group-hover/stat:bg-[#af52de] group-hover/stat:text-white group-hover/stat:scale-110">
                        <StatIcon className="w-4 h-4 stroke-[2]" />
                      </div>
                      <span className="text-xl sm:text-2xl md:text-[26px] font-black font-montserrat text-slate-900 leading-none">
                        <AnimatedCounter target={item.target} suffix={item.suffix} />
                      </span>
                      <span className="text-[10.5px] sm:text-xs font-medium text-slate-500 mt-1.5 leading-snug">
                        {item.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
