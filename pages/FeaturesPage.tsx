
import React from 'react';

const features = [
  {
    iconUrl: '/icons/broadcast.png',
    title: 'Bulk WhatsApp Broadcast',
    description: 'Reach thousands of customers instantly with personalized broadcast campaigns. Upload your contact lists, use message templates with variables, schedule your campaigns, and track real-time delivery and read receipts to measure your impact.',
    mainImageUrl: 'https://picsum.photos/seed/broadcast/600/400'
  },
  {
    iconUrl: '/icons/ai-bot.png',
    title: 'Drag-and-Drop Chatbot Builder',
    description: 'Build sophisticated, automated chat flows without writing a single line of code. Our intuitive visual builder lets you create chatbots that can qualify leads, answer FAQs, take appointments, and guide users through processes 24/7.',
    mainImageUrl: '/icons/chatbot-builder-ui.png'
  },
  {
    iconUrl: '/icons/ai-bot.png',
    title: 'Conversational AI Agent',
    description: 'Go beyond simple chatbots with an intelligent AI agent. Train it on your own data—documents, website content, and knowledge bases—to provide contextual, human-like responses to complex customer queries, dramatically reducing the load on your support team.',
    mainImageUrl: 'https://picsum.photos/seed/ai/600/400'
  },
  {
    iconUrl: '/icons/payments.png',
    title: 'WhatsApp Payments',
    description: 'Turn conversations into conversions by collecting payments directly within WhatsApp. Integrate with popular gateways like Stripe and PayPal to send payment links and confirm transactions, creating a seamless checkout experience for your customers.',
    mainImageUrl: 'https://picsum.photos/seed/payments/600/400'
  },
  {
    iconUrl: '/icons/inbox.png',
    title: 'Shared Team Inbox',
    description: 'Manage all your customer conversations from one centralized inbox. Assign chats to team members, leave private notes, use canned responses, and track team performance to ensure fast and consistent customer support.',
    mainImageUrl: 'https://picsum.photos/seed/inbox/600/400'
  },
  {
    iconUrl: '/icons/store-add.png',
    title: 'Interactive WhatsApp Catalog',
    description: 'Showcase your products and services with rich media catalogs inside WhatsApp. Allow customers to browse items, view prices, and add products to their cart without ever leaving the chat, boosting sales and engagement.',
    mainImageUrl: 'https://picsum.photos/seed/catalog/600/400'
  },
  {
    iconUrl: '/icons/form.png',
    title: 'WhatsApp Forms',
    description: 'Capture valuable customer information and feedback with native WhatsApp forms. Create forms to collect lead data, conduct surveys, or register users for events. Responses are automatically saved and can be synced with your CRM.',
    mainImageUrl: 'https://picsum.photos/seed/forms/600/400'
  },
  {
    iconUrl: '/icons/click-to-chat.png',
    title: 'Click-to-WhatsApp Ads',
    description: 'Drive high-quality leads directly from your social media ads. Launch campaigns on Facebook and Instagram that, when clicked, open a pre-filled WhatsApp conversation, making it effortless for customers to connect with you.',
    mainImageUrl: 'https://picsum.photos/seed/ads/600/400'
  }
];

const FeaturesPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900">A Powerhouse of Features</h1>
          <p className="mt-4 text-lg text-slate-600">
            Explore the comprehensive suite of tools designed to elevate your WhatsApp marketing and communication strategy.
          </p>
        </div>

        <div className="mt-20 space-y-20">
          {features.map((feature, index) => (
            <div key={feature.title} className="grid lg:grid-cols-2 gap-12 items-center">
              <div className={`lg:col-span-1 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="inline-flex items-center space-x-3">
                  <img src={feature.iconUrl} alt="" className="h-16 w-16" />
                  <h2 className="text-3xl font-bold text-slate-800">{feature.title}</h2>
                </div>
                <p className="mt-4 text-slate-600 text-lg">{feature.description}</p>
              </div>
              <div className={`lg:col-span-1 ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                <img src={feature.mainImageUrl} alt={feature.title} className="rounded-2xl shadow-xl w-full h-auto object-cover"/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;