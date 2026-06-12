import React from "react";
import { motion } from "framer-motion";
import SectionTitle from "../components/ui/SectionTitle";
import Button from "../components/ui/Button";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-primary-dark to-primary pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-[-30%] right-[-10%] w-[50%] h-[160%] bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 relative z-10">
          <SectionTitle
            badge="Get in Touch"
            title="Contact Us"
            description="We'd love to hear from you. Reach out with any questions, partnership inquiries, or feedback."
            alignment="center"
            light={true}
          />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3 bg-white p-8 md:p-10 radius-card shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-border/50"
            >
              <h3 className="text-2xl font-bold text-heading mb-8">
                Send us a message
              </h3>
              <form
                className="flex flex-col gap-5"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-heading mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-cream border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                      placeholder="John Doe"
                    />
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
                </div>
                <div>
                  <label className="block text-sm font-semibold text-heading mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    className="w-full bg-cream border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                    placeholder="How can we help you?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-heading mb-2">
                    Message
                  </label>
                  <textarea
                    rows="5"
                    className="w-full bg-cream border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                    placeholder="Write your message here..."
                  />
                </div>
                <Button variant="primary" className="self-start">
                  Send Message
                </Button>
              </form>
            </motion.div>

            {/* Contact Details & Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2 flex flex-col gap-6"
            >
              <div className="bg-cream p-8 radius-card border border-border/50">
                <h3 className="text-lg font-bold text-heading mb-6">
                  Contact Information
                </h3>

                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center text-primary shrink-0 shadow-sm border border-border/30">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-heading text-sm mb-1">
                        Our Office
                      </h4>
                      <p className="text-body text-sm leading-relaxed">
                        123 Smart Avenue, Knowledge Park
                        <br />
                        New Delhi, India 110001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center text-primary shrink-0 shadow-sm border border-border/30">
                      <Phone size={18} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-heading text-sm mb-1">
                        Phone
                      </h4>
                      <p className="text-body text-sm">+91 98765 43210</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center text-primary shrink-0 shadow-sm border border-border/30">
                      <Mail size={18} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-heading text-sm mb-1">
                        Email
                      </h4>
                      <p className="text-body text-sm">
                        contact@smartfoundation.org
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center text-primary shrink-0 shadow-sm border border-border/30">
                      <Clock size={18} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-heading text-sm mb-1">
                        Working Hours
                      </h4>
                      <p className="text-body text-sm">
                        Mon - Fri: 9:00 AM - 6:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="flex-1 min-h-[250px] bg-gray-100 radius-card overflow-hidden border border-border/50 relative group">
                <div className="w-full h-full bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <MapPin size={28} className="text-primary" />
                    </div>
                    <p className="text-heading font-semibold text-sm mb-3">
                      View on Map
                    </p>
                    <Button variant="primary" className="!h-9 !px-5 !text-sm">
                      Get Directions
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
