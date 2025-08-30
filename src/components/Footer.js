import React from 'react';
import { Microscope } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-black text-white py-6 sm:py-8 border-t border-slate-800 dark:border-slate-900 mt-auto flex-shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section with brand and links */}
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start lg:items-center space-y-4 sm:space-y-6 lg:space-y-0 mb-6 sm:mb-8">
          {/* Brand */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg relative group hover:scale-105 transition-transform duration-300">
              <div className="absolute inset-0 bg-blue-500 rounded-xl blur-md opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
              <Microscope className="w-4 h-4 sm:w-6 sm:h-6 text-white relative z-10" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-white">AxisOne</h1>
              <p className="text-xs sm:text-sm text-slate-400">Research Platform</p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="flex space-x-4 sm:space-x-6 lg:space-x-8">
            {["Privacy", "Terms", "Support"].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="text-slate-400 hover:text-slate-200 transition-colors relative group text-sm sm:text-base"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>
        </div>

        {/* Horizontal Separator */}
        <div className="w-full h-px bg-slate-700 dark:bg-slate-800 mb-4 sm:mb-6"></div>

        {/* Copyright centered at bottom */}
        <div className="text-center">
          <div className="text-slate-500 text-xs sm:text-sm">
            © 2025 AxisOne Research Platform. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;