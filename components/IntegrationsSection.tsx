
import React from 'react';
import { GoogleIcon, ShopifyIcon, WooCommerceIcon, ZapierIcon, ArrowRightIcon } from './icons';

const integrations = [
  { name: 'Google Sheets', icon: <GoogleIcon className="h-12 text-gray-500" /> },
  { name: 'Shopify', icon: <ShopifyIcon className="h-12 text-gray-500" /> },
  { name: 'WooCommerce', icon: <WooCommerceIcon className="h-16 text-gray-500" /> },
  { name: 'Zapier', icon: <ZapierIcon className="h-12 text-gray-500" /> },
  { name: 'Pabbly', text: 'Pabbly' },
  { name: 'Make', text: 'Make' },
  { name: 'API Access', text: 'API' },
];

const IntegrationsSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#FEFFFE]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900">Integrate with Your Favorite Tools</h2>
          <p className="mt-4 text-lg text-slate-600">
            Connect XYZ with the apps you already use to streamline your workflows and unlock even more automation possibilities.
          </p>
        </div>
        <div className="mt-16 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {integrations.map((integration, index) => (
                    <div key={index} className="flex items-center justify-center p-6 bg-gray-50 rounded-lg h-32 hover:bg-white hover:shadow-md transition-all">
                        {integration.icon ? integration.icon : <span className="text-2xl font-bold text-gray-500">{integration.text}</span>}
                    </div>
                ))}
                 <div className="flex items-center justify-center p-6 bg-gray-50 rounded-lg h-32 hover:bg-white hover:shadow-md transition-all text-center text-[#138D7F] font-semibold">
                    And many more...
                </div>
            </div>
        </div>
        <div className="mt-12 text-center">
            <a href="#" className="inline-flex items-center text-[#138D7F] font-semibold text-lg hover:underline">
                View Integration Docs <ArrowRightIcon className="ml-2 h-5 w-5" />
            </a>
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;
