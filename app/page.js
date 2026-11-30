"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import HeroSection from "../components/sections/HeroSection";
import AboutSection from "../components/sections/AboutSection";
import ValuesSection from "../components/sections/ValueSection";
import PracticeAreasSection from "../components/sections/OurPracticeAreas";

const TeamSection = dynamic(() => import("../components/sections/TeamSection"), { ssr: false });

export default function Home() {
  return (
    <main className="relative"> {/* ✅ This solves the issue */}
      <HeroSection />

      <AboutSection />

      <ValuesSection />

      <PracticeAreasSection />

      <Suspense fallback={<div className="text-center py-20 text-gray-500">Loading Team...</div>}>
        <TeamSection />
      </Suspense>
    </main>
  );
}
