import React from "react";
import { motion } from "framer-motion";
import SectionTitle from "../components/ui/SectionTitle";
import Button from "../components/ui/Button";
import { Check } from "lucide-react";

export default function JoinUs() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-primary-dark to-primary pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-[-30%] right-[-10%] w-[50%] h-[160%] bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 relative z-10">
          <SectionTitle
            badge="Take Action"
            title="Join Our Mission"
            description="Whether you want to volunteer your time or partner with us, your contribution makes a difference."
            alignment="center"
            light={true}
          />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Volunteer Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 md:p-10 radius-card shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-border/50"
            >
              <h3 className="text-2xl font-bold text-heading mb-2">
                Become a Volunteer
              </h3>
              <p className="body-text mb-8">
                Join our community of passionate educators and professionals.
              </p>

              <form
                className="flex flex-col gap-5"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-heading mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-cream border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-heading mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-cream border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-heading mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full bg-cream border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-heading mb-2">
                    Area of Expertise
                  </label>
                  <select className="w-full bg-cream border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all text-body">
                    <option>Psychology & Counseling</option>
                    <option>Education & Teaching</option>
                    <option>Event Management</option>
                    <option>Marketing & Communications</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-heading mb-2">
                    Message
                  </label>
                  <textarea
                    rows="4"
                    className="w-full bg-cream border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                    placeholder="Tell us why you'd like to volunteer..."
                  />
                </div>
                <Button variant="primary" className="w-full mt-2">
                  Submit Application
                </Button>
              </form>
            </motion.div>

            {/* Right: Partner + Donate */}
            <div className="flex flex-col gap-8">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-primary-dark text-white p-8 md:p-10 radius-card shadow-xl relative overflow-hidden"
              >
                <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[150%] bg-primary/30 rounded-full blur-3xl pointer-events-none" />
                <h3 className="text-2xl font-bold mb-4 relative z-10">
                  Partner With Us
                </h3>
                <p className="text-white/80 text-base mb-8 relative z-10">
                  Are you a school, educational institution, or corporate CSR
                  entity? Let's collaborate to scale impact.
                </p>
                <ul className="space-y-3 mb-8 relative z-10">
                  {[
                    "Implement psychometric testing",
                    "Conduct life-skills workshops",
                    "Career guidance integration",
                    "Community outreach programs",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                        <Check size={12} className="text-accent" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button
                  to="/contact"
                  variant="accent"
                  className="relative z-10"
                >
                  Contact Partnerships Team
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-cream p-8 md:p-10 radius-card border border-border/50 flex flex-col justify-center items-center text-center flex-1"
              >
                <div className="w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center mb-6">
                  <span className="text-3xl">💛</span>
                </div>
                <h3 className="text-2xl font-bold text-heading mb-4">
                  Support Our Cause
                </h3>
                <p className="body-text mb-8 max-w-md">
                  Your donations help us reach more underprivileged students
                  across India, providing them with essential guidance and
                  skills.
                </p>
                <Button variant="accent" className="w-full sm:w-auto">
                  Make a Donation
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
