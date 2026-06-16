import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import educationImg from "../../assets/images/about/about-education.png";
import communityImg from "../../assets/images/about/about-community.png";
import aboutMainImg from "../../assets/images/about.png";
import visionImg from "../../assets/images/vision.png";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    tag: "OUR MISSION",
    heading: "Education, Skill Cultivation & Social Emancipation",
    text: "Smart Foundation stands as a distinguished vanguard in the non-profit ecosystem, unwavering in its commitment to the upliftment of communities through the triad of education, skill cultivation, and social emancipation.",
  },
  {
    tag: "OUR IDEALS",
    heading: "Serving, Caring, and Reforming Communities",
    text: "Embodying the ideals of Serving, Caring and Reforming, the Foundation has, over the past 21 years, indelibly touched the lives of over 30,000 students across multiple states of India.",
  },
  {
    tag: "OUR METHODOLOGY",
    heading: "Intellectually Rigorous & Empathetic Diagnostics",
    text: "With an intellectually rigorous yet empathetic approach, we deploy psychometric diagnostics, career cartography and life-skills orientation to decode the unique aptitudes, cognitive proclivities, and behavioural nuances of young minds.",
  },
  {
    tag: "OUR IMPACT",
    heading: "Awakening Latent Potential & Architecting Futures",
    text: "These bespoke interventions, harmonized with the tenets of the National Education Policy 2020, seek not merely to educate — but to awaken potential, fortify mental well-being and architect pathways to a more equitable and enlightened society.",
  }
];

export default function About() {
  const containerRef = useRef(null);
  const pinContentRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    // Media query: Only run ScrollTrigger pinning on desktop (lg viewports, width >= 1024px)
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    let ctx;

    const initScrollTrigger = () => {
      if (ctx) ctx.revert();

      ctx = gsap.context(() => {
        // 1. Initial State Setup
        gsap.set(".step-text-block", { opacity: 0, pointerEvents: "none" });
        gsap.set(".step-text-0", { opacity: 1, pointerEvents: "auto" });
        gsap.set(".step-text-0 .story-word", { y: "0%", opacity: 1 });

        // Initial state for image cards.
        // NOTE: No blur is ever applied to any card — depth is conveyed purely
        // via scale / position / opacity so cards always render crisp.
        gsap.set(".card-1", {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          opacity: 1,
          zIndex: 40
        });
        gsap.set(".card-2", {
          x: 260,
          y: 0,
          rotation: -3,
          scale: 0.95,
          opacity: 0,
          zIndex: 30
        });
        gsap.set(".card-3", {
          x: 260,
          y: 0,
          rotation: 3,
          scale: 0.95,
          opacity: 0,
          zIndex: 20
        });
        gsap.set(".card-4", {
          x: 260,
          y: 0,
          rotation: -2,
          scale: 0.95,
          opacity: 0,
          zIndex: 10
        });

        // Only the ACTIVE card's bottom label bar is visible. Background
        // (pushed-back) cards hide their label so only the image shows.
        gsap.set(".card-label-1", { opacity: 1 });
        gsap.set(".card-label-2", { opacity: 0 });
        gsap.set(".card-label-3", { opacity: 0 });
        gsap.set(".card-label-4", { opacity: 0 });

        // 2. Create the main timeline linked to scroll
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=400%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          }
        });

        // --- STEP 2: Card 2 enters (becomes active), Card 1 pushes back, Text 1 -> Text 2 ---
        tl.call(() => setActiveStep(1), null, "step2")
          .to(".step-text-0 .story-word", { y: "-105%", opacity: 0, stagger: 0.008, duration: 0.4 }, "step2")
          .to(".step-text-0", { opacity: 0, duration: 0.3 }, "step2+=0.1")
          // Card 1 pushes back (stays sharp, just shrinks/dims slightly)
          .to(".card-1", {
            scale: 0.93,
            y: -30,
            rotation: 4,
            opacity: 0.85,
            duration: 0.6,
            ease: "power2.inOut"
          }, "step2")
          // Card 2 becomes the top-most card, then animates in with a slight
          // tilt to the RIGHT so it doesn't sit perfectly straight
          .set(".card-2", { zIndex: 50 }, "step2")
          .fromTo(".card-2 .card-image", { scale: 1.15 }, { scale: 1, duration: 0.8, ease: "power2.out" }, "step2")
          .to(".card-2", {
            opacity: 1,
            x: 0,
            rotation: 3,
            scale: 1,
            duration: 0.6,
            ease: "power2.out"
          }, "step2")
          // Hide outgoing card's label, show incoming card's label
          .to(".card-label-1", { opacity: 0, duration: 0.3 }, "step2")
          .to(".card-label-2", { opacity: 1, duration: 0.3 }, "step2+=0.3")
          // Text 2 enters at the SAME time as the card
          .to(".step-text-1", { opacity: 1, pointerEvents: "auto", duration: 0.2 }, "step2")
          .to(".step-text-1 .story-word", { y: "0%", opacity: 1, stagger: 0.01, duration: 0.5 }, "step2");

        // --- STEP 3: Card 3 enters (becomes active), Card 2 pushes back, Card 1 pushes further back, Text 2 -> Text 3 ---
        tl.call(() => setActiveStep(2), null, "step3")
          .to(".step-text-1 .story-word", { y: "-105%", opacity: 0, stagger: 0.008, duration: 0.4 }, "step3")
          .to(".step-text-1", { opacity: 0, duration: 0.3 }, "step3+=0.1")
          // Card 2 pushes back
          .to(".card-2", {
            scale: 0.93,
            y: -30,
            rotation: -4,
            opacity: 0.85,
            duration: 0.6,
            ease: "power2.inOut"
          }, "step3")
          // Card 1 pushes deeper back
          .to(".card-1", {
            scale: 0.86,
            y: -60,
            rotation: 8,
            opacity: 0.6,
            duration: 0.6,
            ease: "power2.inOut"
          }, "step3")
          // Card 3 becomes the top-most card, then animates in with a slight
          // tilt to the LEFT (alternating from card 2's right tilt)
          .set(".card-3", { zIndex: 50 }, "step3")
          .fromTo(".card-3 .card-image", { scale: 1.15 }, { scale: 1, duration: 0.8, ease: "power2.out" }, "step3")
          .to(".card-3", {
            opacity: 1,
            x: 0,
            rotation: -3,
            scale: 1,
            duration: 0.6,
            ease: "power2.out"
          }, "step3")
          // Hide outgoing card's label, show incoming card's label
          .to(".card-label-2", { opacity: 0, duration: 0.3 }, "step3")
          .to(".card-label-3", { opacity: 1, duration: 0.3 }, "step3+=0.3")
          // Text 3 enters at the SAME time as the card
          .to(".step-text-2", { opacity: 1, pointerEvents: "auto", duration: 0.2 }, "step3")
          .to(".step-text-2 .story-word", { y: "0%", opacity: 1, stagger: 0.01, duration: 0.5 }, "step3");

        // --- STEP 4: Card 4 enters (becomes active), Card 3 pushes back, Cards 2 & 1 push further, Text 3 -> Text 4 ---
        tl.call(() => setActiveStep(3), null, "step4")
          .to(".step-text-2 .story-word", { y: "-105%", opacity: 0, stagger: 0.008, duration: 0.4 }, "step4")
          .to(".step-text-2", { opacity: 0, duration: 0.3 }, "step4+=0.1")
          // Card 3 pushes back
          .to(".card-3", {
            scale: 0.93,
            y: -30,
            rotation: 4,
            opacity: 0.85,
            duration: 0.6,
            ease: "power2.inOut"
          }, "step4")
          // Card 2 pushes deeper back
          .to(".card-2", {
            scale: 0.86,
            y: -60,
            rotation: -8,
            opacity: 0.6,
            duration: 0.6,
            ease: "power2.inOut"
          }, "step4")
          // Card 1 pushes even deeper back
          .to(".card-1", {
            scale: 0.80,
            y: -90,
            rotation: 12,
            opacity: 0.4,
            duration: 0.6,
            ease: "power2.inOut"
          }, "step4")
          // Card 4 becomes the top-most card, then animates in with a slight
          // tilt to the RIGHT (alternating from card 3's left tilt)
          .set(".card-4", { zIndex: 50 }, "step4")
          .fromTo(".card-4 .card-image", { scale: 1.15 }, { scale: 1, duration: 0.8, ease: "power2.out" }, "step4")
          .to(".card-4", {
            opacity: 1,
            x: 0,
            rotation: 4,
            scale: 1,
            duration: 0.6,
            ease: "power2.out"
          }, "step4")
          // Hide outgoing card's label, show incoming card's label
          .to(".card-label-3", { opacity: 0, duration: 0.3 }, "step4")
          .to(".card-label-4", { opacity: 1, duration: 0.3 }, "step4+=0.3")
          // Text 4 enters at the SAME time as the card
          .to(".step-text-3", { opacity: 1, pointerEvents: "auto", duration: 0.2 }, "step4")
          .to(".step-text-3 .story-word", { y: "0%", opacity: 1, stagger: 0.01, duration: 0.5 }, "step4")
          .to(".text-gradient-shimmer", { backgroundPosition: "-200% center", duration: 0.8 }, "step4+=0.2");

        // --- STEP 5: Final composition forms (cards arrange into a beautiful staggered spread, all sharp) ---
        // Reset z-index back to a clean stacking order so the spread doesn't
        // leave an old "active" card awkwardly on top of the others.
        tl.call(() => setActiveStep(4), null, "step5")
          .set(".card-1", { zIndex: 10 }, "step5")
          .set(".card-2", { zIndex: 20 }, "step5")
          .set(".card-3", { zIndex: 30 }, "step5")
          .set(".card-4", { zIndex: 40 }, "step5")
          // All cards are now separated and visible side-by-side, so bring
          // back every label bar
          .to(".card-label-1, .card-label-2, .card-label-3, .card-label-4", {
            opacity: 1,
            duration: 0.4
          }, "step5")
          .to(".card-1", {
            x: -180,
            y: -40,
            scale: 0.90,
            rotation: -6,
            opacity: 1,
            duration: 0.8,
            ease: "power3.inOut"
          }, "step5")
          .to(".card-2", {
            x: -60,
            y: 30,
            scale: 0.93,
            rotation: 2,
            opacity: 1,
            duration: 0.8,
            ease: "power3.inOut"
          }, "step5")
          .to(".card-3", {
            x: 60,
            y: -20,
            scale: 0.96,
            rotation: -3,
            opacity: 1,
            duration: 0.8,
            ease: "power3.inOut"
          }, "step5")
          .to(".card-4", {
            x: 180,
            y: 40,
            scale: 1.0,
            rotation: 5,
            opacity: 1,
            duration: 0.8,
            ease: "power3.inOut"
          }, "step5");

        // Animate floating background blobs on scroll
        tl.to(".blob-1", { x: 80, y: -60, scale: 1.15, duration: 3, ease: "none" }, 0)
          .to(".blob-2", { x: -80, y: 40, scale: 1.2, duration: 3, ease: "none" }, 0);

      }, containerRef);
    };

    if (mediaQuery.matches) {
      initScrollTrigger();
    }

    // Handle viewport resize: trigger ScrollTrigger re-init if screen hits desktop breakpoint
    const handleResize = (e) => {
      if (e.matches) {
        initScrollTrigger();
      } else {
        if (ctx) {
          ctx.revert();
          ctx = null;
        }
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full overflow-hidden bg-gradient-to-b from-cream via-white to-cream border-b border-border/40"
    >
      {/* CSS styles scoped inside About section for custom animation effects */}
      <style>{`
        .story-word {
          display: inline-block;
          will-change: transform, opacity;
        }
        .text-gradient-shimmer {
          background: linear-gradient(90deg, #117864 0%, #F6C445 40%, #117864 80%, #117864 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-position: 0% center;
        }
        .glass-card-wrapper {
          position: absolute;
          width: 100%;
          height: 100%;
          will-change: transform, opacity;
          backface-visibility: hidden;
          transform-style: preserve-3d;
        }
      `}</style>

      {/* Floating background premium organic blobs */}
      <div className="absolute top-[15%] left-[5%] w-[350px] h-[350px] bg-primary-light/10 rounded-full blur-[90px] pointer-events-none blob-1" />
      <div className="absolute bottom-[20%] right-[5%] w-[450px] h-[450px] bg-accent/8 rounded-full blur-[110px] pointer-events-none blob-2" />

      {/* Decorative dot pattern */}
      <div className="absolute top-12 right-12 grid grid-cols-5 gap-2 opacity-20 z-0">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="w-1 h-1 bg-primary rounded-full" />
        ))}
      </div>

      <div
        ref={pinContentRef}
        className="container-custom relative z-10 w-full min-h-screen flex items-center py-20 lg:py-0"
      >
        {/* DESKTOP PINNED STORYTELLING GRID (lg and above) */}
        <div className="hidden lg:grid grid-cols-12 gap-12 xl:gap-20 items-center w-full min-h-[80vh]">

          {/* LEFT COLUMN: Dynamic Stories */}
          <div className="col-span-6 relative h-[450px] xl:h-[500px] flex items-center">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className={`step-text-block step-text-${idx} absolute inset-0 flex flex-col justify-center`}
              >
                {/* Accent Tag */}
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-primary-dark/8 text-primary-dark font-semibold text-xs tracking-wider uppercase mb-5 w-fit border border-primary-dark/10 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  {step.tag}
                </div>

                {/* Subtitle / Animated Heading */}
                <h3 className="text-3xl xl:text-4xl font-bold text-primary-dark leading-tight mb-6 tracking-tight">
                  {idx === 3 ? (
                    <span className="text-gradient-shimmer">{step.heading}</span>
                  ) : (
                    step.heading
                  )}
                </h3>

                {/* Paragraph Stagger Word Mask Reveal */}
                <div className="text-gray-600 text-base xl:text-lg leading-[1.8] font-light space-y-4">
                  <p className="story-paragraph">
                    {step.text.split(" ").map((word, wIdx) => (
                      <span key={wIdx} className="inline-block overflow-hidden mr-1.5 py-0.5">
                        <span className="story-word inline-block translate-y-[110%] opacity-0">
                          {word}
                        </span>
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT COLUMN: Stacked Floating Cards */}
          <div className="col-span-6 relative h-[520px] xl:h-[580px] flex items-center justify-center">
            {/* Step progress indicator */}
            <div className="absolute -left-2 xl:-left-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-50">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeStep
                      ? "w-2.5 h-8 bg-accent"
                      : "w-2.5 h-2.5 bg-primary-dark/15"
                  }`}
                />
              ))}
            </div>

            <div className="relative w-[340px] xl:w-[380px] aspect-[4/5] h-full flex items-center justify-center">

              {/* Card 1 Wrapper (Education) */}
              <div className="glass-card-wrapper card-1">
                <motion.div
                  whileHover={{ y: -12, scale: 1.03, rotate: 1, boxShadow: "0 25px 45px -12px rgba(17, 120, 100, 0.2)" }}
                  transition={{ type: "spring", stiffness: 350, damping: 22 }}
                  className="w-full h-full p-3 bg-white/40 backdrop-blur-md rounded-[32px] border border-white/50 shadow-xl flex flex-col justify-between"
                >
                  <div className="w-full aspect-[4/5] rounded-[24px] overflow-hidden relative group">
                    <img
                      src={educationImg}
                      alt="Education Initiatives"
                      className="card-image w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="card-label-1 px-4 py-3.5 flex justify-between items-center text-primary-dark font-semibold text-xs tracking-wider">
                    <span>EDUCATION INITIATIVES</span>
                    <span className="opacity-60">01</span>
                  </div>
                </motion.div>
              </div>

              {/* Card 2 Wrapper (Community) */}
              <div className="glass-card-wrapper card-2">
                <motion.div
                  whileHover={{ y: -12, scale: 1.03, rotate: 1, boxShadow: "0 25px 45px -12px rgba(17, 120, 100, 0.2)" }}
                  transition={{ type: "spring", stiffness: 350, damping: 22 }}
                  className="w-full h-full p-3 bg-white/40 backdrop-blur-md rounded-[32px] border border-white/50 shadow-xl flex flex-col justify-between"
                >
                  <div className="w-full aspect-[4/5] rounded-[24px] overflow-hidden relative group">
                    <img
                      src={communityImg}
                      alt="Community Outreach"
                      className="card-image w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="card-label-2 px-4 py-3.5 flex justify-between items-center text-primary-dark font-semibold text-xs tracking-wider">
                    <span>COMMUNITY OUTREACH</span>
                    <span className="opacity-60">02</span>
                  </div>
                </motion.div>
              </div>

              {/* Card 3 Wrapper (Overall Smart Foundation) */}
              <div className="glass-card-wrapper card-3">
                <motion.div
                  whileHover={{ y: -12, scale: 1.03, rotate: 1, boxShadow: "0 25px 45px -12px rgba(17, 120, 100, 0.2)" }}
                  transition={{ type: "spring", stiffness: 350, damping: 22 }}
                  className="w-full h-full p-3 bg-white/40 backdrop-blur-md rounded-[32px] border border-white/50 shadow-xl flex flex-col justify-between"
                >
                  <div className="w-full aspect-[4/5] rounded-[24px] overflow-hidden relative group">
                    <img
                      src={aboutMainImg}
                      alt="Transformative Reforms"
                      className="card-image w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="card-label-3 px-4 py-3.5 flex justify-between items-center text-primary-dark font-semibold text-xs tracking-wider">
                    <span>TRANSFORMATIVE REFORMS</span>
                    <span className="opacity-60">03</span>
                  </div>
                </motion.div>
              </div>

              {/* Card 4 Wrapper (Vision) */}
              <div className="glass-card-wrapper card-4">
                <motion.div
                  whileHover={{ y: -12, scale: 1.03, rotate: 1, boxShadow: "0 25px 45px -12px rgba(17, 120, 100, 0.2)" }}
                  transition={{ type: "spring", stiffness: 350, damping: 22 }}
                  className="w-full h-full p-3 bg-white/40 backdrop-blur-md rounded-[32px] border border-white/50 shadow-xl flex flex-col justify-between"
                >
                  <div className="w-full aspect-[4/5] rounded-[24px] overflow-hidden relative group">
                    <img
                      src={visionImg}
                      alt="Awakening Potential"
                      className="card-image w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="card-label-4 px-4 py-3.5 flex justify-between items-center text-primary-dark font-semibold text-xs tracking-wider">
                    <span>AWAKENING POTENTIAL</span>
                    <span className="opacity-60">04</span>
                  </div>
                </motion.div>
              </div>

            </div>
          </div>

        </div>

        {/* MOBILE & TABLET LAYOUT (lg:hidden, scrolls naturally) */}
        <div className="lg:hidden w-full flex flex-col space-y-16">
          <div className="text-center max-w-2xl mx-auto mb-4">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-primary-dark/8 text-primary-dark font-semibold text-xs tracking-wider uppercase mb-4 w-fit border border-primary-dark/10 shadow-sm mx-auto">
              <span className="w-2 h-2 rounded-full bg-accent" />
              About Us
            </div>
            <h2 className="text-3xl font-bold text-primary-dark tracking-tight">
              About Smart Foundation
            </h2>
          </div>

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="flex flex-col gap-6 w-full max-w-xl mx-auto"
            >
              <div className="flex flex-col gap-3">
                <div className="text-accent font-bold text-xs tracking-wider uppercase">
                  {step.tag}
                </div>
                <h3 className="text-2xl font-bold text-primary-dark tracking-tight">
                  {idx === 3 ? (
                    <span className="text-gradient-shimmer">{step.heading}</span>
                  ) : (
                    step.heading
                  )}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed font-light">
                  {step.text}
                </p>
              </div>

              {/* Mobile Card Graphic */}
              <div className="w-full p-2.5 bg-white/40 backdrop-blur-md rounded-[24px] border border-white/50 shadow-md">
                <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden">
                  <img
                    src={idx === 0 ? educationImg : idx === 1 ? communityImg : idx === 2 ? aboutMainImg : visionImg}
                    alt={step.tag}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}