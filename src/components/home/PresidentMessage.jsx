import React, { useRef, useEffect } from "react";
import { presidentMessage } from "../../data/siteData";

// ─── Design tokens ─────────────────────────────────────────────────────────
// Palette: warm off-white base, deep forest green primary, aged gold accent
// Signature: a full-bleed ink-stained quote column that overlaps the image
// and bleeds into the text area, binding both halves visually.

export default function PresidentMessage() {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);
  const frameBorderRef = useRef(null);
  const profileCardRef = useRef(null);
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const dividerRef = useRef(null);
  const quoteIconRef = useRef(null);
  const accentBarRef = useRef(null);
  const paragraphsRef = useRef([]);
  const blobOneRef = useRef(null);
  const blobTwoRef = useRef(null);
  const signatureRef = useRef(null);

  paragraphsRef.current = [];
  const addToParagraphs = (el) => {
    if (el && !paragraphsRef.current.includes(el)) {
      paragraphsRef.current.push(el);
    }
  };

  useEffect(() => {
    let ctx;

    const init = async () => {
      const gsapModule = await import("gsap");
      const scrollTriggerModule = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.default;
      const ScrollTrigger = scrollTriggerModule.default;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // ── 1. Background blob ambient drift ──────────────────────────────
        gsap.to(blobOneRef.current, {
          x: 40,
          y: -30,
          duration: 9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(blobTwoRef.current, {
          x: -30,
          y: 20,
          duration: 11,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 2,
        });

        // ── 2. Master section timeline ─────────────────────────────────────
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 20%",
            toggleActions: "play none none none",
          },
        });

        // Label + title stagger
        tl.fromTo(
          labelRef.current,
          { opacity: 0, y: 12, letterSpacing: "0.5em" },
          { opacity: 1, y: 0, letterSpacing: "0.25em", duration: 0.7, ease: "power2.out" },
          0
        );
        tl.fromTo(
          titleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          0.15
        );
        tl.fromTo(
          dividerRef.current,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.6, ease: "power2.inOut" },
          0.4
        );

        // ── 3. Image mask reveal ───────────────────────────────────────────
        tl.fromTo(
          imageWrapRef.current,
          { clipPath: "inset(100% 0 0 0)", opacity: 0 },
          { clipPath: "inset(0% 0 0 0)", opacity: 1, duration: 1.1, ease: "power4.inOut" },
          0.3
        );

        // ── 4. Frame border animated reveal ──────────────────────────────
        tl.fromTo(
          frameBorderRef.current,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" },
          0.7
        );

        // ── 5. Profile card upward reveal ─────────────────────────────────
        tl.fromTo(
          profileCardRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          0.85
        );

        // ── 6. Quote icon fade ─────────────────────────────────────────────
        tl.fromTo(
          quoteIconRef.current,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.4)" },
          0.6
        );

        // ── 7. Accent bar height reveal ───────────────────────────────────
        tl.fromTo(
          accentBarRef.current,
          { scaleY: 0, transformOrigin: "top center" },
          { scaleY: 1, duration: 0.8, ease: "power2.inOut" },
          0.7
        );

        // ── 8. Paragraph stagger ──────────────────────────────────────────
        tl.fromTo(
          paragraphsRef.current,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out",
          },
          0.75
        );

        // ── 9. Signature fade ─────────────────────────────────────────────
        tl.fromTo(
          signatureRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          1.4
        );

        // ── 10. Parallax scroll on image ──────────────────────────────────
        gsap.to(imageRef.current, {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        // ── 11. Hover interactions (image tilt) ───────────────────────────
        const imageContainer = imageWrapRef.current;
        if (imageContainer) {
          const handleMouseMove = (e) => {
            const rect = imageContainer.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            gsap.to(imageContainer, {
              rotateY: x * 6,
              rotateX: -y * 4,
              duration: 0.4,
              ease: "power1.out",
              transformPerspective: 800,
            });
          };
          const handleMouseLeave = () => {
            gsap.to(imageContainer, {
              rotateY: 0,
              rotateX: 0,
              duration: 0.6,
              ease: "elastic.out(1, 0.5)",
            });
          };
          imageContainer.addEventListener("mousemove", handleMouseMove);
          imageContainer.addEventListener("mouseleave", handleMouseLeave);

          return () => {
            imageContainer.removeEventListener("mousemove", handleMouseMove);
            imageContainer.removeEventListener("mouseleave", handleMouseLeave);
          };
        }
      }, sectionRef);
    };

    init();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="president-message"
      aria-labelledby="president-message-heading"
      className="relative w-full overflow-hidden bg-[#F7F5F0] py-20 lg:py-28 xl:py-32"
    >
      {/* ── Background blobs ──────────────────────────────────────────────── */}
      <div
        ref={blobOneRef}
        className="pointer-events-none absolute -top-24 -left-24 h-[480px] w-[480px] rounded-full bg-[#0D6B57]/5 blur-[100px]"
      />
      <div
        ref={blobTwoRef}
        className="pointer-events-none absolute -bottom-16 -right-16 h-[360px] w-[360px] rounded-full bg-[#C9A96E]/8 blur-[80px]"
      />
      {/* Fine grain texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          backgroundSize: "200px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 xl:px-12">

        {/* ── Section header ────────────────────────────────────────────────── */}
        <div className="mb-14 lg:mb-16 xl:mb-20">
          <p
            ref={labelRef}
            className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#0D6B57]/60"
          >
            Leadership & Vision
          </p>
          <div className="flex items-end gap-6">
            <h2
              id="president-message-heading"
              ref={titleRef}
              className="text-[32px] font-bold leading-[1.15] tracking-tight text-[#1A1A18] sm:text-[36px] lg:text-[44px] xl:text-[52px]"
            >
              President's
              <br />
              <span className="text-[#0D6B57]">Message</span>
            </h2>
            <div
              ref={dividerRef}
              className="mb-2 hidden h-[2px] flex-1 max-w-[120px] bg-gradient-to-r from-[#0D6B57] to-[#C9A96E] lg:block"
            />
          </div>
        </div>

        {/* ── Main 12-col grid ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0 xl:gap-0">

          {/* ── LEFT: Image + Profile ── col-span-4 ─────────────────────────── */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col items-center lg:items-start lg:pr-10 xl:pr-14">

            {/* Image block */}
            <div className="relative w-full max-w-[320px] lg:max-w-none">

              {/* Decorative offset frame */}
              <div
                ref={frameBorderRef}
                className="absolute -top-3 -right-3 bottom-8 -left-0 rounded-[4px] border border-[#0D6B57]/20 lg:-top-4 lg:-right-4"
                aria-hidden="true"
              />
              {/* Gold corner accent */}
              <div
                className="absolute -bottom-3 -left-3 h-10 w-10 border-b-2 border-l-2 border-[#C9A96E] lg:-bottom-4 lg:-left-4"
                aria-hidden="true"
              />

              {/* Portrait container */}
              <div
                ref={imageWrapRef}
                className="relative w-full overflow-hidden rounded-[6px]"
                style={{ aspectRatio: "3/4" }}
              >
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0D0F0C]/30 via-transparent to-transparent" />
                <img
                  ref={imageRef}
                  src={presidentMessage.image}
                  alt={`${presidentMessage.name}, President of Smart Foundation`}
                  className="h-[115%] w-full object-cover object-top"
                  style={{ willChange: "transform" }}
                />
              </div>

              {/* Glass profile card */}
              <div
                ref={profileCardRef}
                className="relative mx-4 -mt-12 lg:mx-0 z-20 rounded-[8px] border border-white/60 bg-white/90 px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-sm"
              >
                <div className="mb-3 h-[2px] w-8 rounded-full bg-[#0D6B57]" />
                <p className="text-[19px] font-bold leading-tight tracking-tight text-[#1A1A18]">
                  {presidentMessage.name}
                </p>
                <p className="mt-1 text-[13px] font-medium tracking-wide text-[#0D6B57]">
                  President, Smart Foundation
                </p>
                {/* Subtle credential bar */}
                <div className="mt-3 flex items-center gap-2 border-t border-[#E8E6E0] pt-3">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#C9A96E]" />
                  <span className="text-[11px] font-medium uppercase tracking-widest text-[#888880]">
                    Executive Leadership
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Message content ── col-span-8 ────────────────────────── */}
          <div className="lg:col-span-8 xl:col-span-8 relative flex flex-col justify-center lg:pl-10 xl:pl-14 lg:border-l lg:border-[#E0DDD7]">

            {/* Oversized background quote mark */}
            <div
              ref={quoteIconRef}
              className="pointer-events-none absolute -top-6 right-0 select-none font-serif text-[180px] leading-none text-[#0D6B57]/5 lg:text-[220px] xl:text-[260px]"
              aria-hidden="true"
            >
              &#8220;
            </div>

            {/* Accent bar + first paragraph block */}
            <div className="relative flex gap-5 sm:gap-6">
              {/* Animated left accent bar */}
              <div
                ref={accentBarRef}
                className="mt-1 hidden w-[3px] shrink-0 self-stretch rounded-full bg-gradient-to-b from-[#0D6B57] via-[#C9A96E] to-transparent sm:block"
                style={{ minHeight: "80px" }}
                aria-hidden="true"
              />

              {/* First paragraph — hero quote style */}
              <div className="relative z-10 min-w-0 flex-1">
                {presidentMessage.message.length > 0 && (
                  <p
                    ref={addToParagraphs}
                    className="mb-6 text-[18px] font-medium leading-[1.65] tracking-[0.005em] text-[#1A1A18] sm:text-[19px] lg:text-[20px]"
                    style={{ maxWidth: "70ch" }}
                  >
                    {presidentMessage.message[0]}
                  </p>
                )}
              </div>
            </div>

            {/* Remaining paragraphs */}
            <div
              className="relative z-10 space-y-5"
              style={{ maxWidth: "72ch" }}
            >
              {presidentMessage.message.slice(1).map((paragraph, idx) => (
                <p
                  key={idx + 1}
                  ref={addToParagraphs}
                  className="text-[15.5px] leading-[1.78] tracking-[0.008em] text-[#4A4A45] lg:text-[16px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Signature / closing mark */}
            <div
              ref={signatureRef}
              className="relative z-10 mt-10 flex items-center gap-4 border-t border-[#E0DDD7] pt-7"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-[13.5px] font-semibold tracking-tight text-[#1A1A18]">
                  {presidentMessage.name}
                </span>
                <span className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#0D6B57]/80">
                  President · Smart Foundation
                </span>
              </div>
              {/* Decorative flourish */}
              <div className="ml-auto flex items-center gap-2" aria-hidden="true">
                <div className="h-[1px] w-8 bg-[#C9A96E]/50" />
                <div className="h-1.5 w-1.5 rotate-45 bg-[#C9A96E]/60" />
                <div className="h-[1px] w-4 bg-[#C9A96E]/30" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}