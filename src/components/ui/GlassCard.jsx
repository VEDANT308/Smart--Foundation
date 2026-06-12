import React from "react";

export default function GlassCard({
  children,
  className = "",
  hover = true,
}) {
  return (
    <div
      className={`
        rounded-2xl p-6 transition-all duration-300 ease-out
        bg-white/80 backdrop-blur-sm border border-[rgba(17,120,100,0.08)] shadow-[0_4px_24px_rgba(0,0,0,0.03)]
        ${hover ? "hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
