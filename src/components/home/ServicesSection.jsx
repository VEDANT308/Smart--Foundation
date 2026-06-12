import React from "react";
import { motion } from "framer-motion";
import { services } from "../../data/siteData";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/4 rounded-full blur-[80px] pointer-events-none" />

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
            What We Do
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark leading-tight tracking-tight">
            Our Services
          </h2>
          <p className="mt-4 text-gray-500 text-[15.5px] max-w-2xl mx-auto leading-relaxed">
            Comprehensive interventions designed to empower students and
            communities through education, skills and transformation.
          </p>
        </motion.div>

        {/* Services Grid — 7 cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const IconComponent = Icons[service.icon];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="bg-cream rounded-2xl p-7 border border-border/50 group hover:bg-white hover:shadow-[0_8px_30px_rgba(17,120,100,0.08)] transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-dark/8 text-primary-dark flex items-center justify-center mb-5 group-hover:bg-primary-dark group-hover:text-white transition-colors duration-300">
                  {IconComponent && (
                    <IconComponent size={26} strokeWidth={1.8} />
                  )}
                </div>

                <h3 className="text-[16px] font-bold text-gray-900 mb-3 leading-snug">
                  {service.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                <button className="inline-flex items-center gap-1.5 text-primary-dark font-semibold text-sm group/btn hover:gap-3 transition-all duration-300">
                  Learn More
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover/btn:translate-x-1"
                  />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
