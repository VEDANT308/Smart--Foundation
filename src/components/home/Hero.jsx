import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, Brain, GraduationCap, HeartHandshake, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import heroImg from "../../assets/images/hero/hero-students.png";

/* ── Gold Dot Grid SVG ── */
const DotGrid = ({ className, opacity = 0.5 }) => (
  <svg
    width="130"
    height="130"
    viewBox="0 0 130 130"
    className={className}
    style={{ opacity }}
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <pattern
        id="goldDotPattern"
        x="0"
        y="0"
        width="26"
        height="26"
        patternUnits="userSpaceOnUse"
      >
        <circle cx="3.5" cy="3.5" r="3.5" fill="#D49A11" />
      </pattern>
    </defs>
    <rect x="0" y="0" width="100%" height="100%" fill="url(#goldDotPattern)" />
  </svg>
);

/* ── Particle Canvas ── */
function useParticleCanvas(canvasRef, containerRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = 60;
    const pts = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.3,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(245,197,66,${0.18 * (1 - dist / 90)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      pts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,197,66,${p.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [canvasRef, containerRef]);
}

/* ── Shimmer sweep across bottom edge ── */
const ShimmerLine = () => (
  <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden pointer-events-none">
    <motion.div
      animate={{ x: ["-100%", "100%"] }}
      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F5C542]/60 to-transparent"
    />
  </div>
);

/* ── Scroll indicator ── */
const ScrollIndicator = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 2, duration: 0.8 }}
    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
  >
    <span className="text-white/40 text-[10px] tracking-[0.15em] uppercase font-medium">Scroll</span>
    <motion.div
      animate={{ scaleY: [1, 0.5, 1], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      className="w-[1px] h-8 bg-gradient-to-b from-white/50 to-transparent origin-top"
    />
  </motion.div>
);

/* ── Floating enrollment badge ── */
const EnrollmentBadge = () => (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 1.4, duration: 0.6 }}
  >
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      className="absolute -top-12 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap"
    >
      <div className="bg-[#0A2820]/85 backdrop-blur-md border border-white/15 rounded-full px-4 py-2 flex items-center gap-2 shadow-xl">
        <motion.span
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-2 h-2 rounded-full bg-emerald-400 inline-block"
        />
        <span className="text-white/80 text-[11px] font-medium">New batch enrolling — 2025</span>
      </div>
    </motion.div>
  </motion.div>
);

/* ── Floating icon badge (Mind / Learn / Care / Explore) ── */
const IconBadge = ({ icon: Icon, label, className, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: 0.5, ease: "easeOut" }}
    className={`absolute z-20 flex flex-col items-center gap-1.5 ${className}`}
  >
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay }}
      className="w-11 h-11 rounded-full bg-[#0A2820]/85 backdrop-blur-md border border-white/15 flex items-center justify-center shadow-xl"
    >
      <Icon className="text-[#F5C542]" size={18} strokeWidth={2} />
    </motion.div>
    <span className="text-white/70 text-[10px] font-medium tracking-wide">{label}</span>
  </motion.div>
);

/* ── Animation Variants ── */
const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };
const slideWord = { hidden: { opacity: 0, y: 70 }, show: { opacity: 1, y: 0 } };
const fadeScale = { hidden: { opacity: 0, scale: 0.92 }, show: { opacity: 1, scale: 1 } };
const floatCard = {
  animate: { y: [0, -10, 0], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } },
};
const floatCard2 = {
  animate: { y: [0, -10, 0], transition: { duration: 4, delay: 2, repeat: Infinity, ease: "easeInOut" } },
};
const ringPulse = {
  animate: { scale: [1, 1.09, 1], opacity: [0.45, 0.12, 0.45], transition: { duration: 3, repeat: Infinity, ease: "easeInOut" } },
};
const ringPulse2 = {
  animate: { scale: [1, 1.08, 1], opacity: [0.25, 0.08, 0.25], transition: { duration: 3, delay: 1.2, repeat: Infinity, ease: "easeInOut" } },
};

/* ── Animated Counter ── */
function useCountUp(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

/* ── Hero Component ── */
export default function Hero() {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const [countStarted, setCountStarted] = useState(false);

  useParticleCanvas(canvasRef, sectionRef);

  // Start counter after headline animations finish
  useEffect(() => {
    const t = setTimeout(() => setCountStarted(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const liveCount = useCountUp(30000, 2000, countStarted);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex items-center overflow-hidden bg-[#117864]"
      style={{ minHeight: "100vh" }}
    >
      {/* ── Particle Canvas ── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
        style={{ width: "100%", height: "100%" }}
      />

      {/* ── Ambient background blobs ── */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-1/2 h-full bg-[#0F6B5B] rounded-l-full blur-[150px] opacity-40 pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-1/4 w-1/3 h-1/2 bg-[#F5C542]/5 rounded-full blur-[100px] pointer-events-none"
      />
      {/* Extra accent blob */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#F5C542]/10 rounded-full blur-[120px] pointer-events-none"
      />

      {/* ── Subtle full-section dot pattern ── */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 1.5px, transparent 1.5px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* ── Far-left Gold Dot Grid ── */}
      <div className="absolute top-28 -left-4 sm:left-0 lg:left-2 xl:left-6 z-10 pointer-events-none hidden sm:block">
        <DotGrid opacity={0.45} />
      </div>

      {/* ── Main Content ── */}
      <div className="container-custom relative z-10 w-full pt-[160px] pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* LEFT — Content (45%) */}
          <div className="lg:col-span-5 flex flex-col justify-center">

            {/* Badge */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 mb-8 backdrop-blur-sm w-fit"
            >
              <motion.span
                animate={{ boxShadow: ["0 0 0 0 rgba(245,197,66,0.7)", "0 0 0 7px rgba(245,197,66,0)", "0 0 0 0 rgba(245,197,66,0)"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                className="w-2 h-2 rounded-full bg-[#F5C542] inline-block"
              />
              <span className="text-white/85 text-sm font-medium tracking-wide">
                Est. 2004 · Empowering 30,000+ Lives
              </span>
            </motion.div>

            {/* Headline — words slide up with stagger */}
            <h1 className="mb-8 overflow-hidden">
              {["Serving.", "Caring.", "Reforming."].map((word, i) => (
                <motion.span
                  key={word}
                  variants={slideWord}
                  initial="hidden"
                  animate="show"
                  transition={{ duration: 0.55, delay: 0.3 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className={`block text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mt-1 ${
                    i === 1 ? "text-[#F5C542]" : "text-white"
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.7, delay: 0.9, ease: "easeOut" }}
              className="text-white/78 text-[16px] leading-[1.85] font-light max-w-[500px] mb-8"
            >
              We do not merely disseminate instruction — we delve into the
              architecture of the mind through psychometric inquiry, shatter
              inherited limitations and cultivate a world where mental well-being
              and self-awareness become the bedrock of transformative education.
            </motion.p>

            {/* Mini stat strip */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.6, delay: 1.0, ease: "easeOut" }}
              className="flex items-center gap-6 mb-8"
            >
              {[
                { val: "20+", label: "Years Active" },
                { val: "500+", label: "Volunteers" },
                { val: "12", label: "Programs" },
              ].map(({ val, label }) => (
                <div key={label} className="flex flex-col">
                  <span className="text-[#F5C542] text-xl font-bold leading-none">{val}</span>
                  <span className="text-white/50 text-[11px] mt-1">{label}</span>
                </div>
              ))}
            </motion.div>

              {/* CTA Row */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.6, delay: 1.1, ease: "easeOut" }}
              className="flex items-center gap-3"
            > 
              <Link
                to="/donate"
                className="bg-[#F5C542] px-6 py-3 rounded-[999px] shadow-[0_12px_30px_rgba(245,197,66,0.3)] hover:shadow-[0_18px_40px_rgba(245,197,66,0.45)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <span className="text-[#0D6B57] font-bold text-[15.5px]">Donate Now</span>
              </Link>

              <Link
                to="/join-us"
                className="w-12 h-12 bg-[#F5C542] rounded-full flex items-center justify-center shadow-[0_12px_30px_rgba(245,197,66,0.3)] hover:scale-110 hover:rotate-45 transition-all duration-300 group"
              >
                <ArrowRight
                  className="text-[#0D6B57] group-hover:translate-x-0.5 transition-transform duration-300"
                  size={20}
                  strokeWidth={2.5}
                />
              </Link>

              <Link
                to="/about"
                className="text-white/60 hover:text-white/90 text-sm font-medium transition-colors duration-200 underline underline-offset-4 decoration-white/20 hover:decoration-white/60"
              >
                Learn more
              </Link>
            </motion.div>

          </div>

          {/* RIGHT — Visual (55%) */}
          <div className="lg:col-span-7 relative flex justify-center lg:justify-end mt-12 lg:mt-0">
            <motion.div
              variants={fadeScale}
              initial="hidden"
              animate="show"
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              className="relative w-full max-w-[420px] xl:max-w-[460px] flex justify-center lg:mr-10"
            >
              {/* Top-right Gold Dot Grid */}
              <div className="absolute -top-3 -right-3 md:-top-4 md:-right-4 z-0 pointer-events-none">
                <DotGrid opacity={0.55} />
              </div>

              {/* Pulsing rings */}
              <motion.div
                variants={ringPulse}
                animate="animate"
                className="absolute inset-0 rounded-full border-2 border-[#F5C542]/25 pointer-events-none"
                style={{ top: -24, left: -24, right: -24, bottom: -24 }}
              />
              <motion.div
                variants={ringPulse2}
                animate="animate"
                className="absolute inset-0 rounded-full border border-[#F5C542]/12 pointer-events-none"
                style={{ top: -46, left: -46, right: -46, bottom: -46 }}
              />

              {/* Enrollment badge above image */}
              <EnrollmentBadge />

              {/* Circular Image */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative w-full aspect-square rounded-full overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.25)] border-[8px] border-white/10 bg-[#0F6B5B] z-10"
              >
                <img
                  src={heroImg}
                  alt="Students engaged in learning at Smart Foundation"
                  className="w-full h-full object-cover object-top"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-[#117864]/30 to-transparent pointer-events-none"
                />
              </motion.div>

              {/* Floating icon badges around the circle */}
              <IconBadge icon={Brain} label="Mind" className="-left-5 top-[14%]" delay={1.3} />
              <IconBadge icon={GraduationCap} label="Learn" className="-left-7 top-[36%]" delay={1.5} />
              <IconBadge icon={HeartHandshake} label="Care" className="-right-5 top-[50%]" delay={1.7} />
              <IconBadge icon={Compass} label="Explore" className="-right-7 top-[70%]" delay={1.9} />

              {/* Floating Stat Card — top right — animated counter */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="show"
                transition={{ delay: 1.0, duration: 0.6 }}
                {...floatCard}
                className="absolute -top-5 -right-2 sm:-right-10 z-20"
              >
                <div className="bg-[#0A2820]/80 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 shadow-xl">
                  <div className="text-[#F5C542] text-xl font-black leading-none">
                    {countStarted ? `${liveCount.toLocaleString()}+` : "0"}
                  </div>
                  <div className="text-white/60 text-[11px] mt-1">Lives Empowered</div>
                </div>
              </motion.div>

              {/* Floating Stat Card — bottom left */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="show"
                transition={{ delay: 1.15, duration: 0.6 }}
                {...floatCard2}
                className="absolute -bottom-5 -left-2 sm:-left-10 z-20"
              >
                <div className="bg-[#0A2820]/80 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 shadow-xl">
                  <div className="text-[#F5C542] text-xl font-black leading-none">Est. 2004</div>
                  <div className="text-white/60 text-[11px] mt-1">20 Years of Impact</div>
                </div>
              </motion.div>

              {/* Donate Now button */}
             {  /* <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="show"
                transition={{ delay: 0.9, duration: 0.6 }}
                className="absolute -bottom-14 right-[-10px] sm:-right-12 z-20 flex items-center gap-2.5"
              >
                <Link
                  to="/join-us"
                  className="bg-[#F5C542] px-6 py-3 rounded-[999px] shadow-[0_12px_30px_rgba(245,197,66,0.3)] hover:shadow-[0_18px_40px_rgba(245,197,66,0.45)] hover:-translate-y-1.5 transition-all duration-300"
                >
                  <span className="text-[#0D6B57] font-bold text-[15.5px]">Donate Now</span>
                </Link>

                <Link
                  to="/join-us"
                  className="w-12 h-12 bg-[#F5C542] rounded-full flex items-center justify-center shadow-[0_12px_30px_rgba(245,197,66,0.3)] hover:scale-110 hover:rotate-45 transition-all duration-300 group"
                >
                  <ArrowRight
                    className="text-[#0D6B57] group-hover:translate-x-1 transition-transform duration-300"
                    size={20}
                    strokeWidth={2.5}
                  />
                </Link>
              </motion.div> */}

            </motion.div>
          </div>

        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <ScrollIndicator />

      {/* ── Shimmer bottom edge ── */}
      <ShimmerLine />

    </section>
  );
}