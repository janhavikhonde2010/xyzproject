
import React from 'react';
import { PlayCircleIcon, ZapIcon } from '../components/icons';

const DemoPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900">Watch XYZ in Action</h1>
          <p className="mt-4 text-lg text-slate-600">
            See for yourself how our platform can revolutionize your WhatsApp marketing. This 5-minute demo covers everything from creating campaigns to building chatbots.
          </p>
        </div>

        <div className="mt-12 max-w-4xl mx-auto">
          <div className="aspect-video bg-slate-800 rounded-2xl shadow-2xl flex items-center justify-center">
            {/* Placeholder for video player */}
            <div className="text-center text-white">
              <PlayCircleIcon className="h-24 w-24 text-white/50 mx-auto" />
              <p className="mt-4 font-semibold">Product Demo Video</p>
            </div>
          </div>
        </div>
        
        <div className="mt-16 text-center">
            <h2 className="text-3xl font-extrabold text-slate-800">Ready to Get Started?</h2>
            <p className="mt-2 text-lg text-slate-600 max-w-2xl mx-auto">
                Start your 14-day free trial today and experience the power of XYZ firsthand. No credit card required.
            </p>
            <div className="mt-8">
                <a href="#" className="inline-flex items-center justify-center bg-[#138D7F] text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                    Start Your Free Trial
                    <ZapIcon className="ml-2 h-5 w-5" />
                </a>
            </div>
        </div>

      </div>
    </div>
  );
};

export default DemoPage;
