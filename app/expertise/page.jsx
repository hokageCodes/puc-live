'use client';

import Image from 'next/image';
import expertiseData from '../../data/expertise';
import { practiceId } from '../../data/practiceId';
import ExpertiseHero from '../../components/expertise/ExpertiseHero';

// Convert expertiseData object to array
const practiceAreas = Object.entries(expertiseData).map(([key, value]) => ({
  id: practiceId(key),
  title: value.title,
  image: value.image,
  description: Array.isArray(value.description)
    ? value.description[0]
    : value.description,
  link: `/expertise/${practiceId(key)}`,
}));

export default function OurExpertise() {
  return (
    <>
    <ExpertiseHero />
    <div className="relative px-4 pt-16 md:px-10 md:pt-20 md:pb-32 mx-auto max-w-7xl">
      {/* Practice Areas List */}
      <div className="space-y-16">
        {practiceAreas.map((area, index) => (
          <div
            key={index}
            id={area.id}
            className="scroll-mt-28 flex flex-col md:flex-row gap-8 border-b border-gray-200 pb-12 group"
          >
            {/* Image */}
            <div className="md:w-1/3 w-full h-64 overflow-hidden rounded-lg shadow-md">
              <Image
                src={area.image}
                alt={area.title}
                width={600}
                height={400}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Text Content */}
            <div className="md:w-2/3 w-full space-y-4">
              <h2 className="text-3xl font-semibold text-[#01553d] group-hover:text-[#013d2e] transition-all">
                {area.title}
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed text-justify">
                {area.description}
              </p>
              {/* Optional CTA */}
              {/* <a href={area.link} className="inline-block mt-2 text-[#01553d] hover:underline font-medium">
                Learn more →
              </a> */}
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
