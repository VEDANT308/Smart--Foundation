import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import visionImg from "../../assets/images/vision/vision-future.png";

gsap.registerPlugin(ScrollTrigger);

export default function VisionValues() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const orbRef = useRef(null);
  const cardRef = useRef(null);
  const beamRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=180%",
          scrub: 1.5,
          pin: true,
        },
      });

      // Background cinematic zoom
      tl.to(
        bgRef.current,
        {
          scale: 1.25,
          filter: "blur(2px)",
          duration: 2,
        },
        0
      );

      // Left poetry reveal
      tl.fromTo(
        leftRef.current.children,
        {
          y: 80,
          opacity: 0,
          filter: "blur(10px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.25,
          duration: 2,
        },
        0.4
      );

      // Right card reveal
      tl.fromTo(
        rightRef.current,
        {
          x: 120,
          opacity: 0,
          rotateY: 15,
        },
        {
          x: 0,
          opacity: 1,
          rotateY: 0,
          duration: 2,
        },
        0.8
      );

      // Floating orb motion
      gsap.to(orbRef.current, {
        rotate: 360,
        duration: 20,
        repeat: -1,
        ease: "none",
      });

      // Light beam animation
      gsap.to(beamRef.current, {
        x: 300,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Card breathing
      gsap.to(cardRef.current, {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const mouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = (y / rect.height - 0.5) * -12;
    const rotateY = (x / rect.width - 0.5) * 12;

    gsap.to(cardRef.current, {
      rotateX,
      rotateY,
      duration: 0.4,
    });
  };

  const resetMove = () => {
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
    });
  };

  const sanskritLines = [
    "यत्र सर्वे जीवाः समानभावेन दृष्टाः।",
    "न देशः निर्णायकः, न जन्मवर्णः,",
    "अपि तु आत्मगुणः प्रकाशकः।",
    "स एव पन्था यः सन्दर्शयति समत्वं।",
  ];

  return (
    <section
      ref={sectionRef}
      id="vision"
      className="relative h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 scale-110">
        <img
          src={visionImg}
          alt="Vision"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#063A35]/85" />
      </div>

      {/* Rotating premium orb */}
      <div
        ref={orbRef}
        className="absolute w-[700px] h-[700px] rounded-full blur-[140px] opacity-20 bg-gradient-to-r from-[#D4A64A] to-[#159A80] top-[-200px] left-[-200px]"
      />

      {/* Moving light beam */}
      <div
        ref={beamRef}
        className="absolute w-[300px] h-[900px] bg-white/5 blur-[100px] rotate-[25deg] left-[-100px]"
      />

      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="container-custom relative z-10 w-full">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mb-20"
        >
          <span className="text-[#D4A64A] uppercase tracking-[4px] text-sm font-bold">
            The Foundation
          </span>

          <h2 className="text-[42px] md:text-[68px] font-bold text-white mt-5 tracking-tight">
            Our Vision & Values
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-center max-w-[1300px] mx-auto">
          {/* Left */}
          <div ref={leftRef} className="space-y-8">
            {sanskritLines.map((line, i) => (
              <p
                key={i}
                className="text-[24px] lg:text-[30px] text-white leading-[1.8] font-medium tracking-wide"
              >
                {line}
              </p>
            ))}
          </div>

          {/* Right Card */}
          <div ref={rightRef}>
            <div
              ref={cardRef}
              onMouseMove={mouseMove}
              onMouseLeave={resetMove}
              className="relative p-10 rounded-[30px] overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(35px)",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 40px 120px rgba(0,0,0,0.35)",
              }}
            >
              {/* Glow follow */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />

              <h3 className="text-[#D4A64A] text-3xl font-bold mb-8">
                Meaning
              </h3>

              <div className="space-y-5 text-white/90 text-lg leading-[1.9] italic">
                <p>"Where all beings are beheld with the gaze of equality</p>
                <p>Neither land nor lineage nor caste decides their worth</p>
                <p>But the light of inner virtue reveals their truth.</p>
                <p>Such is the path that illumines true equality."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}