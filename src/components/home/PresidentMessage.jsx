import React from "react";
import { motion } from "framer-motion";
import { presidentMessage } from "../../data/siteData";

export default function PresidentMessage() {
  return (
    <section
      id="president-message"
      className="py-6 lg:py-8 bg-white relative flex justify-center items-center overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary-dark/3 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-accent/5 rounded-full blur-[60px] pointer-events-none" />

      <div className="container-custom relative z-10 w-full max-w-[1280px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-8"
        >
          {/* Subtle Label */}
          <div className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.25em] mb-2">
            From the President
          </div>
          <h2 className="text-[32px] lg:text-[38px] font-bold text-primary-dark leading-tight tracking-tight">
            President's Message
          </h2>
        </motion.div>

        {/* Content Card */}
        <div className="bg-cream rounded-[16px] p-6 lg:p-8 relative overflow-hidden border border-border/50 shadow-[0_4px_20px_rgba(0,0,0,0.02)] mx-auto max-w-[1200px]">
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-dark via-primary to-accent" />

          {/* Layout Container */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-12 items-start">
            
            {/* LEFT: Photo & Profile Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full lg:w-[32%] xl:w-[280px] shrink-0 flex flex-col items-center lg:items-start"
            >
              {/* Photo Area */}
              <div className="relative w-full max-w-[280px] aspect-[3/4] rounded-t-xl overflow-hidden shadow-sm border-x-[4px] border-t-[4px] border-white z-10 mx-auto lg:mx-0">
                <img
                  src={presidentMessage.image}
                  alt={`${presidentMessage.name} — President of Smart Foundation`}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Professional Profile / Identification Card */}
              <div className="bg-white w-full max-w-[280px] px-5 py-4 rounded-b-xl border-x-[4px] border-b-[4px] border-white shadow-sm flex flex-col items-center lg:items-start mx-auto lg:mx-0">
                {/* Brand Green Divider */}
                <div className="w-8 h-[2px] bg-primary-dark mb-3 rounded-full opacity-60"></div>
                <h3 className="font-bold text-gray-900 text-[18px] lg:text-[19px] leading-tight">
                  {presidentMessage.name}
                </h3>
                <p className="text-[#0D6B57] font-medium text-[13.5px] mt-0.5 tracking-tight">
                  President, Smart Foundation
                </p>
              </div>
            </motion.div>

            {/* RIGHT: Executive Message Content */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-full lg:flex-1 flex flex-col pt-2"
            >
              <div className="text-gray-800 text-[15px] lg:text-[16px] leading-[1.7] w-full max-w-[850px] tracking-[0.01em]">
                {presidentMessage.message.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`mb-4 ${
                      idx === 0
                        ? "text-gray-900 font-medium border-l-[3px] border-primary-dark/30 pl-4 py-0.5"
                        : "text-gray-700"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
