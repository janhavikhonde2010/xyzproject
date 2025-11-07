
import React from 'react';

const features = [
  {
    iconUrl: '/icons/broadcast.png',
    title: 'Bulk Broadcasting',
    description: 'Send personalized WhatsApp messages to thousands of customers at once with our powerful broadcasting tool.'
  },
  {
    iconUrl: '/icons/ai-bot.png',
    title: 'Chatbot Builder',
    description: 'Create no-code AI-powered chatbots to automate customer support, qualify leads, and handle FAQs 24/7.'
  },
  {
    iconUrl: '/icons/inbox.png',
    title: 'Shared Inbox',
    description: 'Collaborate with your team to manage customer conversations from a single, unified WhatsApp inbox.'
  },
  {
    iconUrl: '/icons/customer-support.png',
    title: 'Customer Support',
    description: 'Provide real-time support and manage service tickets directly through WhatsApp.'
  },
  {
    iconUrl: '/icons/payments.png',
    title: 'WhatsApp Payments',
    description: 'Accept payments securely from your customers right inside the WhatsApp chat window, powered by Stripe.'
  },
  {
    iconUrl: '/icons/form.png',
    title: 'Forms & Surveys',
    description: 'Collect valuable customer feedback and data directly within WhatsApp using interactive forms and surveys.'
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#CDF7CA]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto opacity-0 animate-slide-in-up">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900">Everything You Need to Succeed</h2>
          <p className="mt-4 text-lg text-slate-600">
            XYZ provides a complete suite of tools to supercharge your WhatsApp marketing efforts, from initial contact to final conversion.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2 opacity-0 animate-slide-in-up flex flex-col items-center text-center" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="w-24 h-24 mb-4">
                <img src={feature.iconUrl} alt={`${feature.title} icon`} className="w-full h-full object-contain" />
              </div>
              <h3 className="mt-2 text-xl font-bold text-slate-800">{feature.title}</h3>
              <p className="mt-2 text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;