import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import * as Icons from "lucide-react";
import { impactStats } from "../../data/siteData";

export default function ImpactStats() {
  return (
    <section
      id="impact"
      className="py-24 relative overflow-hidden"
      style={{ background: "#F3F8F5" }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(#0F766E 2px, transparent 2px)",
          backgroundSize: "24px 24px",
        }}
      />
      {/* Subtle gradient accent */}
      <div
        className="absolute top-[-50%] left-[-10%] w-[50%] h-[200%] blur-3xl rounded-full transform -rotate-12 pointer-events-none"
        style={{ background: "rgba(15,118,110,0.04)" }}
      />
      <div
        className="absolute bottom-[-30%] right-[-10%] w-[40%] h-[150%] blur-3xl rounded-full pointer-events-none"
        style={{ background: "rgba(21,128,61,0.03)" }}
      />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-5"
            style={{ background: "rgba(15,118,110,0.08)", color: "#0F766E" }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: "#15803D" }}
            />
            Our Impact
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight"
            style={{ color: "#0F766E" }}
          >
            How We Make a Difference
          </h2>
          <p
            className="mt-4 text-[15.5px] max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#4B6358" }}
          >
            Measurable outcomes from over two decades of dedicated service to
            students and communities across India.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 stats-perspective">
          {impactStats.map((stat, idx) => (
            <StatCard key={idx} stat={stat} delay={idx * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat, delay }) {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [count, setCount] = useState(0);
  const IconComponent = Icons[stat.icon];

  useEffect(() => {
    if (inView) {
      controls.start({ opacity: 1, y: 0 });
      const end = stat.rawNumber;
      if (!end) return;

      const duration = 2000;
      const increment = end / (duration / 16);
      let start = 0;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [controls, inView, stat.rawNumber]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={`domino-card ${inView ? "in-view" : ""} rounded-2xl p-8 group hover:-translate-y-[6px] transition-all duration-300 text-center`}
      style={{
        position:"relative",
        overflow:"hidden",
        background: "rgba(255,255,255,0.7)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(15,118,110,0.1)",
        boxShadow: "0 4px 20px rgba(15,118,110,0.04)",
        animationDelay: `${delay * 1.5}s`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,0.95)";
        e.currentTarget.style.boxShadow = "0 16px 40px rgba(15,118,110,0.08)";
        e.currentTarget.style.border = "1px solid rgba(15,118,110,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,0.7)";
        e.currentTarget.style.boxShadow = "0 4px 20px rgba(15,118,110,0.04)";
        e.currentTarget.style.border = "1px solid rgba(15,118,110,0.1)";
      }}
    >
      <span className="float-dot dot-1" />
      <span className="float-dot dot-2" />
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-all duration-500"
        style={{
          background: "rgba(15,118,110,0.1)",
          color: "#0F766E",
        }}
      >
        {IconComponent && <IconComponent size={30} strokeWidth={1.8} />}
      </div>

      <h3 className="font-bold text-3xl sm:text-4xl mb-2 drop-shadow-sm">
        {stat.rawNumber ? (
          <>
            <span style={{ color: "#0F766E" }}>{count.toLocaleString()}</span>
            <span style={{ color: "#D4A64A" }}>{stat.suffix}</span>
          </>
        ) : (
          <span className="text-2xl sm:text-3xl" style={{ color: "#0F766E" }}>
            {stat.number}
          </span>
        )}
      </h3>
      <p
        className="text-sm font-medium tracking-wider uppercase"
        style={{ color: "#4B6358" }}
      >
        {stat.label}
      </p>
    </motion.div>
  );
}
