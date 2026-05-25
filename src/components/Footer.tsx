import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 px-4 bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🐾</span>
            <span className="font-semibold">Pet Personality Analyzer</span>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms</a>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>For entertainment purposes only. 🎉</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
