
import React from 'react';
import { ArrowRightIcon } from '../components/icons';

const teamSolutions = [
  {
    iconUrl: '/icons/broadcast.png',
    title: 'XYZ for Marketing',
    description: 'Launch engaging campaigns, send personalized promotions, and nurture leads with automated sequences. Track real-time analytics to optimize your marketing ROI.'
  },
  {
    iconUrl: '/icons/partnership.png',
    title: 'XYZ for Sales',
    description: 'Accelerate your sales cycle by automating follow-ups, sending quotes, and closing deals directly in WhatsApp. Integrate with your CRM for seamless lead management.'
  },
  {
    iconUrl: '/icons/customer-support.png',
    title: 'XYZ for Support',
    description: 'Provide instant, 24/7 customer support with AI-powered chatbots. Route complex queries to live agents in a shared inbox for efficient resolution and improved customer satisfaction.'
  }
];

const industrySolutions = [
  {
    iconUrl: '/icons/company.png',
    title: 'Marketing Agencies',
    description: 'Manage multiple client accounts from a single dashboard. Offer WhatsApp marketing as a service and provide detailed performance reports to your clients.'
  },
  {
    iconUrl: '/icons/document.png',
    title: 'Education',
    description: 'Automate admissions inquiries, send fee reminders, and share important announcements with students and parents. Improve engagement and streamline communication.'
  },
  {
    iconUrl: '/icons/assistance.png',
    title: 'Healthcare',
    description: 'Simplify patient communication by sending appointment reminders, sharing lab reports securely, and managing follow-ups, all while maintaining HIPAA compliance.'
  },
  {
    iconUrl: '/icons/store-add.png',
    title: 'E-commerce',
    description: 'Boost sales with abandoned cart recovery campaigns, order confirmations, and shipping updates. Provide personalized support and recommendations to increase customer loyalty.'
  }
];


const SolutionsPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900">Tailored Solutions for Your Business</h1>
          <p className="mt-4 text-lg text-slate-600">
            Discover how XYZ empowers teams and industries to achieve their goals through the power of WhatsApp.
          </p>
        </div>

        {/* Solutions by Team */}
        <div className="mt-20">
          <h2 className="text-3xl font-extrabold text-slate-900 text-center">Solutions by Team</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {teamSolutions.map((solution) => (
              <div key={solution.title} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
                <img src={solution.iconUrl} alt={`${solution.title} icon`} className="h-20 w-20" />
                <h3 className="mt-4 text-xl font-bold text-slate-800">{solution.title}</h3>
                <p className="mt-2 text-slate-600">{solution.description}</p>
                 <a href="#" className="inline-flex items-center mt-4 text-[#138D7F] font-semibold hover:underline">
                    Learn More <ArrowRightIcon className="ml-1 h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Solutions by Industry */}
        <div className="mt-24">
          <h2 className="text-3xl font-extrabold text-slate-900 text-center">Solutions by Industry</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
             {industrySolutions.map((solution) => (
              <div key={solution.title} className="bg-gray-50 p-8 rounded-xl text-center hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col items-center">
                 <div className="w-20 h-20 mb-4">
                  <img src={solution.iconUrl} alt={`${solution.title} icon`} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">{solution.title}</h3>
                <p className="mt-2 text-slate-600 text-sm">{solution.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionsPage;