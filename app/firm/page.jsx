/* eslint-disable react/prop-types */
"use client";
import React from 'react';
import Locations from '../../components/OurLocations';
import FirmHero from '../../components/firm/FirmHero';
import VisionMission from '../../components/firm/VisionMission';
import Tagline from '../../components/firm/Tagline';
import Journey from '../../components/firm/Journey';
import RouteBand from '../../components/firm/RouteBand';

const AboutUsIntro = () => {
  return (
    <section className="bg-custom-color1 font-satoshi">
      <FirmHero />
      <VisionMission />
      <Tagline />
      <Journey />
      <RouteBand />

      {/* Locations Section */}
      <div className="pt-40">
        <Locations />
      </div>
    </section>
  );
};

export default AboutUsIntro;
