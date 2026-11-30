/* eslint-disable react/prop-types */
"use client";
import React from 'react';
import TimelineSection from '../../components/TimelineSection';
import Locations from '../../components/OurLocations';
import FirmHero from '../../components/firm/FirmHero';
import VisionMission from '../../components/firm/VisionMission';

const AboutUsIntro = () => {
  return (
    <section className="bg-custom-color1 font-satoshi">
      <FirmHero />
      <VisionMission />
      <div className="max-w-7xl px-2 pb-8 pt-8 mx-auto text-black">

        {/* Tagline Parallax Section */}
        <div className="relative h-screen overflow-hidden">
          {/* Background Image Layer */}
          <div
            className="absolute inset-0 bg-[url('/assets/img/Contact3.webp')] bg-cover bg-center"
            style={{ backgroundAttachment: 'fixed', zIndex: 1 }}
          ></div>

          {/* Overlay with dark tint (optional) */}
          <div className="absolute inset-0 bg-black/40 z-10"></div>

          {/* Text Content */}
          <div className="relative z-20 flex items-center justify-center h-full px-4">
            <h2 className="text-white text-center text-3xl md:text-5xl lg:text-7xl font-bold max-w-4xl">
              A law firm built on trust, expertise, and results.
            </h2>
          </div>
        </div>


        {/* Timeline Section */}
        <TimelineSection />
      </div>

      {/* Locations Section */}
      <Locations />
    </section>
  );
};

export default AboutUsIntro;
