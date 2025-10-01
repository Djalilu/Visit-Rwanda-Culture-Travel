import React from 'react';
import { LogoIcon } from './Icons';

export const Footer: React.FC = () => {
  const footerLinks = ['About', 'Contact', 'Privacy Policy', 'Terms of Service'];
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center space-x-6 md:order-2">
            {/* Social media icons can be added here */}
          </div>
          <div className="mt-8 md:mt-0 md:order-1">
            <div className="flex justify-center items-center">
                <LogoIcon className="h-8 w-auto text-green-600" />
                <span className="ml-2 text-xl font-bold text-gray-800">Visit Rwanda</span>
            </div>
            <p className="text-center text-base text-gray-400 mt-4">
              &copy; {new Date().getFullYear()} Visit Rwanda. All rights reserved.
            </p>
          </div>
        </div>
        <nav className="mt-8 flex flex-wrap justify-center" aria-label="Footer">
          {footerLinks.map((item) => (
            <div key={item} className="px-5 py-2">
              <a href="#" className="text-base text-gray-500 hover:text-gray-900">
                {item}
              </a>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
};
