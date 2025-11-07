
import React from 'react';
import { MailIcon, SearchIcon } from '../components/icons';

const HelpPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900">How can we help?</h1>
          <p className="mt-4 text-lg text-slate-600">
            Find answers in our knowledge base, or get in touch with our support team.
          </p>
          <div className="mt-8 max-w-lg mx-auto">
            <div className="relative">
              <input 
                type="search" 
                placeholder="Search our documentation..." 
                className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-[#138D7F] focus:border-transparent transition text-lg" 
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <SearchIcon className="h-6 w-6 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-lg text-center flex flex-col items-center">
                <img src="/icons/document.png" alt="Knowledge Base" className="h-20 w-20" />
                <h2 className="mt-4 text-2xl font-bold text-slate-800">Knowledge Base</h2>
                <p className="mt-2 text-slate-600">Explore our comprehensive guides and tutorials to get the most out of XYZ.</p>
                <a href="#" className="mt-4 inline-block font-semibold text-[#138D7F] hover:underline">Go to Docs &rarr;</a>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg text-center flex flex-col items-center">
                <div className="h-20 w-20 flex items-center justify-center">
                  <MailIcon className="h-12 w-12 text-[#138D7F]" />
                </div>
                <h2 className="mt-4 text-2xl font-bold text-slate-800">Email Support</h2>
                <p className="mt-2 text-slate-600">Prefer email? Send us a message and we'll get back to you within 24 hours.</p>
                <a href="mailto:support@xyz.com" className="mt-4 inline-block font-semibold text-[#138D7F] hover:underline">support@xyz.com</a>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg text-center flex flex-col items-center">
                <img src="/icons/chat-happy.png" alt="WhatsApp Chat" className="h-20 w-20" />
                <h2 className="mt-4 text-2xl font-bold text-slate-800">WhatsApp Chat</h2>
                <p className="mt-2 text-slate-600">Chat with our support team directly on WhatsApp for a quick response.</p>
                <a href="#" className="mt-4 inline-block font-semibold text-[#138D7F] hover:underline">Start a Chat &rarr;</a>
            </div>
        </div>

        {/* Contact Form */}
        <div className="mt-20 max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
          <h2 className="text-3xl font-bold text-slate-800 text-center">Send Us a Message</h2>
          <form className="mt-8 space-y-4">
            <div>
              <label htmlFor="contact-name" className="text-sm font-semibold text-slate-700">Full Name</label>
              <input type="text" id="contact-name" className="mt-1 block w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-[#138D7F] focus:border-transparent transition" required />
            </div>
            <div>
              <label htmlFor="contact-email" className="text-sm font-semibold text-slate-700">Email Address</label>
              <input type="email" id="contact-email" className="mt-1 block w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-[#138D7F] focus:border-transparent transition" required />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-semibold text-slate-700">Message</label>
              <textarea id="message" rows={4} className="mt-1 block w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-[#138D7F] focus:border-transparent transition" required></textarea>
            </div>
            <div className="pt-2">
              <button type="submit" className="w-full bg-[#138D7F] text-white px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all shadow-md">Send Message</button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default HelpPage;