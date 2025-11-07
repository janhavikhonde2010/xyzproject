
import React, { useState, useEffect } from 'react';
import { PlayCircleIcon, ZapIcon, GoogleIcon, ShopifyIcon, WooCommerceIcon, ZapierIcon } from './icons';

const Hero: React.FC = () => {
  const dynamicWords = ['Marketing', 'Automation', 'Sales', 'Support'];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex(prevIndex => (prevIndex + 1) % dynamicWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight opacity-0 animate-slide-in-up">
              The Ultimate WhatsApp <br/>
              <span className="relative inline-block min-w-[220px] text-left">
                <span key={dynamicWords[wordIndex]} className="animate-fade-in text-[#138D7F]">
                  {dynamicWords[wordIndex]}
                </span>
                <span className="absolute bottom-0 left-0 w-full h-1.5 bg-[#138D7F] transform -skew-y-2"></span>
              </span>
               Platform
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-lg mx-auto lg:mx-0 opacity-0 animate-slide-in-up delay-200">
              Engage your customers, automate conversations, and drive sales with the most intuitive WhatsApp marketing tool built for growing businesses.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 opacity-0 animate-slide-in-up delay-400">
              <a href="#" className="w-full sm:w-auto flex items-center justify-center bg-[#138D7F] text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                Get Started Free
                <ZapIcon className="ml-2 h-5 w-5" />
              </a>
              <a href="#" className="w-full sm:w-auto flex items-center justify-center text-slate-700 font-semibold hover:text-[#138D7F] transition-colors">
                <PlayCircleIcon className="mr-2 h-8 w-8 text-[#138D7F]" />
                Watch Demo
              </a>
            </div>
             <div className="mt-8 bg-white/70 p-4 rounded-lg shadow-sm max-w-md mx-auto lg:mx-0 backdrop-blur-sm border border-white opacity-0 animate-slide-in-up delay-600">
                <p className="text-sm font-semibold text-slate-600 mb-2">Sign up for early access:</p>
                <form className="flex flex-col sm:flex-row gap-2">
                    <input type="email" placeholder="Enter your email" className="flex-grow px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-[#138D7F] focus:border-transparent transition" required />
                    <button type="submit" className="bg-slate-800 text-white px-5 py-2 rounded-md font-semibold hover:bg-slate-700 transition-colors">Request Access</button>
                </form>
            </div>
          </div>
          <div className="lg:col-span-6 mt-12 lg:mt-0 opacity-0 animate-scale-in delay-300">
            <img 
                src="https://storage.googleapis.com/aistudio-hosting/3120155099859231744/w-3840_q-75_398a8559051877c8e874917b1ed92c01.webp" 
                alt="XYZ Platform Dashboard" 
                className="rounded-2xl shadow-2xl transform lg:rotate-3 transition-all hover:rotate-0 hover:scale-105 duration-500 w-full"
            />
          </div>
        </div>
        
        <div className="mt-20 lg:mt-32 opacity-0 animate-fade-in delay-800">
          <p className="text-center text-sm font-semibold text-slate-500 tracking-wider uppercase">
            Trusted by over 10,000+ companies worldwide
          </p>
          <div className="mt-6 flex flex-wrap justify-center items-center gap-x-8 gap-y-4 md:gap-x-12">
            <GoogleIcon className="h-8 text-gray-400 hover:text-gray-600 transition" />
            <ShopifyIcon className="h-8 text-gray-400 hover:text-gray-600 transition" />
            <WooCommerceIcon className="h-10 text-gray-400 hover:text-gray-600 transition" />
            <ZapierIcon className="h-8 text-gray-400 hover:text-gray-600 transition" />
            <div className="font-bold text-2xl text-gray-400 hover:text-gray-600 transition">Pabbly</div>
             <div className="font-bold text-2xl text-gray-400 hover:text-gray-600 transition">Make</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
