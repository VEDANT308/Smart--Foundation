import React from "react";
import { motion } from "framer-motion";
import SectionTitle from "../components/ui/SectionTitle";
import Button from "../components/ui/Button";

export default function Media() {
  const gallery = [
    "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=800&auto=format&fit=crop",
  ];

  const news = [
    {
      date: "Oct 15, 2026",
      title: "Smart Foundation Launches New Career Initiative Across 5 States",
      category: "News",
    },
    {
      date: "Sep 28, 2026",
      title: "Annual Educator Summit 2026 — Highlights & Outcomes",
      category: "Events",
    },
    {
      date: "Aug 10, 2026",
      title: "Reaching 30,000 Students: A Milestone in Our Journey",
      category: "Impact",
    },
  ];

  const videos = [
    { title: "Smart Foundation Impact Film 2026", duration: "3:45" },
    { title: "Psychometric Assessment Workshop", duration: "5:20" },
    { title: "Career Guidance Success Stories", duration: "4:15" },
  ];

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-primary-dark to-primary pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-[-30%] right-[-10%] w-[50%] h-[160%] bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 relative z-10">
          <SectionTitle
            badge="Gallery & News"
            title="Our Impact in Media"
            description="Explore our journey, events, and the moments that define our mission."
            alignment="center"
            light={true}
          />
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <SectionTitle badge="Gallery" title="Moments of Change" alignment="left" />
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer relative group"
              >
                <img
                  src={img}
                  alt={`Gallery item ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                    <span className="text-primary text-xl">+</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section className="py-20 bg-cream border-t border-border/50">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <SectionTitle badge="Videos" title="Watch Our Story" alignment="left" />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {videos.map((video, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white radius-card border border-border/50 overflow-hidden group shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(17,120,100,0.08)] transition-all duration-300"
              >
                <div className="aspect-video bg-primary-dark/10 flex items-center justify-center relative">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform duration-300">
                    <svg width="20" height="24" viewBox="0 0 20 24" fill="currentColor">
                      <polygon points="0,0 20,12 0,24" />
                    </svg>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-heading text-sm">
                    {video.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20 bg-white border-t border-border/50">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <SectionTitle badge="Latest" title="News & Events" alignment="left" />
          <div className="mt-12 flex flex-col gap-5">
            {news.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 md:p-8 radius-card border border-border/50 flex flex-col md:flex-row md:items-center justify-between gap-6 group shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(17,120,100,0.06)] transition-all duration-300"
              >
                <div>
                  <div className="flex gap-4 items-center mb-3">
                    <span className="text-primary text-xs font-bold uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    <span className="text-body text-sm">{item.date}</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-heading group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                </div>
                <Button
                  variant="ghost"
                  showArrow={true}
                  className="shrink-0 !px-0 md:!px-4"
                >
                  Read More
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
