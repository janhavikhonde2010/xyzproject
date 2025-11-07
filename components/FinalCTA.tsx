
import React from 'react';
import { ZapIcon } from './icons';

const FinalCTA: React.FC = () => {
  return (
    <section className="bg-[#CDF7CA]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Ready to Grow Your Business?
          </h2>
          <p className="mt-5 text-lg md:text-xl text-slate-600">
            Join thousands of smart businesses who are using XYZ to build stronger customer relationships and drive revenue on WhatsApp.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#" className="w-full sm:w-auto flex items-center justify-center bg-[#138D7F] text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Start Your 14-Day Free Trial
              <ZapIcon className="ml-2 h-5 w-5" />
            </a>
            <a href="#" className="w-full sm:w-auto flex items-center justify-center bg-white text-slate-700 px-8 py-3.5 rounded-lg font-semibold hover:bg-gray-50 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Book a Demo
            </a>
          </div>
          <p className="mt-6 text-sm text-slate-500">
            No credit card required. Cancel anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
