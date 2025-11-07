
import React from 'react';
import { LogoIcon, TwitterIcon, LinkedinIcon, FacebookIcon } from './icons';
import { Page } from '../App';

type FooterProps = {
  onNavigate: (page: Page) => void;
};

const footerLinks = {
  Product: [
    { name: 'Features', page: 'Features' as Page },
    { name: 'Pricing', page: 'Pricing' as Page },
    { name: 'Integrations', page: 'Integrations' as Page },
    { name: 'Demo', page: 'Demo' as Page },
  ],
  Company: [
    { name: 'About Us', page: 'Help' as Page },
    { name: 'Partners', page: 'Partner' as Page },
    { name: 'Contact', page: 'Help' as Page },
    { name: 'Careers', page: 'Help' as Page },
  ],
  Resources: [
    { name: 'Docs', page: 'Help' as Page },
    { name: 'API Reference', page: 'Help' as Page },
    { name: 'Blog', page: 'Help' as Page },
    { name: 'Case Studies', page: 'Help' as Page },
  ],
  Legal: [
    { name: 'Privacy Policy', page: 'Help' as Page },
    { name: 'Terms of Service', page: 'Help' as Page },
    { name: 'Cookie Policy', page: 'Help' as Page },
  ],
};

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavigation = (e: React.MouseEvent, page: Page) => {
    e.preventDefault();
    onNavigate(page);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <a href="#" onClick={(e) => handleNavigation(e, 'Home')} className="flex items-center space-x-2">
              <LogoIcon className="h-8 w-auto text-[#138D7F]" />
              <span className="text-2xl font-bold text-slate-800">XYZ</span>
            </a>
            <p className="mt-4 text-slate-600 max-w-xs">
              The leading WhatsApp Marketing Platform for businesses to grow.
            </p>
            <div className="mt-6 flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gray-500"><TwitterIcon /></a>
              <a href="#" className="text-gray-400 hover:text-gray-500"><LinkedinIcon /></a>
              <a href="#" className="text-gray-400 hover:text-gray-500"><FacebookIcon /></a>
            </div>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">{category}</h3>
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a href="#" onClick={(e) => handleNavigation(e, link.page)} className="text-base text-slate-600 hover:text-slate-900">{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 border-t border-gray-200 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} XYZ Platform, Inc. All rights reserved.</p>
          <p className="mt-2">Made with 💚 for WhatsApp Marketing Enthusiasts</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
