import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/logo.png";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      // Trigger sticky header when scrolling past ~90% of the Hero viewport
      if (window.scrollY > window.innerHeight * 0.9) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Clients", path: "/clients" },
    { name: "Media", path: "/media" },
    { name: "Join Us", path: "/join-us" },
    { name: "Contact", path: "/contact" },
  ];

  // Helper function to render identical nav content structure for both states
  const renderNavContent = (isSticky) => (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
      {/* Logo Area */}
      <Link to="/" className="flex items-center gap-3 group shrink-0">
        <img 
          src={logo} 
          alt="Smart Foundation Logo" 
          className={`transition-all duration-300 ${
            isSticky ? "h-[36px] lg:h-[40px]" : "h-[42px] lg:h-[46px] brightness-0 invert opacity-95"
          }`} 
        />
        <div className="hidden sm:flex flex-col">
          <span className={`font-bold text-[16px] lg:text-[18px] tracking-wide leading-tight transition-colors ${
            isSticky ? "text-gray-900" : "text-white drop-shadow-sm"
          }`}>
            SMART <span className={isSticky ? "text-[#0D6B57]" : "text-accent"}>FOUNDATION</span>
          </span>
          <span className={`text-[8px] lg:text-[8.5px] font-bold tracking-[0.22em] uppercase transition-colors ${
            isSticky ? "text-gray-500" : "text-white/80 drop-shadow-sm"
          }`}>
            Serving · Caring · Reforming
          </span>
        </div>
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden xl:flex items-center gap-6 h-full">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`relative py-1.5 text-[13.5px] font-medium transition-all duration-300 whitespace-nowrap cursor-pointer hover:-translate-y-1 hover:drop-shadow-[0_0_10px_rgba(245,197,66,0.5)] ${
                isSticky
                  ? isActive 
                    ? "text-[#0D6B57]" 
                    : "text-gray-700 hover:text-[#0D6B57]"
                  : isActive
                    ? "text-accent"
                    : "text-white/90 hover:text-accent drop-shadow-sm"
              }`}
            >
              {link.name}
              
              {/* Active Indicator (Smooth Underline) */}
              {isActive && (
                <motion.div 
                  layoutId={isSticky ? "navIndicatorSticky" : "navIndicatorAbsolute"}
                  className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full ${
                    isSticky ? "bg-[#0D6B57]" : "bg-accent shadow-[0_0_10px_rgba(245,197,66,0.5)]"
                  }`}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Mobile Toggle */}
      <div className="flex xl:hidden items-center">
        <button
          className={`p-1.5 rounded-lg transition-colors focus:outline-none ${
            isSticky 
              ? "text-gray-800 hover:bg-gray-100" 
              : "text-white hover:bg-white/10"
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. ORIGINAL ABSOLUTE NAVBAR (Stays integrated at the top of Hero) */}
      <header className="absolute top-0 left-0 right-0 z-40 h-[85px] lg:h-[100px] bg-transparent">
        {renderNavContent(false)}
      </header>

      {/* 2. STICKY NAVBAR (Slides down securely when scrolled past Hero) */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 h-[70px] lg:h-[75px] bg-white/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.06)] border-b border-gray-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled ? "translate-y-0" : "-translate-y-full pointer-events-none"
        }`}
      >
        {renderNavContent(true)}
      </header>

      {/* Mobile Menu (Independent of header state) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className={`fixed left-0 right-0 z-40 shadow-2xl border-t flex flex-col p-6 gap-2 transition-all duration-500 ${
              isScrolled 
                ? "top-[70px] lg:top-[75px] bg-white border-gray-100" 
                : "top-[85px] lg:top-[100px] bg-[#0e6353] border-white/10"
            }`}
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-left text-base font-semibold px-4 py-3 rounded-xl transition-all ${
                    isScrolled
                      ? isActive
                        ? "bg-green-50 text-[#0D6B57]"
                        : "text-gray-800 hover:bg-gray-50"
                      : isActive
                        ? "bg-white/10 text-accent"
                        : "text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
