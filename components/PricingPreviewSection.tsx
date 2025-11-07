
import React from 'react';

const PricingPreviewSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#CEF7CB]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 lg:p-16 text-center">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900">
            Transparent Pricing for Businesses of All Sizes
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            No hidden fees, no complex tiers. Just simple, straightforward plans that scale with your business's needs.
          </p>
          <div className="mt-8">
            <a href="#" className="inline-block bg-[#138D7F] text-white px-10 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              View Pricing Plans
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingPreviewSection;
