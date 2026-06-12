import React from "react";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { footerLinks } from "../../data/siteData";

export default function Footer() {
  return (
    <footer id="contact" className="bg-white border-t border-gray-200/80 pt-20 pb-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* About Section */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-primary-dark flex items-center justify-center text-white font-bold text-lg shadow-sm">
                S
              </div>
              <span className="font-bold text-primary-dark text-lg tracking-tight">
                SMART <span className="text-accent">FOUNDATION</span>
              </span>
            </div>
            <p className="text-gray-500 text-[15px] leading-[1.8] mb-8">
              {footerLinks.about}
            </p>
            <div className="flex gap-3">
              {/* Facebook */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 shadow-sm hover:bg-primary-dark hover:text-white transition-all duration-300 hover:-translate-y-1"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              {/* Twitter */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 shadow-sm hover:bg-primary-dark hover:text-white transition-all duration-300 hover:-translate-y-1"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 shadow-sm hover:bg-primary-dark hover:text-white transition-all duration-300 hover:-translate-y-1"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect
                    x="2"
                    y="2"
                    width="20"
                    height="20"
                    rx="5"
                    ry="5"
                  ></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 shadow-sm hover:bg-primary-dark hover:text-white transition-all duration-300 hover:-translate-y-1"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[16px] font-bold mb-6 text-gray-900">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-500 hover:text-primary-dark font-medium transition-colors text-[14.5px] flex items-center gap-2 group"
                  >
                    <ArrowRight
                      size={13}
                      className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0 text-accent"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h4 className="text-[16px] font-bold mb-6 text-gray-900">
              Our Services
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-500 hover:text-primary-dark font-medium transition-colors text-[14.5px] flex items-center gap-2 group"
                  >
                    <ArrowRight
                      size={13}
                      className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0 text-accent"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Area */}
          <div className="lg:col-span-3">
            <h4 className="text-[16px] font-bold mb-6 text-gray-900">
              Get in Touch
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="text-primary-dark shrink-0 mt-0.5"
                />
                <span className="text-gray-500 text-[14.5px] leading-relaxed">
                  {footerLinks.contact.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary-dark shrink-0" />
                <span className="text-gray-500 text-[14.5px]">
                  {footerLinks.contact.phone}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary-dark shrink-0" />
                <span className="text-gray-500 text-[14.5px]">
                  {footerLinks.contact.email}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="pt-8 border-t border-gray-200/60 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Smart Foundation. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a
              href="#"
              className="text-gray-400 hover:text-primary-dark text-sm font-medium transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-primary-dark text-sm font-medium transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
