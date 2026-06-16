import React from "react";
import { motion } from "framer-motion";
import { guidingPrinciples } from "../../data/siteData";
import * as Icons from "lucide-react";

export default function GuidingPrinciples() {
  return (
    <section
      id="guiding-principles"
      className="section-padding relative overflow-hidden"
      style={{ background: "#FFFFFF" }}
    >
      {/* Background accent */}
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-dark/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-dark/8 text-primary-dark font-bold text-sm mb-5">
            <span className="w-2 h-2 rounded-full bg-accent" />
            Our Philosophy
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark leading-tight tracking-tight">
            Our Guiding Principles
          </h2>
        </motion.div>

        {/* Principles Grid — 3 on top, 2 centered on bottom */}
        <div className="principles-deck">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guidingPrinciples.map((principle, index) => {
            const IconComponent = Icons[principle.icon];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`principle-card relative rounded-2xl p-8 border overflow-hidden group transition-all duration-300 ${
                index >= 3 ? "lg:col-span-1" : ""
              }`}
                style={{
                  background: "#FAF8F4",
                  borderColor: "#EAE5DC",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
                  ...(index === 3
                    ? {
                        gridColumnStart:
                          typeof window !== "undefined" &&
                          window.innerWidth >= 1024
                            ? 1
                            : undefined,
                      }
                    : {}),
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#FFFFFF";
                  e.currentTarget.style.boxShadow =
                    "0 16px 40px rgba(15,118,110,0.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#FAF8F4";
                  e.currentTarget.style.boxShadow =
                    "0 4px 20px rgba(0,0,0,0.03)";
                }}
              >
                {/* Top accent gradient line */}
                <div
                  className="absolute top-0 left-0 w-full h-[3px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: "linear-gradient(90deg, #0F766E, #D4A64A)",
                  }}
                />

                {/* Large background number */}
                <span
                  className="absolute top-4 right-6 text-[80px] font-extrabold leading-none pointer-events-none select-none"
                  style={{ color: "#D8DDD9", opacity: 0.03 }}
                >
                  {principle.number}
                </span>

                {/* Top row: Number + Icon */}
                <div className="flex items-center justify-between mb-6 relative z-10">
                  <span
                    className="text-5xl font-extrabold leading-none"
                    style={{ color: "rgba(15,118,110,0.08)" }}
                  >
                    {principle.number}
                  </span>
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center group-hover:bg-primary-dark group-hover:text-white transition-colors duration-300"
                    style={{ background: "#EEF5F2", color: "#0F766E" }}
                  >
                    {IconComponent && (
                      <IconComponent size={26} strokeWidth={1.8} />
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3 relative z-10">
                  {principle.title}
                </h3>
                <p className="text-gray-500 text-[15px] leading-relaxed relative z-10">
                  {principle.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
    </section>
  );
}
