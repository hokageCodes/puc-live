'use client';

import CareersHero from '../../components/careers/CareersHero';
import CareerRoles from '../../components/careers/CareerRoles';

const CareersPage = () => {
  return (
    <div className="min-h-screen">
      <CareersHero />

      <CareerRoles />

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-2 py-16">
        {/* CTA Section */}
        <section className="bg-[#01553d] text-white text-center py-12 px-2 rounded-lg">
          <h2 className="text-3xl md:text-4xl font-semibold">Let us Work Together</h2>
          <p className="mt-4 text-md md:text-xl max-w-xl mx-auto text-center">
            Whether you are a fresher or an experienced professional, explore PUC for
            opportunities to grow, learn, and lead.
          </p>
          <button
            className="mt-6 bg-[#fff] border text-[#01553d] font-semibold py-4 px-6 
              hover:bg-transparent hover:text-white transition duration-300 rounded-lg"
          >
            <a href="/job-openings">See Job Openings</a>
          </button>
        </section>
      </div>
    </div>
  );
};

export default CareersPage;
