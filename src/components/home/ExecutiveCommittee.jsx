import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { executiveCommittee } from "../../data/siteData";

gsap.registerPlugin(ScrollTrigger);

export default function ExecutiveCommittee() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const eyebrowRef = useRef(null);
  const titleLineRef = useRef(null);
  const subtitleRef = useRef(null);
  const rulerRef = useRef(null);
  const gridRef = useRef(null);
  const cardRefs = useRef([]);
  const marqueRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Ambient marquee ───────────────────────────────────────────────
      if (marqueRef.current) {
        gsap.to(marqueRef.current, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        });
      }

      // ── Header orchestration ──────────────────────────────────────────
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 82%",
          once: true,
        },
      });

      // Eyebrow: line grows then text fades in
      headerTl
        .fromTo(
          eyebrowRef.current?.querySelector(".ec-eyebrow-line"),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.6, ease: "power3.out", transformOrigin: "left" }
        )
        .fromTo(
          eyebrowRef.current?.querySelector(".ec-eyebrow-label"),
          { opacity: 0, x: -8 },
          { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" },
          "-=0.2"
        )
        // Title: clip-path wipe per word
        .fromTo(
          titleLineRef.current?.querySelectorAll(".ec-word"),
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.75, ease: "power4.out", stagger: 0.09 },
          "-=0.1"
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          rulerRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: "power3.inOut", transformOrigin: "left" },
          "-=0.35"
        );

      // ── Card reveals (staggered curtain + parallax image) ─────────────
      cardRefs.current.forEach((card, i) => {
        if (!card) return;

        const curtain = card.querySelector(".ec-curtain");
        const img = card.querySelector(".ec-img");
        const shimmer = card.querySelector(".ec-shimmer");
        const metaBlock = card.querySelector(".ec-meta");
        const nameLine = card.querySelector(".ec-name");
        const roleLine = card.querySelector(".ec-role");
        const indexTag = card.querySelector(".ec-index");
        const accentBar = card.querySelector(".ec-accent-bar");

        // initial states
        gsap.set(curtain, { scaleY: 1, transformOrigin: "top center" });
        gsap.set(img, { scale: 1.18, opacity: 0 });
        gsap.set(shimmer, { x: "-100%" });
        gsap.set(metaBlock, { opacity: 0 });
        gsap.set(nameLine, { yPercent: 100, opacity: 0 });
        gsap.set(roleLine, { yPercent: 100, opacity: 0 });
        gsap.set(indexTag, { opacity: 0, y: -6 });
        gsap.set(accentBar, { scaleX: 0, transformOrigin: "left" });

        ScrollTrigger.create({
          trigger: card,
          start: "top 88%",
          once: true,
          onEnter: () => {
            gsap
              .timeline({ delay: (i % 5) * 0.07 })
              // 1. Curtain lifts
              .to(curtain, {
                scaleY: 0,
                duration: 1.0,
                ease: "expo.inOut",
                transformOrigin: "top center",
              })
              // 2. Image de-zooms and fades in
              .to(img,
                { scale: 1, opacity: 1, duration: 1.1, ease: "power3.out" },
                "-=0.65"
              )
              // 3. Shimmer sweep
              .to(shimmer,
                { x: "200%", duration: 0.65, ease: "power2.inOut" },
                "-=0.4"
              )
              // 4. Index tag
              .to(indexTag,
                { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
                "-=0.2"
              )
              // 5. Meta block fades in
              .to(metaBlock,
                { opacity: 1, duration: 0.1 },
                "-=0.1"
              )
              // 6. Name line clips up
              .to(nameLine,
                { yPercent: 0, opacity: 1, duration: 0.52, ease: "power3.out" },
                "<"
              )
              // 7. Role line clips up, slightly delayed
              .to(roleLine,
                { yPercent: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
                "-=0.32"
              )
              // 8. Accent bar draws
              .to(accentBar,
                { scaleX: 1, duration: 0.55, ease: "power3.out" },
                "-=0.35"
              );
          },
        });

        // ── Parallax image on scroll ─────────────────────────────────
        gsap.to(img, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // ── Magnetic 3-D tilt ────────────────────────────────────────────────
  const handleMouseMove = (e, i) => {
    const card = cardRefs.current[i];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 … 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(card, {
      rotateY: nx * 10,
      rotateX: -ny * 10,
      transformPerspective: 900,
      duration: 0.45,
      ease: "power2.out",
    });

    gsap.to(card.querySelector(".ec-img"), {
      x: nx * 12,
      y: ny * 12,
      duration: 0.55,
      ease: "power2.out",
    });

    // move the shine layer with cursor
    const shine = card.querySelector(".ec-shine");
    if (shine) {
      gsap.to(shine, {
        opacity: 0.18,
        background: `radial-gradient(circle at ${(nx + 0.5) * 100}% ${(ny + 0.5) * 100}%, rgba(255,255,255,0.55), transparent 70%)`,
        duration: 0.3,
      });
    }
  };

  const handleMouseLeave = (i) => {
    const card = cardRefs.current[i];
    if (!card) return;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.5)",
    });
    gsap.to(card.querySelector(".ec-img"), {
      x: 0, y: 0,
      duration: 0.65,
      ease: "power3.out",
    });
    const shine = card.querySelector(".ec-shine");
    if (shine) gsap.to(shine, { opacity: 0, duration: 0.4 });
  };

  // Split title into clip-animated words
  const titleWords = ["Executive", "Committee"];

  return (
    <section
      ref={sectionRef}
      id="organisation"
      className="relative overflow-hidden bg-cream"
      style={{ paddingBlock: "clamp(5rem, 10vw, 9rem)" }}
    >
      {/* ── Ambient scrolling marquee ─────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden"
        style={{ zIndex: 0 }}
      >
        <div
          ref={marqueRef}
          className="whitespace-nowrap flex"
          style={{
            width: "200%",
            fontSize: "clamp(6rem, 14vw, 13rem)",
            fontWeight: 900,
            letterSpacing: "-0.03em",
            color: "rgba(17,120,100,0.035)",
            lineHeight: 1,
            userSelect: "none",
          }}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="mr-16">EXECUTIVE&nbsp;COMMITTEE&nbsp;·&nbsp;</span>
          ))}
        </div>
      </div>

      {/* ── Subtle grid overlay ───────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17,120,100,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(17,120,100,0.035) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          zIndex: 0,
        }}
      />

      {/* ── Radial accent blobs ───────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 rounded-full"
        style={{
          width: 480,
          height: 480,
          background: "radial-gradient(circle, rgba(17,120,100,0.07) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 rounded-full"
        style={{
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(var(--color-accent-rgb, 17,120,100),0.06) 0%, transparent 70%)",
        }}
      />

      {/* ══ Main content ═════════════════════════════════════════════════ */}
      <div className="container-custom relative" style={{ zIndex: 1 }}>

        {/* ── Section header ─────────────────────────────────────────── */}
        <div ref={headerRef} className="mb-20 max-w-2xl">

          {/* Eyebrow */}
          <div
            ref={eyebrowRef}
            className="flex items-center gap-3 mb-6"
          >
            <span
              className="ec-eyebrow-line block h-px bg-accent"
              style={{ width: 40, display: "block" }}
            />
            <span
              className="ec-eyebrow-label text-accent font-semibold"
              style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase" }}
            >
              Leadership
            </span>
          </div>

          {/* Title — each word in an overflow-hidden clip container */}
          <h2
            ref={titleLineRef}
            className="text-primary-dark leading-none"
            style={{
              fontSize: "clamp(2.6rem, 6.5vw, 5rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {titleWords.map((word, wi) => (
              <span
                key={wi}
                style={{ display: "block", overflow: "hidden", paddingBottom: "0.06em" }}
              >
                <span className="ec-word" style={{ display: "inline-block" }}>
                  {word}
                </span>
              </span>
            ))}
          </h2>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="text-gray-500 mt-5 leading-relaxed"
            style={{ fontSize: "clamp(0.875rem, 1.4vw, 1rem)", maxWidth: 420 }}
          >
            Guided by distinguished professionals committed to education,
            social reform and community upliftment.
          </p>

          {/* Animated ruler */}
          <div
            ref={rulerRef}
            className="mt-8"
            style={{
              height: 2,
              maxWidth: 280,
              background: "linear-gradient(90deg, var(--color-accent, #117864), rgba(17,120,100,0.12))",
              borderRadius: 2,
            }}
          />
        </div>

        {/* ── Committee Grid ─────────────────────────────────────────── */}
        <div
          ref={gridRef}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
            gap: "clamp(1rem, 2.5vw, 2rem)",
          }}
        >
          {executiveCommittee.map((member, index) => (
            <div
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => handleMouseLeave(index)}
              className="ec-card group"
              style={{
                transformStyle: "preserve-3d",
                willChange: "transform",
                cursor: "default",
              }}
            >
              {/* Portrait frame */}
              <div
                className="relative overflow-hidden"
                style={{
                  aspectRatio: "3 / 4",
                  borderRadius: 6,
                  background: "#e8e8e4",
                }}
              >
                {/* Curtain */}
                <div
                  className="ec-curtain absolute inset-0 z-30"
                  style={{ background: "var(--color-primary-dark, #1a2e2a)" }}
                />

                {/* Portrait */}
                <img
                  src={member.image}
                  alt={member.name}
                  className="ec-img absolute inset-0 w-full h-full object-cover object-top"
                />

                {/* Persistent scrim — name readable on any photo */}
                <div
                  className="absolute inset-0 z-10"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(10,22,20,0.72) 0%, rgba(10,22,20,0.12) 48%, transparent 70%)",
                  }}
                />

                {/* Interactive shine layer */}
                <div
                  className="ec-shine absolute inset-0 z-20 pointer-events-none"
                  style={{ opacity: 0 }}
                />

                {/* Shimmer sweep on reveal */}
                <div
                  className="ec-shimmer absolute inset-0 z-25 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.28) 50%, transparent 70%)",
                  }}
                />

                {/* Index tag — top-left */}
                <span
                  className="ec-index absolute top-3 left-3 z-20"
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    color: "rgba(255,255,255,0.55)",
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Bottom accent bar */}
                <div
                  className="ec-accent-bar absolute bottom-0 left-0 z-20"
                  style={{
                    height: 3,
                    width: "100%",
                    background: "var(--color-accent, #117864)",
                  }}
                />

                {/* Name & role — inside frame, bottom */}
                <div
                  className="ec-meta absolute bottom-0 left-0 right-0 z-20 pb-3 px-3"
                  style={{ overflow: "hidden" }}
                >
                  <div style={{ overflow: "hidden" }}>
                    <h3
                      className="ec-name text-white leading-tight"
                      style={{
                        fontSize: "clamp(0.8rem, 1.1vw, 0.9rem)",
                        fontWeight: 700,
                        margin: 0,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {member.name}
                    </h3>
                  </div>
                  <div style={{ overflow: "hidden", marginTop: 2 }}>
                    <p
                      className="ec-role"
                      style={{
                        fontSize: 10,
                        fontWeight: 500,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "rgba(255,255,255,0.62)",
                        margin: 0,
                      }}
                    >
                      {member.designation}
                    </p>
                  </div>
                </div>
              </div>

              {/* ── Below-frame strip: subtle hover line ─────────────── */}
              <div
                className="mt-3 flex items-center gap-2 overflow-hidden"
                style={{ height: 18 }}
              >
                <span
                  className="block flex-shrink-0 transition-all duration-500 group-hover:w-6"
                  style={{
                    height: 1,
                    width: 0,
                    background: "var(--color-accent, #117864)",
                    transitionProperty: "width",
                    transitionDuration: "420ms",
                    transitionTimingFunction: "cubic-bezier(0.25,0.46,0.45,0.94)",
                  }}
                />
                <span
                  className="text-primary-dark transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  View profile
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ── Footer tally ───────────────────────────────────────────── */}
        <div
          className="mt-16 flex items-center gap-5"
          style={{ borderTop: "1px solid rgba(17,120,100,0.12)", paddingTop: "1.5rem" }}
        >
          <span
            className="text-primary-dark"
            style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.35 }}
          >
            {executiveCommittee.length} Members
          </span>
          <span style={{ flex: 1, height: 1, background: "rgba(17,120,100,0.08)" }} />
          <span
            className="text-accent"
            style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase" }}
          >
            Est. Leadership
          </span>
        </div>
      </div>
    </section>
  );
}