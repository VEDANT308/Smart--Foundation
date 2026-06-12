import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Button({
  children,
  variant = "primary",
  to,
  onClick,
  className = "",
  showArrow = false,
  type = "button",
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 radius-button px-8 py-3.5 text-[15px] font-semibold transition-all duration-300 ease-out hover:scale-[1.02] focus:outline-none cursor-pointer";

  const variants = {
    primary:
      "bg-primary text-white shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:bg-primary-dark",
    accent:
      "bg-accent text-heading shadow-lg shadow-accent/20 hover:shadow-accent/40 hover:brightness-105",
    secondary:
      "bg-white text-heading border-2 border-border hover:border-primary/50 hover:bg-gray-50",
    outline:
      "bg-transparent text-white border-2 border-white/50 hover:bg-white/10",
    ghost:
      "bg-transparent text-primary hover:bg-primary/5",
  };

  const Component = to ? Link : "button";
  const props = to ? { to } : { onClick, type };

  return (
    <Component
      {...props}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
      {showArrow && <ArrowRight size={18} />}
    </Component>
  );
}
