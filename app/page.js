"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import HeroSection from "../components/sections/HeroSection";
import AboutSection from "../components/sections/AboutSection";

const ValuesSection = dynamic(() => import("../components/sections/ValueSection"), { ssr: false });
const PracticeAreasSection = dynamic(() => import("../components/sections/OurPracticeAreas"), { ssr: false });
const TeamSection = dynamic(() => import("../components/sections/TeamSection"), { ssr: false });

export default function Home() {
  return (
    <main className="relative"> {/* ✅ This solves the issue */}
      <HeroSection />

      <AboutSection />

      <Suspense fallback={<div className="text-center py-20 text-gray-500">Loading Values...</div>}>
        <ValuesSection />
      </Suspense>

      <Suspense fallback={<div className="text-center py-20 text-gray-500">Loading Practice Areas...</div>}>
        <PracticeAreasSection />
      </Suspense>

      <Suspense fallback={<div className="text-center py-20 text-gray-500">Loading Team...</div>}>
        <TeamSection />
      </Suspense>
    </main>
  );
}
