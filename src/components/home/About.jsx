import React from "react";
import { motion } from "framer-motion";
import educationImg from "../../assets/images/about/about-education.png";
import communityImg from "../../assets/images/about/about-community.png";

export default function About() {
  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      {/* Decorative dot pattern */}
      <div className="absolute top-10 right-10 grid grid-cols-5 gap-2 opacity-40 z-0">
        {[...Array(25)].map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 bg-accent rounded-full" />
        ))}
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* LEFT: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-dark/8 text-primary-dark font-bold text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-accent" />
              About Us
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark leading-tight mb-8 tracking-tight">
              About Smart Foundation
            </h2>

            <div className="space-y-5 text-gray-600 text-[15.5px] leading-[1.85]">
              <p>
                Smart Foundation stands as a distinguished vanguard in the non-profit
                ecosystem, unwavering in its commitment to the upliftment of communities
                through the triad of education, skill cultivation, and social emancipation.
              </p>
              <p>
                Embodying the ideals of{" "}
                <strong className="text-primary-dark">
                  Serving, Caring and Reforming
                </strong>
                , the Foundation has, over the past 21 years, indelibly touched the lives
                of over 30,000 students across multiple states of India.
              </p>
              <p>
                With an intellectually rigorous yet empathetic approach, it deploys
                psychometric diagnostics, career cartography and life-skills orientation
                to decode the unique aptitudes, cognitive proclivities, personality
                contours and behavioural nuances of young minds.
              </p>
              <p>
                These bespoke interventions, harmonized with the tenets of the National
                Education Policy 2020, seek not merely to educate — but to awaken
                potential, fortify mental well-being and architect pathways to a more
                equitable and enlightened society.
              </p>
            </div>
          </motion.div>

          {/* RIGHT: Image Collage */}
          <div className="relative mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-full max-w-[520px] mx-auto aspect-square lg:aspect-auto lg:h-[580px]"
            >
              {/* Main Background Image */}
              <div className="absolute top-0 right-0 w-[82%] h-[78%] rounded-3xl overflow-hidden shadow-lg z-10 border-4 border-white">
                <img
                  src={educationImg}
                  alt="Education Initiatives"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Overlapping Secondary Image */}
              <div className="absolute bottom-0 left-0 w-[58%] h-[58%] rounded-3xl overflow-hidden shadow-xl z-20 border-4 border-white">
                <img
                  src={communityImg}
                  alt="Community Support"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Green Accent Block */}
              <div className="absolute -bottom-5 -left-5 w-28 h-28 bg-primary-dark rounded-3xl -z-10" />

              {/* Accent dot */}
              <div className="absolute top-[-12px] left-[30%] w-6 h-6 bg-accent rounded-full opacity-60" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}