import React from "react";
import { motion } from "framer-motion";
import visionImg from "../../assets/images/vision/vision-future.png";

export default function VisionValues() {
  return (
    <section
      id="vision"
      className="relative flex items-center overflow-hidden py-16 lg:py-20"
    >
      {/* Background Image with Green Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={visionImg}
          alt="Vision background"
          className="w-full h-full object-cover"
        />
        {/* Darkening/Colorizing layers */}
        <div className="absolute inset-0 bg-[#0B5D56]/95 mix-blend-multiply" />
        <div 
          className="absolute inset-0 opacity-90"
          style={{ background: "linear-gradient(135deg, #0B5D56 0%, #0F766E 100%)" }}
        />
        {/* Ambient lighting glow */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[150%] bg-[#159A80]/10 blur-[120px] rounded-full pointer-events-none" />
      </div>

      {/* Subtle geometric pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] z-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(rgba(255,255,255,0.8) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container-custom relative z-10 w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 lg:mb-14"
        >
          <div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[13px] font-bold uppercase tracking-wider mb-6 border"
            style={{ 
              background: "rgba(212,166,74,0.12)", 
              color: "#D4A64A",
              borderColor: "rgba(212,166,74,0.25)"
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: "#D4A64A" }}
            />
            The Foundation
          </div>
          <h2
            className="text-[40px] sm:text-[44px] lg:text-[48px] font-bold leading-tight tracking-tight"
            style={{ color: "#FFFFFF" }}
          >
            Our Vision & Values
          </h2>
        </motion.div>

        {/* Content Layout - Two Column */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-[1100px] mx-auto">
          
          {/* LEFT: Sanskrit Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex flex-col items-center lg:items-start text-center lg:text-left pl-0 lg:pl-10 w-full"
          >
            {/* Top decorative quote mark */}
            <div
              className="hidden lg:block text-[100px] font-serif leading-none opacity-20 absolute -top-12 -left-6 pointer-events-none"
              style={{ color: "#D4A64A" }}
            >
              "
            </div>

            <p
              className="text-[20px] lg:text-[24px] font-medium leading-[1.6] tracking-wide relative z-10 max-w-[480px]"
              style={{ color: "#F8F6F2" }}
            >
              यत्र सर्वे जीवाः समानभावेन दृष्टाः।
              <br />
              न देशः निर्णायकः, न जन्मवर्णः,
              <br />
              अपि तु आत्मगुणः प्रकाशकः।
              <br />
              स एव पन्था यः सन्दर्शयति समत्वं।
            </p>
          </motion.div>

          {/* RIGHT: Meaning Glassmorphism Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="rounded-[24px] p-6 sm:p-8 lg:p-10 relative overflow-hidden group transition-all duration-500 w-full"
            style={{
              background: "rgba(255, 255, 255, 0.10)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.15)",
            }}
          >
            {/* Subtle highlight gradient inside card */}
            <div
              className="absolute top-0 left-0 w-full h-full pointer-events-none"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 60%)",
              }}
            />

            <div className="relative z-10">
              <h3
                className="text-[20px] lg:text-[24px] font-bold mb-5 flex items-center gap-4"
                style={{ color: "#D4A64A" }}
              >
                <span
                  className="w-[3px] h-6 rounded-full"
                  style={{ background: "#D4A64A" }}
                ></span>
                Meaning
              </h3>

              <div
                className="text-[15px] lg:text-[16px] leading-[1.7] font-light"
                style={{ color: "#FAFAF8" }}
              >
                <p className="mb-3 italic">
                  "Where all beings are beheld with the gaze of equality,
                </p>
                <p className="mb-3 italic">
                  Neither land nor lineage nor caste decides their worth —
                </p>
                <p className="mb-3 italic">
                  But the light of inner virtue reveals their truth.
                </p>
                <p className="italic">
                  Such is the path that illumines true equality."
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
