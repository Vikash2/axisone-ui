import React from 'react';
import { Microscope } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-white py-12 border-t border-slate-200 dark:border-slate-700 mt-auto flex-shrink-0">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col space-y-8">
          {/* Main footer content */}
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-8 lg:space-y-0">
            {/* Brand */}
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg relative group hover:scale-105 transition-transform duration-300">
                <div className="absolute inset-0 bg-blue-500 rounded-xl blur-md opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
                <Microscope className="w-6 h-6 text-white relative z-10" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">AxisOne</h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">Research Platform</p>
              </div>
            </div>

            {/* Footer Links with hover effect */}
            <div className="flex space-x-8">
              {["Privacy", "Terms", "Support"].map((item) => (
                <a 
                  key={item} 
                  href="#" 
                  className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors relative group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>
          </div>

          {/* Copyright as bottom line */}
          <div className="text-center text-slate-600 dark:text-slate-400 text-sm border-t border-slate-200 dark:border-slate-700 pt-6">
            © 2025 AxisOne Research Platform. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
