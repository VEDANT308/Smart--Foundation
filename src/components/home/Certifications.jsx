import React from "react";
import { motion } from "framer-motion";
import { certifications, partnerInstitutions } from "../../data/siteData";
import * as Icons from "lucide-react";

export default function Certifications() {
  // Duplicate 4 times for a seamless infinite marquee on large screens
  const allPartners = [...partnerInstitutions, ...partnerInstitutions, ...partnerInstitutions, ...partnerInstitutions];

  return (
    <section
      id="certifications"
      className="py-12 lg:py-16 bg-white relative overflow-hidden"
    >
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-dark/8 text-primary-dark font-bold text-[12px] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Accreditation
          </div>
          <h2 className="text-[30px] lg:text-[36px] font-bold text-primary-dark leading-tight tracking-tight">
            Certifications & Recognition
          </h2>
          <p className="mt-3 text-gray-500 text-[15px] max-w-2xl mx-auto leading-relaxed">
            Fully accredited and recognized by government bodies, ensuring
            transparency, accountability and trust.
          </p>
        </motion.div>

        {/* Certification Cards */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 certs-perspective">
          {certifications.map((cert, index) => {
            const IconComponent = Icons[cert.icon];
            return (
              <motion.div
                key={index}
                 initial={{ opacity: 0, rotateX: -90 }}
                 whileInView={{ opacity: 1, rotateX: 0 }}
                 whileHover={{ rotateX: 25, boxShadow: "0 12px 30px rgba(0,0,0,0.15)", borderColor: "rgba(15,118,110,0.25)"}}
                 viewport={{ once: false }}
                 transition={{ duration: 0.8, delay: index * 0.3, ease: "easeOut" }}
                className="flip-card cert-card bg-white px-6 py-5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-border/50 flex flex-col items-center justify-center gap-3 hover:border-primary-dark/20 hover:shadow-[0_8px_30px_rgba(17,120,100,0.08)] transition-all duration-300 w-[170px] group cursor-default"
                 style={{ transformOrigin: "top center" }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary-dark/8 text-primary-dark flex items-center justify-center group-hover:bg-primary-dark group-hover:text-white transition-colors duration-300">
                  {IconComponent && (
                    <IconComponent size={24} strokeWidth={1.8} />
                  )}
                </div>
                <h4 className="font-bold text-gray-900 text-center text-[13px] leading-snug">
                  {cert.title}
                </h4>
              </motion.div>
            );
          })}
        </div>

        {/* Partner Institutions Section */}
        <div className="pt-12 lg:pt-16 border-t border-border/60">
          
          {/* Partnerships Section Header (Matches Certifications Style) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-dark/8 text-primary-dark font-bold text-[12px] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Partnerships
            </div>
            <h2 className="text-[30px] lg:text-[36px] font-bold text-primary-dark leading-tight tracking-tight">
              Our Institutional Partners & Affiliations
            </h2>
            <p className="mt-3 text-gray-500 text-[15px] max-w-2xl mx-auto leading-relaxed">
              Collaborating with national institutions and authorities to deliver
              trusted, high-impact educational initiatives.
            </p>
          </motion.div>

          {/* SINGLE PREMIUM MASTER CARD */}
          <div className="bg-white rounded-[20px] lg:rounded-[28px] shadow-[0_12px_40px_rgba(0,0,0,0.05)] border border-gray-100 py-6 lg:py-8 flex items-center relative overflow-hidden w-full max-w-[1150px] mx-auto">
            
            {/* Gradient Masks for smooth fade on edges inside the card */}
            <div className="absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none rounded-l-[20px] lg:rounded-l-[28px]" />
            <div className="absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none rounded-r-[20px] lg:rounded-r-[28px]" />

            {/* Scrolling Track */}
            <div className="flex items-center animate-marquee w-max gap-16 lg:gap-20 px-8">
              {allPartners.map((partner, idx) => (
                <div
                  key={idx}
                  className="shrink-0 flex items-center gap-3 lg:gap-4 group cursor-pointer"
                >
                  {/* Logo Area - Normalized and slightly muted by default */}
                  <div className="h-[45px] lg:h-[55px] shrink-0 flex items-center justify-center grayscale opacity-65 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-[1.05] transition-all duration-400 ease-out">
                    <img 
                      src={partner.logo} 
                      alt={`${partner.name} Logo`} 
                      className="max-w-[130px] lg:max-w-[160px] w-auto h-full object-contain"
                    />
                  </div>

                  {/* Name Area - Smaller, slate color, green on hover */}
                  <span className="font-semibold text-[14px] lg:text-[15px] text-slate-500 group-hover:text-[#0D6B57] transition-colors duration-400 ease-out leading-tight whitespace-nowrap">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
