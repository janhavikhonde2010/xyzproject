
import React from 'react';
import { LogoIcon } from '../components/icons';
import { Page } from '../App';

type SignupProps = {
  onNavigate: (page: Page) => void;
};

const SignupPage: React.FC<SignupProps> = ({ onNavigate }) => {
  
  const handleNavigation = (e: React.MouseEvent, page: Page) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
           <a href="#" onClick={(e) => handleNavigation(e, 'Home')} className="flex items-center justify-center space-x-2">
            <LogoIcon className="h-10 w-auto text-[#138D7F]" />
          </a>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <a href="#" onClick={(e) => handleNavigation(e, 'Login')} className="font-medium text-[#138D7F] hover:text-teal-700">
              Sign in
            </a>
          </p>
        </div>
        <form className="mt-8 space-y-6" action="#" method="POST">
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="full-name" className="sr-only">Full Name</label>
              <input
                id="full-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-[#138D7F] focus:border-[#138D7F] focus:z-10 sm:text-sm"
                placeholder="Full Name"
              />
            </div>
             <div>
              <label htmlFor="email-address-signup" className="sr-only">Email address</label>
              <input
                id="email-address-signup"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[#138D7F] focus:border-[#138D7F] focus:z-10 sm:text-sm"
                placeholder="Email address"
              />
            </div>
            <div>
              <label htmlFor="password-signup"className="sr-only">Password</label>
              <input
                id="password-signup"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-[#138D7F] focus:border-[#138D7F] focus:z-10 sm:text-sm"
                placeholder="Password"
              />
            </div>
          </div>
          <p className="text-xs text-center text-gray-500">
            By creating an account, you agree to our <a href="#" className="font-medium hover:underline">Terms of Service</a> and <a href="#" className="font-medium hover:underline">Privacy Policy</a>.
          </p>
          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#138D7F] hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
            >
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;
