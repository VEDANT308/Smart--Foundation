import React from "react";
import { motion } from "framer-motion";
import SectionTitle from "../components/ui/SectionTitle";
import Button from "../components/ui/Button";
import { Brain, Compass, Users, Heart, GraduationCap, Globe } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Psychometric Assessment",
      description:
        "Decoding unique aptitudes, cognitive proclivities, personality contours and behavioural nuances through scientifically validated psychometric diagnostics. Our assessments provide deep insights into each student's potential, guiding them toward paths where they can truly excel.",
      icon: <Brain size={32} />,
      features: ["Aptitude Analysis", "Personality Profiling", "Behavioural Assessment", "Cognitive Testing"],
    },
    {
      title: "Career Guidance",
      description:
        "Personalized career cartography to help students navigate their professional journeys with clarity, confidence and strategic direction. We map each student's strengths to viable career pathways aligned with their interests and market demands.",
      icon: <Compass size={32} />,
      features: ["Career Mapping", "Industry Insights", "Higher Education Guidance", "Skill Gap Analysis"],
    },
    {
      title: "Life Skills Training",
      description:
        "Cultivating resilient, self-aware and purpose-driven citizens equipped with essential life skills for the complexities of modern life. Our workshops build communication, leadership, and emotional intelligence.",
      icon: <Users size={32} />,
      features: ["Communication Skills", "Leadership Training", "Critical Thinking", "Emotional Intelligence"],
    },
    {
      title: "Mental Wellness Programs",
      description:
        "Making mental well-being and self-awareness the bedrock of transformative education through structured interventions, counselling support and awareness campaigns across schools and communities.",
      icon: <Heart size={32} />,
      features: ["Counselling Services", "Stress Management", "Awareness Campaigns", "Support Groups"],
    },
    {
      title: "Teacher Development",
      description:
        "Empowering educators with modern pedagogical tools, digital literacy initiatives and psychometric understanding to enhance student outcomes. We train teachers to become mentors and facilitators of holistic growth.",
      icon: <GraduationCap size={32} />,
      features: ["Pedagogy Training", "Digital Literacy", "Assessment Methods", "Student Psychology"],
    },
    {
      title: "Community Outreach",
      description:
        "Symbiotic partnerships with grassroots institutions, civic-minded volunteers and regional changemakers to cultivate sustainable community resilience and champion systemic solutions.",
      icon: <Globe size={32} />,
      features: ["Grassroots Partnerships", "Volunteer Programs", "Impact Measurement", "Sustainable Development"],
    },
  ];

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-primary-dark to-primary pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-[-30%] right-[-10%] w-[50%] h-[160%] bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 relative z-10">
          <SectionTitle
            badge="Our Programs"
            title="Comprehensive Services for Holistic Development"
            description="We deploy a structured, research-backed methodology to empower students and educators alike."
            alignment="center"
            light={true}
          />
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white radius-card border border-border/50 overflow-hidden flex flex-col group shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(17,120,100,0.1)] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-8 flex-1 flex flex-col">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-heading mb-3">
                    {service.title}
                  </h3>
                  <p className="body-text text-sm flex-1 mb-6">
                    {service.description}
                  </p>

                  {/* Feature Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.features.map((feature, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-primary/5 text-primary text-xs font-medium rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Button
                    variant="ghost"
                    showArrow={true}
                    className="self-start !px-0 !py-2"
                  >
                    Learn More
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-cream">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="heading-medium mb-6">
            Ready to Transform Your Institution?
          </h2>
          <p className="body-text text-lg mb-10">
            Partner with us to bring psychometric assessment, career guidance, and life skills training to your students.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/contact" variant="primary">
              Get Started
            </Button>
            <Button to="/join-us" variant="accent">
              Donate Now
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
