
import React from 'react';
import { ZapIcon, ShuffleIcon, ShoppingCartIcon, StoreIcon, WalletIcon, Share2Icon, CodeIcon, TerminalSquareIcon, SheetIcon, GridIcon } from '../components/icons';

const integrations = [
  { name: 'Zapier', description: 'Connect XYZ with 5,000+ apps.', icon: <ZapIcon /> },
  { name: 'Make (Integromat)', description: 'Design advanced visual automations.', icon: <ShuffleIcon /> },
  { name: 'WooCommerce', description: 'Automate order updates for your store.', icon: <ShoppingCartIcon /> },
  { name: 'Shopify', description: 'Sync your Shopify store for notifications.', icon: <StoreIcon /> },
  { name: 'WhatsApp Commerce', description: 'Enable full commerce operations.', icon: <WalletIcon /> },
  { name: 'Pabbly Connect', description: 'Build workflows without code.', icon: <Share2Icon /> },
  { name: 'N8N', description: 'Link with self-hosted automation flows.', icon: <CodeIcon /> },
  { name: 'API Integration', description: 'Build custom apps with our open API.', icon: <TerminalSquareIcon /> },
  { name: 'Google Sheets', description: 'Sync contact data and message logs.', icon: <SheetIcon /> },
];

const IntegrationsPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900">Connect Your Favorite Tools</h1>
          <p className="mt-4 text-lg text-slate-600">
            Supercharge your workflow by integrating XYZ with the applications you use every day.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {integrations.map((integration) => (
            <div key={integration.name} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2 flex flex-col">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center bg-gray-100 rounded-lg text-gray-500">
                  {integration.icon}
                </div>
                <h2 className="text-xl font-bold text-slate-800">{integration.name}</h2>
              </div>
              <p className="mt-4 text-slate-600 flex-grow">{integration.description}</p>
              <div className="mt-6">
                 <a href="#" className="font-semibold text-[#138D7F] hover:underline">View Integration Docs &rarr;</a>
              </div>
            </div>
          ))}
          <div className="bg-gray-50 p-6 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-center">
            <GridIcon className="h-10 w-10 text-gray-400"/>
            <h2 className="mt-4 text-xl font-bold text-slate-800">And many more</h2>
            <p className="mt-2 text-slate-600">We are constantly adding new integrations to our platform.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntegrationsPage;
