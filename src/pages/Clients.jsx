import React from "react";
import { motion } from "framer-motion";
import SectionTitle from "../components/ui/SectionTitle";
import { ArrowRight } from "lucide-react";

export default function Clients() {
  const partners = [
    { name: "GlobalEd Alliance", icon: "🌍", type: "Partner" },
    { name: "Future Trust India", icon: "✨", type: "Sponsor" },
    { name: "Mindscape Institute", icon: "🧠", type: "Collaborator" },
    { name: "EduVision Foundation", icon: "👁️", type: "Partner" },
    { name: "Youth Impact Network", icon: "🌟", type: "Sponsor" },
    { name: "Tech Forward Labs", icon: "🚀", type: "Collaborator" },
    { name: "Bright Horizon", icon: "🌅", type: "Partner" },
    { name: "Learn & Grow", icon: "📚", type: "Sponsor" },
  ];

  const testimonials = [
    {
      text: "The psychometric assessments provided by Smart Foundation have revolutionized how we guide our students. The insights are incredibly accurate and empowering.",
      author: "Dr. A. Sharma",
      role: "Principal, Delhi Public School",
    },
    {
      text: "Partnering with Smart Foundation allowed us to integrate essential life skills into our curriculum seamlessly. The impact on student confidence is visible.",
      author: "P. Verma",
      role: "Director of Education, State Board",
    },
    {
      text: "Their career guidance program is unlike anything we've seen. It combines scientific assessment with genuine care for each student's future.",
      author: "S. Rajput",
      role: "Head of Academics, Modern Academy",
    },
  ];

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-primary-dark to-primary pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-[-30%] right-[-10%] w-[50%] h-[160%] bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 relative z-10">
          <SectionTitle
            badge="Our Partners"
            title="Trusted Across Communities & Institutions"
            description="We collaborate with schools, institutions, and state boards to scale our impact nationwide."
            alignment="center"
            light={true}
          />
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {partners.map((partner, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="bg-cream border border-border/50 radius-card p-8 flex flex-col items-center justify-center gap-3 group hover:border-primary/30 hover:shadow-[0_8px_30px_rgba(17,120,100,0.08)] transition-all duration-300 cursor-default"
              >
                <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                  {partner.icon}
                </span>
                <span className="font-bold text-heading text-sm text-center">
                  {partner.name}
                </span>
                <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {partner.type}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-cream border-t border-border/50">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <SectionTitle
            badge="Testimonials"
            title="What Our Partners Say"
            alignment="center"
          />
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((test, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 radius-card shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-border/50"
              >
                <div className="text-accent text-5xl font-serif mb-4">"</div>
                <p className="text-heading font-medium italic mb-8 leading-relaxed">
                  {test.text}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                    {test.author[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-heading text-sm">
                      {test.author}
                    </h4>
                    <p className="text-xs text-body">{test.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
