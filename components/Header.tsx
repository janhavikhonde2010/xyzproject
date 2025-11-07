
import React, { useState, Fragment } from 'react';
import {
  LogoIcon, MenuIcon, XIcon, ChevronDownIcon,
  // Pricing
  PackageIcon, BuildingIcon, UserCheckIcon,
  // Features
  SendIcon, BotIcon, CpuIcon, CreditCardIcon, InboxIcon, BookOpenIcon, FileTextIcon, MousePointerClickIcon,
  // Solutions
  MegaphoneIcon, TrendingUpIcon, LifeBuoyIcon, BriefcaseIcon, BookMarkedIcon, HeartPulseIcon, ShoppingCartIcon,
  // Partner
  UsersIcon, LinkIcon,
  // Integrations
  ZapIcon, ShuffleIcon, StoreIcon, WalletIcon, Share2Icon, CodeIcon, TerminalSquareIcon, SheetIcon, GridIcon,
  // Help
  HelpCircleIcon
} from './icons';
import { Page } from '../App';

type NavItem = {
  name: string;
  page: Page;
  menu?: {
    type: 'list' | 'grid' | 'columns' | 'grid-small-icons';
    items: any[];
  };
  href?: string; // For direct links
};

const navConfig: NavItem[] = [
  {
    name: 'Pricing',
    page: 'Pricing',
    menu: {
      type: 'list',
      items: [
        { name: 'Basic Plans', description: 'For small businesses starting with WhatsApp marketing.', page: 'Pricing', icon: <PackageIcon /> },
        { name: 'Enterprise Plans', description: 'For large teams needing advanced tools and higher limits.', page: 'Pricing', icon: <BuildingIcon /> },
        { name: 'Concierge Service', description: 'A "done-for-you" service for lead generation and campaigns.', page: 'Pricing', icon: <UserCheckIcon /> },
      ],
    },
  },
  {
    name: 'Features',
    page: 'Features',
    menu: {
      type: 'grid',
      items: [
        { name: 'Bulk WhatsApp Broadcast', description: 'Reach thousands instantly.', page: 'Features', icon: <SendIcon /> },
        { name: 'WhatsApp Chatbot', description: 'Build automated chat flows.', page: 'Features', icon: <BotIcon /> },
        { name: 'AI Agent', description: 'Create intelligent AI agents.', page: 'Features', icon: <CpuIcon /> },
        { name: 'WhatsApp Payments', description: 'Collect payments in-chat.', page: 'Features', icon: <CreditCardIcon /> },
        { name: 'Shared Inbox', description: 'Manage messages in a centralized inbox.', page: 'Features', icon: <InboxIcon /> },
        { name: 'WhatsApp Catalog', description: 'Showcase your products or services.', page: 'Features', icon: <BookOpenIcon /> },
        { name: 'WhatsApp Forms', description: 'Create lead generation forms.', page: 'Features', icon: <FileTextIcon /> },
        { name: 'Click-to-WhatsApp Ads', description: 'Launch ad campaigns.', page: 'Features', icon: <MousePointerClickIcon /> },
      ],
    },
  },
  {
    name: 'Solutions',
    page: 'Solutions',
    menu: {
      type: 'columns',
      items: [
        {
          title: 'Teams',
          links: [
            { name: 'XYZ for Marketing', description: 'Launch campaigns and connect with audiences.', page: 'Solutions/Marketing', icon: <MegaphoneIcon /> },
            { name: 'XYZ for Sales', description: 'Track leads and close deals faster.', page: 'Solutions/Sales', icon: <TrendingUpIcon /> },
            { name: 'XYZ for Support', description: 'Automate support with chatbots.', page: 'Solutions/Support', icon: <LifeBuoyIcon /> },
          ]
        },
        {
          title: 'Industries',
          links: [
            { name: 'Marketing Agencies', description: 'Run client campaigns at scale.', page: 'Solutions/Agencies', icon: <BriefcaseIcon /> },
            { name: 'Education', description: 'Automate student communication.', page: 'Solutions/Education', icon: <BookMarkedIcon /> },
            { name: 'Healthcare', description: 'Manage appointments and reminders.', page: 'Solutions/Healthcare', icon: <HeartPulseIcon /> },
            { name: 'E-commerce', description: 'Automate order and shipping alerts.', page: 'Solutions/Ecommerce', icon: <ShoppingCartIcon /> },
          ]
        }
      ],
    },
  },
  {
    name: 'Partner',
    page: 'Partner',
    menu: {
      type: 'list',
      items: [
        { name: 'Apply for Partner Account', description: 'Unlock special pricing and co-marketing benefits.', page: 'Partner/Apply', icon: <UsersIcon /> },
        { name: 'Become an Affiliate', description: 'Earn commissions by referring new clients.', page: 'Partner/Affiliate', icon: <LinkIcon /> },
      ],
    },
  },
  {
    name: 'Integrations',
    page: 'Integrations',
    menu: {
      type: 'grid-small-icons',
      items: [
        { name: 'Zapier', page: 'Integrations', icon: <ZapIcon /> },
        { name: 'Make', page: 'Integrations', icon: <ShuffleIcon /> },
        { name: 'WooCommerce', page: 'Integrations', icon: <ShoppingCartIcon /> },
        { name: 'Shopify', page: 'Integrations', icon: <StoreIcon /> },
        { name: 'WhatsApp Commerce', page: 'Integrations', icon: <WalletIcon /> },
        { name: 'Pabbly', page: 'Integrations', icon: <Share2Icon /> },
        { name: 'N8N', page: 'Integrations', icon: <CodeIcon /> },
        { name: 'API Integration', page: 'Integrations', icon: <TerminalSquareIcon /> },
        { name: 'Google Sheets', page: 'Integrations', icon: <SheetIcon /> },
        { name: 'View All Integrations', page: 'Integrations/All', icon: <GridIcon /> },
      ],
    },
  },
  {
    name: 'Help',
    page: 'Help',
  },
];

type HeaderProps = {
  onNavigate: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(null);
  
  const handleNavigation = (e: React.MouseEvent, page: Page) => {
    e.preventDefault();
    onNavigate(page);
    setIsMobileMenuOpen(false); // Close mobile menu on navigation
    setActiveMenu(null); // Close desktop menu on navigation
  };

  const handleMouseEnter = (menuName: string) => {
    setActiveMenu(menuName);
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

  const toggleMobileSubmenu = (menuName: string) => {
    setOpenMobileSubmenu(openMobileSubmenu === menuName ? null : menuName);
  };

  const activeMenuItem = navConfig.find(item => item.name === activeMenu);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm" onMouseLeave={handleMouseLeave}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#" onClick={(e) => handleNavigation(e, 'Home')} className="flex items-center space-x-2">
              <LogoIcon className="h-8 w-auto text-[#138D7F]" />
              <span className="text-2xl font-bold text-slate-800">XYZ</span>
            </a>
          </div>
          
          <nav className="hidden lg:flex lg:space-x-2" >
            {navConfig.map((item) => (
              <div key={item.name} onMouseEnter={() => handleMouseEnter(item.name)} className="py-7">
                {item.menu ? (
                  <button onClick={(e) => handleNavigation(e, item.page)} className="flex items-center text-slate-600 hover:text-[#138D7F] font-medium transition-colors px-3 py-2 rounded-md focus:outline-none" aria-haspopup="true" aria-expanded={activeMenu === item.name}>
                    {item.name}
                    <ChevronDownIcon className="ml-1 h-4 w-4" />
                  </button>
                ) : (
                   <a href="#" onClick={(e) => handleNavigation(e, item.page)} className="flex items-center text-slate-600 hover:text-[#138D7F] font-medium transition-colors px-3 py-2 rounded-md">
                    {item.name}
                  </a>
                )}
              </div>
            ))}
          </nav>
          
          <div className="hidden lg:flex items-center space-x-4">
            <a href="#" onClick={(e) => handleNavigation(e, 'Demo')} className="bg-[#D3F8D0] text-slate-800 px-5 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-all shadow-sm hover:shadow-lg transform hover:-translate-y-0.5">
              Watch Demo
            </a>
            <a href="#" onClick={(e) => handleNavigation(e, 'SignUp')} className="bg-[#138D7F] text-white px-5 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-all shadow-sm hover:shadow-lg transform hover:-translate-y-0.5">
              Sign Up
            </a>
          </div>

          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Open menu" aria-expanded={isMobileMenuOpen}>
              {isMobileMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mega Menu */}
      <div 
        className={`absolute top-full left-0 right-0 bg-white shadow-lg transition-all duration-300 ease-in-out ${activeMenu && activeMenuItem?.menu ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        style={{ transform: activeMenu && activeMenuItem?.menu ? 'translateY(0)' : 'translateY(-10px)' }}
        >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {activeMenuItem?.menu?.type === 'list' && (
                <div className="grid gap-4 max-w-sm">
                    {activeMenuItem.menu.items.map((subItem: any) => (
                        <a key={subItem.name} href="#" onClick={(e) => handleNavigation(e, subItem.page)} className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-[#D3F8D0] rounded-lg text-[#138D7F]">{subItem.icon}</div>
                            <div className="ml-4">
                                <p className="font-semibold text-slate-800">{subItem.name}</p>
                                <p className="text-sm text-slate-500">{subItem.description}</p>
                            </div>
                        </a>
                    ))}
                </div>
            )}
            {activeMenuItem?.menu?.type === 'grid' && (
                <div className="grid grid-cols-4 gap-x-6 gap-y-4">
                    {activeMenuItem.menu.items.map((subItem: any) => (
                        <a key={subItem.name} href="#" onClick={(e) => handleNavigation(e, subItem.page)} className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-[#D3F8D0] rounded-lg text-[#138D7F]">{subItem.icon}</div>
                            <div className="ml-4">
                                <p className="font-semibold text-slate-800">{subItem.name}</p>
                                <p className="text-sm text-slate-500">{subItem.description}</p>
                            </div>
                        </a>
                    ))}
                </div>
            )}
            {activeMenuItem?.menu?.type === 'columns' && (
                <div className="grid lg:grid-cols-2 gap-8">
                    {activeMenuItem.menu.items.map((column: any) => (
                        <div key={column.title}>
                            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">{column.title}</h3>
                            <div className="grid gap-4">
                                {column.links.map((subItem: any) => (
                                     <a key={subItem.name} href="#" onClick={(e) => handleNavigation(e, subItem.page)} className="flex items-start p-3 -m-3 rounded-lg hover:bg-gray-50 transition-colors">
                                        <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-[#D3F8D0] rounded-lg text-[#138D7F]">{subItem.icon}</div>
                                        <div className="ml-4">
                                            <p className="font-semibold text-slate-800">{subItem.name}</p>
                                            <p className="text-sm text-slate-500">{subItem.description}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {activeMenuItem?.menu?.type === 'grid-small-icons' && (
                <div className="grid grid-cols-5 gap-4">
                     {activeMenuItem.menu.items.map((subItem: any) => (
                        <a key={subItem.name} href="#" onClick={(e) => handleNavigation(e, subItem.page)} className="flex items-center p-2 rounded-lg hover:bg-gray-50 transition-colors">
                           <div className="flex-shrink-0 h-8 w-8 flex items-center justify-center bg-gray-100 rounded-lg text-gray-500">{subItem.icon}</div>
                           <p className="ml-3 font-semibold text-slate-800">{subItem.name}</p>
                        </a>
                    ))}
                </div>
            )}
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden ${isMobileMenuOpen ? 'block' : 'hidden'} absolute top-full left-0 w-full bg-white shadow-lg max-h-[calc(100vh-5rem)] overflow-y-auto`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navConfig.map((item) => (
            <Fragment key={item.name}>
              {item.menu ? (
                <div>
                  <button onClick={() => toggleMobileSubmenu(item.name)} className="w-full flex justify-between items-center px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:text-white hover:bg-[#138D7F]">
                    <span>{item.name}</span>
                    <ChevronDownIcon className={`transform transition-transform ${openMobileSubmenu === item.name ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`${openMobileSubmenu === item.name ? 'block' : 'hidden'} pl-4 pt-2 pb-1`}>
                    {item.menu.items.flatMap((subItem: any, index: number) => {
                      if (item.menu?.type === 'columns') {
                        return [
                          <h4 key={`${subItem.title}-${index}`} className="px-3 pt-3 pb-1 text-xs font-bold uppercase text-gray-400">{subItem.title}</h4>,
                          ...subItem.links.map((link: any) => (
                            <a key={link.name} href="#" onClick={(e) => handleNavigation(e, link.page)} className="block px-3 py-2 rounded-md text-sm font-medium text-slate-500 hover:bg-gray-100">{link.name}</a>
                          ))
                        ]
                      }
                      return (
                        <a key={subItem.name} href="#" onClick={(e) => handleNavigation(e, subItem.page)} className="block px-3 py-2 rounded-md text-sm font-medium text-slate-500 hover:bg-gray-100">{subItem.name}</a>
                      )
                    })}
                  </div>
                </div>
              ) : (
                <a href="#" onClick={(e) => handleNavigation(e, item.page)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:text-white hover:bg-[#138D7F]">
                  {item.name}
                </a>
              )}
            </Fragment>
          ))}
        </div>
        <div className="pt-4 pb-3 border-t border-gray-200">
          <div className="flex items-center px-5 space-y-2 flex-col">
             <a href="#" onClick={(e) => handleNavigation(e, 'Demo')} className="w-full text-center bg-gray-100 text-slate-800 px-5 py-2 rounded-lg font-semibold hover:bg-gray-200">Watch Demo</a>
            <a href="#" onClick={(e) => handleNavigation(e, 'SignUp')} className="w-full text-center bg-[#138D7F] text-white px-5 py-2 rounded-lg font-semibold hover:bg-opacity-90">Sign Up</a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
