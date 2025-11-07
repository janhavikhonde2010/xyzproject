
import React from 'react';
import { UsersIcon, LinkIcon, CheckCircleIcon } from '../components/icons';

const PartnerPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900">Partner with XYZ</h1>
          <p className="mt-4 text-lg text-slate-600">
            Join our partner ecosystem to grow your business, earn revenue, and help your clients succeed with WhatsApp marketing.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-8 items-start">
          {/* Partner Program */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
            <div className="flex items-center space-x-4">
              <UsersIcon className="h-10 w-10 text-[#138D7F]" />
              <h2 className="text-3xl font-bold text-slate-800">Agency Partner Program</h2>
            </div>
            <p className="mt-4 text-slate-600">Designed for agencies and technology partners who wish to resell or integrate XYZ into their offerings.</p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-start"><CheckCircleIcon className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" /><span className="ml-2">Unlock special partner pricing and revenue sharing.</span></li>
              <li className="flex items-start"><CheckCircleIcon className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" /><span className="ml-2">Receive dedicated support and technical training.</span></li>
              <li className="flex items-start"><CheckCircleIcon className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" /><span className="ml-2">Access co-marketing resources and get listed in our partner directory.</span></li>
            </ul>
          </div>

          {/* Affiliate Program */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
            <div className="flex items-center space-x-4">
              <LinkIcon className="h-10 w-10 text-[#138D7F]" />
              <h2 className="text-3xl font-bold text-slate-800">Become an Affiliate</h2>
            </div>
            <p className="mt-4 text-slate-600">Earn a recurring commission by referring new clients to XYZ. Perfect for bloggers, influencers, and consultants.</p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-start"><CheckCircleIcon className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" /><span className="ml-2">Earn up to 30% recurring commission on every referral.</span></li>
              <li className="flex items-start"><CheckCircleIcon className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" /><span className="ml-2">Get access to a personal dashboard to track clicks, conversions, and payouts.</span></li>
              <li className="flex items-start"><CheckCircleIcon className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" /><span className="ml-2">Use our library of promotional materials to get started quickly.</span></li>
            </ul>
          </div>
        </div>

        {/* Application Form */}
        <div className="mt-20 max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
          <h2 className="text-3xl font-bold text-slate-800 text-center">Apply to Become a Partner</h2>
          <p className="mt-2 text-center text-slate-500">Fill out the form below and our partnership team will get in touch with you.</p>
          <form className="mt-8 space-y-4">
            <div>
              <label htmlFor="name" className="text-sm font-semibold text-slate-700">Full Name</label>
              <input type="text" id="name" className="mt-1 block w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-[#138D7F] focus:border-transparent transition" required />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-semibold text-slate-700">Work Email</label>
              <input type="email" id="email" className="mt-1 block w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-[#138D7F] focus:border-transparent transition" required />
            </div>
             <div>
              <label htmlFor="company" className="text-sm font-semibold text-slate-700">Company Name</label>
              <input type="text" id="company" className="mt-1 block w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-[#138D7F] focus:border-transparent transition" />
            </div>
            <div>
              <label htmlFor="program" className="text-sm font-semibold text-slate-700">Which program are you interested in?</label>
              <select id="program" className="mt-1 block w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-[#138D7F] focus:border-transparent transition bg-white">
                <option>Agency Partner Program</option>
                <option>Affiliate Program</option>
              </select>
            </div>
            <div className="pt-2">
              <button type="submit" className="w-full bg-[#138D7F] text-white px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all shadow-md">Submit Application</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PartnerPage;
