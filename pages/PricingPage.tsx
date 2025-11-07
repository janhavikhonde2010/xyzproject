
import React, { useState } from 'react';
import { CheckCircleIcon } from '../components/icons';

const PricingPage: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = {
    monthly: [
      {
        name: 'Basic',
        price: '$49',
        period: '/month',
        description: 'Perfect for startups and small businesses getting started.',
        features: ['1,000 Contacts', 'Bulk Messaging', 'Basic Chatbot', 'Email Support'],
        cta: 'Choose Basic',
      },
      {
        name: 'Enterprise',
        price: '$99',
        period: '/month',
        description: 'For growing businesses that need more power and automation.',
        features: ['10,000 Contacts', 'Advanced Chatbot', 'AI Agent', 'Shared Inbox', 'Priority Support'],
        cta: 'Choose Enterprise',
        popular: true,
      },
      {
        name: 'Concierge',
        price: 'Custom',
        period: '',
        description: 'Done-for-you service for agencies and large-scale operations.',
        features: ['Unlimited Contacts', 'Campaign Management', 'Custom Integrations', 'Dedicated Account Manager'],
        cta: 'Contact Sales',
      },
    ],
    yearly: [
      {
        name: 'Basic',
        price: '$490',
        period: '/year',
        description: 'Perfect for startups and small businesses getting started.',
        features: ['1,000 Contacts', 'Bulk Messaging', 'Basic Chatbot', 'Email Support'],
        cta: 'Choose Basic',
      },
      {
        name: 'Enterprise',
        price: '$990',
        period: '/year',
        description: 'For growing businesses that need more power and automation.',
        features: ['10,000 Contacts', 'Advanced Chatbot', 'AI Agent', 'Shared Inbox', 'Priority Support'],
        cta: 'Choose Enterprise',
        popular: true,
      },
      {
        name: 'Concierge',
        price: 'Custom',
        period: '',
        description: 'Done-for-you service for agencies and large-scale operations.',
        features: ['Unlimited Contacts', 'Campaign Management', 'Custom Integrations', 'Dedicated Account Manager'],
        cta: 'Contact Sales',
      },
    ]
  };

  const faqs = [
    {
      question: 'Can I change my plan later?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time from your account dashboard. Prorated charges or credits will be applied automatically.'
    },
    {
      question: 'What is your refund policy?',
      answer: 'We offer a 14-day money-back guarantee on all our plans. If you\'re not satisfied for any reason, just contact support within 14 days of your purchase for a full refund.'
    },
    {
      question: 'Is there a discount for yearly billing?',
      answer: 'Absolutely! You get 2 months free when you choose to pay for a year upfront. That\'s a saving of over 16% compared to paying monthly.'
    }
  ];

  return (
    <div className="pt-24 pb-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900">Find the Perfect Plan</h1>
          <p className="mt-4 text-lg text-slate-600">
            Start for free, then grow with us. All plans include our core features and world-class support.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="relative flex items-center p-1 bg-gray-200 rounded-full">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`relative w-28 py-2 text-sm font-semibold transition-colors rounded-full ${billingCycle === 'monthly' ? 'text-slate-800' : 'text-slate-500'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`relative w-28 py-2 text-sm font-semibold transition-colors rounded-full ${billingCycle === 'yearly' ? 'text-slate-800' : 'text-slate-500'}`}
            >
              Yearly
            </button>
            <div
              className="absolute top-1 h-10 w-28 bg-white rounded-full shadow-md transition-transform duration-300"
              style={{ transform: `translateX(${billingCycle === 'monthly' ? '0' : '100%'})` }}
            />
             <span className="absolute -top-2 -right-10 transform -rotate-12 bg-yellow-300 text-yellow-800 text-xs font-bold px-2 py-1 rounded-full">Save 16%</span>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:items-start">
          {plans[billingCycle].map(plan => (
            <div key={plan.name} className={`relative bg-white border rounded-2xl p-8 shadow-lg ${plan.popular ? 'border-2 border-[#138D7F]' : 'border-gray-200'}`}>
              {plan.popular && <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-[#138D7F] text-white text-sm font-semibold px-4 py-1 rounded-full">Most Popular</div>}
              <h3 className="text-2xl font-bold text-slate-800">{plan.name}</h3>
              <p className="mt-2 text-slate-500">{plan.description}</p>
              <div className="mt-6">
                <span className="text-5xl font-extrabold text-slate-900">{plan.price}</span>
                <span className="text-lg font-medium text-slate-500">{plan.period}</span>
              </div>
              <a href="#" className={`mt-6 block w-full text-center py-3 px-6 rounded-lg font-semibold transition-colors ${plan.popular ? 'bg-[#138D7F] text-white hover:bg-opacity-90' : 'bg-gray-100 text-slate-700 hover:bg-gray-200'}`}>{plan.cta}</a>
              <ul className="mt-8 space-y-4">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-center">
                    <CheckCircleIcon className="h-5 w-5 text-green-500" />
                    <span className="ml-3 text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* FAQ Section */}
        <div className="mt-24 max-w-4xl mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-900 text-center">Frequently Asked Questions</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-semibold text-lg text-slate-800">{faq.question}</h3>
                <p className="mt-2 text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
