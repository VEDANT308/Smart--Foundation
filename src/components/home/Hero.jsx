import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroImg from "../../assets/images/hero/hero-students.png";

// Reusable SVG Gold Dot Grid Pattern
// Significantly darkened dot color and base opacity to make it prominent and visible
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
      <pattern id="goldDotPattern" x="0" y="0" width="26" height="26" patternUnits="userSpaceOnUse">
        <circle cx="3.5" cy="3.5" r="3.5" fill="#D49A11" />
      </pattern>
    </defs>
    <rect x="0" y="0" width="100%" height="100%" fill="url(#goldDotPattern)" />
  </svg>
);

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex items-center overflow-hidden bg-[#117864]"
      style={{ minHeight: "100vh" }}
    >
      {/* Seamless background blending with Navbar */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#0F6B5B] rounded-l-full blur-[150px] opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-1/3 h-1/2 bg-[#F5C542]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle full-section dot pattern (Original) */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 1.5px, transparent 1.5px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* FAR LEFT GOLD DOT GRID (Placement 2) */}
      {/* Moved to the extreme left edge of the section and kept fully visible */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-28 -left-4 sm:left-0 lg:left-2 xl:left-6 z-0 pointer-events-none hidden sm:block"
      >
        <DotGrid opacity={0.45} />
      </motion.div>

      <div className="container-custom relative z-10 w-full pt-[160px] pb-24">
        {/* 45% Content, 55% Visual Layout */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* LEFT: Content (approx 45%) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Tagline badge */}
              {/* Animated Tagline Badge */}
              {/* Animated Tagline Badge */}
              <motion.div
                animate={{
                  y: [0, -4, 0],
                  boxShadow: [
                    "0 0 0px rgba(255,255,255,0.05)",
                    "0 8px 20px rgba(255,255,255,0.12)",
                    "0 0 0px rgba(255,255,255,0.05)",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md"
              >
                <span className="w-2 h-2 rounded-full bg-[#F5C542]" />

                <span className="text-white/90 font-medium">
                  Est. 2004 · Empowering 30,000+ Lives
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                className="mb-8"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: {
                    transition: {
                      staggerChildren: 0.18,
                    },
                  },
                }}
              >
                <div className="overflow-hidden">
                  <motion.span
                    variants={{
                      hidden: {
                        opacity: 0,
                        y: 50,
                      },
                      visible: {
                        opacity: 1,
                        y: 0,
                      },
                    }}
                    transition={{
                      duration: 0.7,
                      ease: "easeOut",
                    }}
                    whileHover={{
                      y: -5,
                      scale: 1.04,
                      textShadow: "0 0 16px rgba(255,255,255,0.5)",
                    }}
                    className="block text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-white"
                  >
                    Serving.
                  </motion.span>
                </div>

                <div className="overflow-hidden">
                  <motion.span
                    variants={{
                      hidden: {
                        opacity: 0,
                        y: 50,
                      },
                      visible: {
                        opacity: 1,
                        y: 0,
                      },
                    }}
                    transition={{
                      duration: 0.7,
                      ease: "easeOut",
                    }}
                    whileHover={{
                      y: -5,
                      scale: 1.04,
                      textShadow: "0 0 18px rgba(245,197,66,0.7)",
                    }}
                    className="block text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-[#F5C542]"
                  >
                    Caring.
                  </motion.span>
                </div>

                <div className="overflow-hidden">
                  <motion.span
                    variants={{
                      hidden: {
                        opacity: 0,
                        y: 50,
                      },
                      visible: {
                        opacity: 1,
                        y: 0,
                      },
                    }}
                    transition={{
                      duration: 0.7,
                      ease: "easeOut",
                    }}
                    whileHover={{
                      y: -5,
                      scale: 1.04,
                      textShadow: "0 0 16px rgba(255,255,255,0.5)",
                    }}
                    className="block text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-white"
                  >
                    Reforming.
                  </motion.span>
                </div>
              </motion.h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              className="text-white/80 text-[16.5px] leading-[1.85] font-light max-w-[500px]"
            >
              We do not merely disseminate instruction — we delve into the
              architecture of the mind through psychometric inquiry, shatter
              inherited limitations and cultivate a world where mental well-being
              and self-awareness become the bedrock of transformative education.
            </motion.p>
          </div>

          {/* RIGHT: Visual (approx 55%) */}
          <div className="lg:col-span-7 relative flex justify-center lg:justify-end mt-12 lg:mt-0">
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -8, -12, -6, 0],
              }}
              transition={{
                opacity: {
                  duration: 0.8,
                  ease: "easeOut",
                },
                scale: {
                  duration: 0.8,
                  ease: "easeOut",
                },
                y: {
                  duration: 6,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                },
              }}
              className="relative w-full max-w-[420px] xl:max-w-[460px] flex justify-center lg:mr-10"
            >
              {/* TOP-RIGHT GOLD DOT GRID (Placement 1: Tucked deeply into the image) */}
              <div className="absolute -top-3 -right-3 md:-top-4 md:-right-4 z-0 pointer-events-none">
                <DotGrid opacity={0.55} />
              </div>

              {/* Perfect Circular Image */}
              <div className="relative w-full aspect-square rounded-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-[8px] border-white/10 bg-[#0F6B5B] z-10">
                <img
                  src={heroImg}
                  alt="Students engaged in learning at Smart Foundation"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating Donate Now Element (Refined Size & Placement) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute -bottom-12 right-[-10px] sm:-right-12 z-20 flex items-center gap-2.5"
              >
                {/* Main Donate Card */}
                <Link
                  to="/join-us"
                  className="bg-[#F5C542] px-6 py-3 rounded-[999px] shadow-[0_12px_30px_rgba(245,197,66,0.3)] hover:shadow-[0_15px_35px_rgba(245,197,66,0.4)] hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-[#0D6B57] font-bold text-[15.5px]">
                    Donate Now
                  </span>
                </Link>

                {/* Arrow Button */}
                <Link
                  to="/join-us"
                  className="w-12 h-12 bg-[#F5C542] rounded-full flex items-center justify-center shadow-[0_12px_30px_rgba(245,197,66,0.3)] hover:scale-110 transition-all duration-300 group"
                >
                  <ArrowRight className="text-[#0D6B57] group-hover:translate-x-1 transition-transform duration-300" size={20} strokeWidth={2.5} />
                </Link>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}