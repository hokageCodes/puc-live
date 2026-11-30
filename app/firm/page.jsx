/* eslint-disable react/prop-types */
"use client";
import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import TimelineSection from '../../components/TimelineSection';
import Locations from '../../components/OurLocations';
import FirmHero from '../../components/firm/FirmHero';

const AboutUsIntro = () => {
  return (
    <section className="bg-custom-color1 font-satoshi">
      <FirmHero />
      <div className="max-w-7xl px-2 pb-8 pt-8 mx-auto text-black">

        {/* Firm Image */}
        <div className="mb-8">
          <React.Suspense fallback={<Skeleton height={500} width="100%" />}>
            <img
              src="/assets/img/firm.webp"
              alt="About Us"
              className="object-cover w-full h-[500px] rounded-lg"
            />
          </React.Suspense>
        </div>

        {/* Vision and Mission Section */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
  <div className="bg-white shadow-md rounded-xl p-6">
    <h2 className="text-2xl md:text-3xl font-bold text-[#01553d] mb-2">Our Vision</h2>
    <p className="text-lg leading-relaxed text-black">
      Our vision is to be the foremost legal firm in Africa.
    </p>
  </div>

  <div className="bg-white shadow-md rounded-xl p-6">
    <h2 className="text-2xl md:text-3xl font-bold text-[#01553d] mb-2">Our Mission</h2>
    <p className="text-lg leading-relaxed text-black">
      To contribute to societal growth through unparalleled legal services.
    </p>
  </div>
</div>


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
