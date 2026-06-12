import React from "react";
import { motion } from "framer-motion";
import { executiveCommittee } from "../../data/siteData";

export default function ExecutiveCommittee() {
  return (
    <section
      id="organisation"
      className="section-padding bg-cream relative overflow-hidden"
    >
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary-dark/3 rounded-full blur-[100px] pointer-events-none" />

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
            Leadership
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark leading-tight tracking-tight">
            Executive Committee
          </h2>
          <p className="mt-4 text-gray-500 text-[15.5px] max-w-2xl mx-auto leading-relaxed">
            Guided by distinguished professionals committed to education,
            social reform and community upliftment.
          </p>
        </motion.div>

        {/* Committee Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {executiveCommittee.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-white rounded-2xl overflow-hidden border border-border/50 shadow-[0_4px_20px_rgba(0,0,0,0.04)] group hover:shadow-[0_8px_30px_rgba(17,120,100,0.08)] transition-all duration-300"
            >
              {/* Portrait */}
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
                {/* Subtle overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Info */}
              <div className="p-5 text-center">
                <h3 className="font-bold text-gray-900 text-[15px] mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-dark text-sm font-medium">
                  {member.designation}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
