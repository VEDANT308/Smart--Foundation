import React from "react";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import ExecutiveCommittee from "../components/home/ExecutiveCommittee";
import PresidentMessage from "../components/home/PresidentMessage";
import GuidingPrinciples from "../components/home/GuidingPrinciples";
import VisionValues from "../components/home/VisionValues";
import ImpactStats from "../components/home/ImpactStats";
import Certifications from "../components/home/Certifications";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ExecutiveCommittee />
      <PresidentMessage />
      <GuidingPrinciples />
      <VisionValues />
      <ImpactStats />
      <Certifications />
    </>
  );
}
