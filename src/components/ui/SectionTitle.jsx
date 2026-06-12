import React from "react";

export default function SectionTitle({
  badge,
  title,
  description,
  alignment = "center",
  light = false,
}) {
  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  return (
    <div className={`flex flex-col gap-4 max-w-[800px] w-full ${alignmentClasses[alignment]}`}>
      {badge && (
        <span
          className={`inline-block px-5 py-2 radius-button text-sm font-bold uppercase tracking-wider w-fit ${
            light
              ? "bg-white/10 text-white"
              : "bg-primary/10 text-primary"
          }`}
        >
          {badge}
        </span>
      )}

      {title && (
        <h2 className={`heading-medium ${light ? "text-white" : "text-heading"}`}>
          {title}
        </h2>
      )}

      {description && (
        <p className={`subheading mt-2 ${light ? "text-white/80" : "text-body"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
