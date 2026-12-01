/* eslint-disable react/prop-types */
"use client";
import React from 'react';
import TimelineSection from '../../components/TimelineSection';
import Locations from '../../components/OurLocations';
import FirmHero from '../../components/firm/FirmHero';
import VisionMission from '../../components/firm/VisionMission';
import Tagline from '../../components/firm/Tagline';

const AboutUsIntro = () => {
  return (
    <section className="bg-custom-color1 font-satoshi">
      <FirmHero />
      <VisionMission />
      <Tagline />
      <div className="max-w-7xl px-2 pb-8 pt-8 mx-auto text-black">

        {/* Timeline Section */}
        <TimelineSection />
      </div>

      {/* Locations Section */}
      <Locations />
    </section>
  );
};

export default AboutUsIntro;
